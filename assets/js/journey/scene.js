const WORLD_WIDTH = 3150;
const WALK_SPEED = 150;
const TAXI_SPEED = 280;
const TAXI_START_X = 760;
const TAXI_START_BOARD_X = 730;
const TAXI_START_EXIT_X = 695;
const TAXI_END_X = 1190;
const TAXI_END_BOARD_X = 1220;
const TAXI_END_EXIT_X = 1262;
const TAXI_WAIT_MS = 700;

export function createScene({ root, stops, onStop, onVisit, onRideStart, onRideEnd }) {
  const stage = root.querySelector(".j-stage");
  const city = root.querySelector(".j-city");
  const hills = root.querySelector(".j-hills");
  const foreground = root.querySelector(".j-foreground");
  const hero = root.querySelector(".j-hero");
  const sprite = root.querySelector(".j-sprite");
  const shadow = root.querySelector(".j-shadow");
  const taxi = root.querySelector(".j-taxi");

  let heroX = 44;
  let cameraX = 0;
  let heldDirection = 0;
  let autoWalking = false;
  let ride = 0;
  let rideDirection = 0;
  let taxiAt = "start";
  let rideStartedAt = 0;
  let rideStartX = TAXI_START_X;
  let rideTargetX = TAXI_END_X;
  let taxiX = TAXI_START_X;
  let lastFrame = 0;
  const visited = new Set();

  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  const targetInDirection = (direction) => {
    if (direction > 0) {
      return stops.find((stop) => stop.x > heroX);
    }

    return stops.slice().reverse().find((stop) => stop.x < heroX);
  };

  const arriveAt = (stop) => {
    heroX = stop.x;
    heldDirection = 0;
    autoWalking = false;

    if (!visited.has(stop.id)) {
      visited.add(stop.id);
      onVisit(stop, visited.size);
    }

    onStop(stop);
  };

  const beginRide = (timestamp, direction) => {
    ride = 1;
    rideDirection = direction;
    rideStartedAt = timestamp;
    rideStartX = taxiX;
    rideTargetX = taxiAt === "start" ? TAXI_END_X : TAXI_START_X;
    heroX = taxiAt === "start" ? TAXI_START_BOARD_X : TAXI_END_BOARD_X;
    heldDirection = 0;
    autoWalking = false;
    onRideStart(direction);
  };

  const finishRide = () => {
    ride = 0;
    taxiAt = rideDirection > 0 ? "university" : "start";
    taxiX = rideTargetX;
    heroX = taxiAt === "university" ? TAXI_END_EXIT_X : TAXI_START_EXIT_X;
    rideDirection = 0;
    onRideEnd();
  };

  const render = (timestamp) => {
    const delta = lastFrame ? Math.min((timestamp - lastFrame) / 1000, 0.05) : 0;
    lastFrame = timestamp;

    const direction = autoWalking ? 1 : heldDirection;
    const moving = direction !== 0;

    if (moving && ride !== 1) {
      const target = targetInDirection(direction);
      const nextX = clamp(heroX + direction * WALK_SPEED * delta, 0, WORLD_WIDTH);

      const boardingAtStart =
        taxiAt === "start" &&
        direction > 0 &&
        heroX <= TAXI_START_BOARD_X &&
        nextX >= TAXI_START_BOARD_X;
      const boardingAtUniversity =
        taxiAt === "university" &&
        direction < 0 &&
        heroX >= TAXI_END_BOARD_X &&
        nextX <= TAXI_END_BOARD_X;

      if (ride === 0 && (boardingAtStart || boardingAtUniversity)) {
        beginRide(timestamp, direction);
      } else if (target && ((direction > 0 && nextX >= target.x) || (direction < 0 && nextX <= target.x))) {
        arriveAt(target);
      } else {
        heroX = nextX;
      }
    }

    if (ride === 1) {
      const drivingMs = Math.max(0, timestamp - rideStartedAt - TAXI_WAIT_MS);
      const distance = TAXI_SPEED * drivingMs / 1000;
      taxiX = rideDirection > 0
        ? Math.min(rideTargetX, rideStartX + distance)
        : Math.max(rideTargetX, rideStartX - distance);

      if (rideDirection > 0 ? taxiX >= rideTargetX : taxiX <= rideTargetX) {
        finishRide();
      }
    }

    const stageWidth = stage.clientWidth;
    const cameraTargetX = ride === 1 ? taxiX : heroX;
    cameraX = clamp(cameraTargetX - stageWidth * 0.3, 0, WORLD_WIDTH - stageWidth);
    city.style.transform = `translate3d(${-cameraX * 0.3}px, 0, 0)`;
    hills.style.transform = `translate3d(${-cameraX * 0.12}px, 0, 0)`;
    foreground.style.transform = `translate3d(${-cameraX}px, 0, 0)`;
    hero.style.left = `${heroX}px`;

    sprite.style.transform = `translateY(${moving ? Math.sin(timestamp / 65) * 2 : 0}px)`;
    const shadowScale = 1 + (moving ? Math.abs(Math.sin(timestamp / 65)) * 0.08 : 0);
    shadow.style.transform = `scaleX(${shadowScale})`;
    shadow.style.opacity = moving ? "0.36" : "0.48";
    hero.style.visibility = ride === 1 ? "hidden" : "visible";
    hero.setAttribute("aria-hidden", ride === 1 ? "true" : "false");
    taxi.style.left = `${taxiX}px`;
    taxi.classList.toggle(
      "is-driving",
      ride === 1 && timestamp - rideStartedAt >= TAXI_WAIT_MS && taxiX !== rideTargetX
    );
    taxi.classList.toggle(
      "is-driving-left",
      ride === 1 &&
        rideDirection < 0 &&
        timestamp - rideStartedAt >= TAXI_WAIT_MS &&
        taxiX !== rideTargetX
    );

    requestAnimationFrame(render);
  };

  requestAnimationFrame(render);

  return {
    setDirection(direction) {
      if (ride === 1) {
        return;
      }

      heldDirection = direction;
      if (direction !== 0) {
        autoWalking = false;
      }
    },
    toggleAutoWalk() {
      if (ride === 1) {
        return false;
      }

      autoWalking = !autoWalking && heroX < stops[stops.length - 1].x;
      heldDirection = 0;
      return autoWalking;
    }
  };
}
