const WORLD_WIDTH = 3150;
const WALK_SPEED = 118;
const TAXI_SPEED = 220;

export function createScene({ root, stops, onStop, onVisit }) {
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
  let taxiX = 690;
  let taxiDirection = 1;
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

  const liftAt = (x) => {
    if (x >= 1330 && x <= 1458) {
      const step = Math.min(4, Math.floor((x - 1330) / 32) + 1);
      return step * 10;
    }

    if (x > 1458 && x < 1548) {
      return 40 * (1 - (x - 1458) / 90);
    }

    return 0;
  };

  const render = (timestamp) => {
    const delta = lastFrame ? Math.min((timestamp - lastFrame) / 1000, 0.05) : 0;
    lastFrame = timestamp;

    const direction = autoWalking ? 1 : heldDirection;
    const moving = direction !== 0;

    if (moving) {
      const target = targetInDirection(direction);
      const nextX = clamp(heroX + direction * WALK_SPEED * delta, 0, WORLD_WIDTH);

      if (target && ((direction > 0 && nextX >= target.x) || (direction < 0 && nextX <= target.x))) {
        arriveAt(target);
      } else {
        heroX = nextX;
      }
    }

    taxiX += taxiDirection * TAXI_SPEED * delta;

    if (taxiX >= 1150) {
      taxiX = 1150;
      taxiDirection = -1;
    } else if (taxiX <= 690) {
      taxiX = 690;
      taxiDirection = 1;
    }

    const stageWidth = stage.clientWidth;
    cameraX = clamp(heroX - stageWidth * 0.3, 0, WORLD_WIDTH - stageWidth);
    city.style.transform = `translate3d(${-cameraX * 0.3}px, 0, 0)`;
    hills.style.transform = `translate3d(${-cameraX * 0.12}px, 0, 0)`;
    foreground.style.transform = `translate3d(${-cameraX}px, 0, 0)`;
    hero.style.left = `${heroX}px`;

    const lift = liftAt(heroX);
    hero.style.transform = `translateY(${-lift}px)`;
    sprite.style.transform = `translateY(${moving ? Math.sin(timestamp / 65) * 2 : 0}px)`;
    const shadowScale = 1 + (moving ? Math.abs(Math.sin(timestamp / 65)) * 0.08 : 0);
    shadow.style.transform = `scaleX(${shadowScale})`;
    shadow.style.opacity = moving ? "0.36" : "0.48";
    hero.style.opacity = heroX >= 690 && heroX <= 1150 ? "0" : "1";
    hero.setAttribute("aria-hidden", heroX >= 690 && heroX <= 1150 ? "true" : "false");
    taxi.style.left = `${taxiX}px`;

    requestAnimationFrame(render);
  };

  requestAnimationFrame(render);

  return {
    setDirection(direction) {
      heldDirection = direction;
      if (direction !== 0) {
        autoWalking = false;
      }
    },
    toggleAutoWalk() {
      autoWalking = !autoWalking && heroX < stops[stops.length - 1].x;
      heldDirection = 0;
      return autoWalking;
    }
  };
}
