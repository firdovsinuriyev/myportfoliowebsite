import { stops } from "./data.js";

const cloverSvg = `
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="8" cy="8" r="5" fill="#58a95b"></circle>
    <circle cx="16" cy="8" r="5" fill="#58a95b"></circle>
    <circle cx="8" cy="16" r="5" fill="#58a95b"></circle>
    <circle cx="16" cy="16" r="5" fill="#58a95b"></circle>
    <path d="M11 12 7 22h3l4-9" fill="#397f43"></path>
  </svg>
`;

export function openGame(stopId, onWin, onClose) {
  const stop = stops.find((item) => item.id === stopId);
  if (!stop?.game || !stop.pairs?.length) {
    throw new Error(`No matching game is defined for stop "${stopId}".`);
  }
  if (typeof onWin !== "function" || typeof onClose !== "function") {
    throw new TypeError("The game requires onWin and onClose callbacks.");
  }

  const root = document.querySelector(".journey");
  if (!root) {
    throw new Error("The journey mount is missing.");
  }

  const languageButton = root.querySelector(".j-language [data-language].is-active");
  const language = languageButton?.dataset.language === "az" ? "az" : "en";
  const previousFocus = document.activeElement;
  const overlay = document.createElement("div");
  overlay.className = "j-game-overlay";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-labelledby", "j-game-window-title");

  const windowPanel = document.createElement("section");
  windowPanel.className = "j-game-window";

  const bar = document.createElement("header");
  bar.className = "j-game-bar";
  const windowTitle = document.createElement("span");
  windowTitle.id = "j-game-window-title";
  windowTitle.textContent = `Nostalgia — ${stop.label}`;
  const closeButton = document.createElement("button");
  closeButton.className = "j-game-close";
  closeButton.type = "button";
  closeButton.setAttribute("aria-label", "Close game");
  closeButton.textContent = "×";
  bar.append(windowTitle, closeButton);

  const content = document.createElement("div");
  content.className = "j-game-content";

  const intro = document.createElement("div");
  intro.className = "j-game-intro";
  intro.setAttribute("aria-hidden", "true");
  intro.textContent = "Nostalgia";

  const board = document.createElement("div");
  board.className = `j-game-board${stop.pairs.length === 3 ? " is-three-pairs" : ""}`;
  board.setAttribute("role", "group");
  board.setAttribute("aria-label", "Card matching game");

  const lower = document.createElement("div");
  lower.className = "j-game-lower";
  const chalkboard = document.createElement("section");
  chalkboard.className = "j-game-chalkboard";
  const chalkboardTitle = document.createElement("h2");
  chalkboardTitle.textContent = "ABOUT ME";
  const facts = document.createElement("ul");
  chalkboard.append(chalkboardTitle, facts);

  const hero = document.createElement("img");
  hero.className = "j-game-hero";
  hero.src = "assets/images/pixel-firdovsi-small.png";
  hero.alt = "Pixel-art Firdovsi";
  lower.append(chalkboard, hero);
  content.append(intro, board, lower);
  windowPanel.append(bar, content);
  overlay.append(windowPanel);

  let deck = stop.pairs.flatMap((pair, pairIndex) => [
    { pair, pairIndex },
    { pair, pairIndex }
  ]);
  for (let index = deck.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [deck[index], deck[swapIndex]] = [deck[swapIndex], deck[index]];
  }

  let flippedCards = [];
  let matchedPairs = 0;
  let locked = false;
  let closed = false;
  let mismatchTimer;
  let winTimer;

  const close = (notify = true) => {
    if (closed) {
      return;
    }

    closed = true;
    window.clearTimeout(mismatchTimer);
    window.clearTimeout(winTimer);
    window.removeEventListener("keydown", handleKeydown);
    overlay.remove();
    if (typeof previousFocus?.focus === "function") {
      previousFocus.focus();
    }
    if (notify) {
      onClose();
    }
  };

  const finishMatch = () => {
    const [first, second] = flippedCards;
    first.button.classList.add("is-matched");
    second.button.classList.add("is-matched");
    first.button.disabled = true;
    second.button.disabled = true;
    const fact = document.createElement("li");
    fact.textContent = `✔ ${first.pair.text[language]}`;
    facts.append(fact);
    matchedPairs += 1;
    flippedCards = [];
    locked = false;

    if (matchedPairs === stop.pairs.length) {
      locked = true;
      winTimer = window.setTimeout(() => {
        close(false);
        onWin(stopId);
      }, 1300);
    }
  };

  const flipBack = () => {
    flippedCards.forEach(({ button }) => {
      button.classList.remove("is-flipped");
      button.setAttribute("aria-pressed", "false");
    });
    flippedCards = [];
    locked = false;
  };

  const flipCard = (button, entry) => {
    if (closed || locked || button.classList.contains("is-flipped") || button.disabled) {
      return;
    }

    button.classList.add("is-flipped");
    button.setAttribute("aria-pressed", "true");
    flippedCards.push({ button, ...entry });

    if (flippedCards.length < 2) {
      return;
    }

    locked = true;
    const [first, second] = flippedCards;
    if (first.pairIndex === second.pairIndex) {
      finishMatch();
      return;
    }

    mismatchTimer = window.setTimeout(flipBack, 800);
  };

  deck.forEach((entry) => {
    const button = document.createElement("button");
    button.className = "j-game-card";
    button.type = "button";
    button.setAttribute("aria-label", "Card");
    button.setAttribute("aria-pressed", "false");

    const inner = document.createElement("span");
    inner.className = "j-game-card-inner";
    const back = document.createElement("span");
    back.className = "j-game-card-face j-game-card-back";
    back.innerHTML = cloverSvg;
    const front = document.createElement("span");
    front.className = "j-game-card-face j-game-card-front";
    front.textContent = entry.pair.icon;
    inner.append(back, front);
    button.append(inner);
    button.addEventListener("click", () => flipCard(button, entry));
    board.append(button);
  });

  function handleKeydown(event) {
    if (event.key === "Escape") {
      event.preventDefault();
      close();
    }
  }

  closeButton.addEventListener("click", () => close());
  window.addEventListener("keydown", handleKeydown);
  root.append(overlay);
  closeButton.focus();
}
