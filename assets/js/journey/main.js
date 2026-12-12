import { intro, stops, taxiRideText } from "./data.js";
import { openGame } from "./game.js";
import { createScene } from "./scene.js";

const root = document.querySelector(".journey");

if (root) {
  const landmarks = [
    { x: 170, label: "HOME", shape: "j-home", chimney: true },
    { x: 400, label: "SCHOOL", shape: "j-school" },
    { x: 1250, label: "UNIVERSITY", shape: "j-university" },
    { x: 1880, label: "VOLUNTEERING", shape: "j-volunteering" },
    { x: 2480, label: "HOBBIES", shape: "j-hobbies" },
    { x: 2770, label: "SKILLS", shape: "j-skills" }
  ];

  const landmarkMarkup = landmarks
    .map(
      ({ x, label, shape, chimney }) =>
        `<div class="j-landmark ${shape}" style="left:${x}px" data-label="${label}" aria-hidden="true">${chimney ? '<span class="j-chimney"></span>' : ""}</div>`
    )
    .join("");

  const decorationMarkup = [
    [300, "j-tree"],
    [590, "j-lamp"],
    [1030, "j-tree"],
    [1600, "j-lamp"],
    [2180, "j-tree"],
    [2680, "j-lamp"]
  ]
    .map(([x, shape]) => `<div class="j-decoration ${shape}" style="left:${x}px" aria-hidden="true"></div>`)
    .join("");

  const chipMarkup = stops
    .map(
      (stop) =>
        `<span class="j-stop-chip" data-stop-chip="${stop.id}">${stop.label}</span>`
    )
    .join("");

  root.innerHTML = `
    <div class="journey-window window-panel">
      <div class="window-bar">
        <span class="window-app"><span class="app-dot"></span> firdovsi-journey.exe</span>
      </div>
      <div class="j-stage" aria-label="A pixel-art journey through the author's milestones">
        <div class="j-hud" aria-live="polite"><span aria-hidden="true">★</span> <span class="j-score">0</span>/5</div>
        <div class="j-sun" aria-hidden="true"></div>
        <div class="j-clouds" aria-hidden="true">
          <span class="j-cloud j-cloud-one"></span>
          <span class="j-cloud j-cloud-two"></span>
          <span class="j-cloud j-cloud-three"></span>
        </div>
        <div class="j-city" aria-hidden="true"></div>
        <div class="j-hills" aria-hidden="true"></div>
        <div class="j-foreground" aria-hidden="true">
          <div class="j-road"><span class="j-road-line"></span></div>
          ${decorationMarkup}
          ${landmarkMarkup}
          <div class="j-taxi-sign" style="left:680px" data-label="TAXI"></div>
          <div class="j-taxi"><span class="j-taxi-window"></span><span class="j-taxi-wheel"></span></div>
          <div class="j-finish-flag" style="left:3010px"><span></span></div>
          <div class="j-hero" aria-hidden="true">
            <span class="j-shadow"></span>
            <span class="j-speech" hidden></span>
            <img class="j-sprite" src="assets/images/pixel-firdovsi-small.png" alt="">
          </div>
        </div>
      </div>
      <div class="j-card" aria-live="polite" aria-atomic="true">
        <h2 class="j-card-title"></h2>
        <p class="j-card-text"></p>
        <button class="j-enter" type="button" hidden>ENTER</button>
      </div>
      <div class="j-stop-chips" aria-label="Journey stops">${chipMarkup}</div>
      <div class="j-controls" aria-label="Journey movement controls">
        <button class="j-control j-left" type="button" aria-label="Walk left">◀</button>
        <button class="j-control j-auto" type="button" aria-label="Start walking">GO ▶▶</button>
        <button class="j-control j-right" type="button" aria-label="Walk right">▶</button>
      </div>
    </div>
  `;

  const score = root.querySelector(".j-score");
  const title = root.querySelector(".j-card-title");
  const text = root.querySelector(".j-card-text");
  const speech = root.querySelector(".j-speech");
  const autoButton = root.querySelector(".j-auto");
  const enterButton = root.querySelector(".j-enter");
  let activeStop = null;
  let rideActive = false;
  let rideHeadingBack = false;
  let previousCard = null;
  const completedGames = new Set();
  let scene;

  const updateStop = (stop) => {
    activeStop = stop;
    title.textContent = stop.label;
    const completed = completedGames.has(stop.id);
    const cardText = completed
      ? stop.pairs.map((pair) => pair.text).join(" • ")
      : stop.text;
    if (stop.id === "end") {
      const linkText = "Projects page";
      const linkIndex = cardText.indexOf(linkText);
      if (linkIndex < 0) {
        throw new Error("The end card text is missing its Projects page link text.");
      }

      const link = document.createElement("a");
      link.href = "projects.html";
      link.textContent = linkText;
      text.replaceChildren(
        document.createTextNode(cardText.slice(0, linkIndex)),
        link,
        document.createTextNode(cardText.slice(linkIndex + linkText.length))
      );
    } else {
      text.textContent = cardText;
    }
    speech.textContent = completed ? "You win!" : stop.bubble;
    speech.hidden = completed ? false : !stop.bubble;
    enterButton.hidden = !stop.game || completed;
    enterButton.dataset.stopId = stop.id;
  };

  title.textContent = intro.title;
  text.textContent = intro.text;
  speech.textContent = intro.bubble;
  speech.hidden = !intro.bubble;

  const updateTaxiCard = () => {
    const copy = taxiRideText[rideHeadingBack ? "return" : "outbound"];
    title.textContent = copy.title;
    text.textContent = copy.text;
    speech.hidden = true;
    enterButton.hidden = true;
  };

  const setAutoLabel = (isWalking) => {
    autoButton.textContent = isWalking ? "PAUSE" : "GO ▶▶";
    autoButton.setAttribute("aria-label", isWalking ? "Pause walking" : "Start walking");
  };

  scene = createScene({
    root,
    stops,
    onStop(stop) {
      updateStop(stop);
      setAutoLabel(false);
    },
    onRideStart(direction) {
      previousCard = {
        stop: activeStop,
        title: title.textContent,
        text: text.textContent,
        enterHidden: enterButton.hidden
      };
      rideActive = true;
      rideHeadingBack = direction < 0;
      setAutoLabel(false);
      updateTaxiCard();
    },
    onRideEnd() {
      rideActive = false;
      if (previousCard?.stop) {
        updateStop(previousCard.stop);
      } else if (previousCard) {
        title.textContent = previousCard.title;
        text.textContent = previousCard.text;
        enterButton.hidden = previousCard.enterHidden;
      }
      previousCard = null;
      rideHeadingBack = false;
      setAutoLabel(false);
    },
    onVisit(stop) {
      root.querySelector(`[data-stop-chip="${stop.id}"]`)?.classList.add("is-visited");
    }
  });

  const releaseDirection = () => scene.setDirection(0);

  const bindHoldControl = (button, direction) => {
    button.addEventListener("pointerdown", (event) => {
      event.preventDefault();
      scene.setDirection(direction);
      button.setPointerCapture(event.pointerId);
    });
    button.addEventListener("lostpointercapture", releaseDirection);
  };

  bindHoldControl(root.querySelector(".j-left"), -1);
  bindHoldControl(root.querySelector(".j-right"), 1);
  window.addEventListener("pointerup", releaseDirection);
  window.addEventListener("pointercancel", releaseDirection);

  autoButton.addEventListener("click", () => {
    if (rideActive) {
      return;
    }

    setAutoLabel(scene.toggleAutoWalk());
  });

  enterButton.addEventListener("click", () => {
    if (activeStop?.game && !completedGames.has(activeStop.id)) {
      openGame(
        activeStop.id,
        (stopId) => {
          const stop = stops.find((item) => item.id === stopId);
          if (!stop?.game || !stop.pairs) {
            throw new Error(`No completed game is defined for stop "${stopId}".`);
          }

          if (!completedGames.has(stopId)) {
            const chip = root.querySelector(`[data-stop-chip="${stopId}"]`);
            if (!chip) {
              throw new Error(`The stop chip for "${stopId}" is missing.`);
            }

            completedGames.add(stopId);
            score.textContent = String(completedGames.size);
            chip.classList.add("is-completed");
            chip.textContent = `★ ${stop.label}`;
            chip.setAttribute("aria-label", `${stop.label}, completed`);
          }

          updateStop(stop);
        },
        () => enterButton.focus()
      );
    }
  });

  const keyDirections = new Map([
    ["ArrowLeft", -1],
    ["KeyA", -1],
    ["ArrowRight", 1],
    ["KeyD", 1]
  ]);

  window.addEventListener("keydown", (event) => {
    const direction = keyDirections.get(event.code);
    if (rideActive) {
      if (direction || event.code === "Space") {
        event.preventDefault();
      }
      return;
    }

    if (direction) {
      event.preventDefault();
      scene.setDirection(direction);
      setAutoLabel(false);
    } else if (event.code === "Space" && !event.repeat) {
      event.preventDefault();
      setAutoLabel(scene.toggleAutoWalk());
    }
  });

  window.addEventListener("keyup", (event) => {
    if (keyDirections.has(event.code)) {
      releaseDirection();
    }
  });
}
