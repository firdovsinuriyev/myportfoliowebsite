const currentYear = String(new Date().getFullYear());

document.querySelectorAll("[data-current-year]").forEach((year) => {
  year.textContent = currentYear;
});

const companion = document.querySelector(".home-companion");

if (companion) {
  const bubble = companion.querySelector(".companion-bubble");
  const revealTarget = document.querySelector(".home-who");
  const footer = document.querySelector(".site-footer");
  const saySections = Array.from(document.querySelectorAll("[data-say]"));
  let isVisible = false;
  let frameId = 0;
  let currentMessage = bubble.textContent;

  const updateCompanion = () => {
    frameId = 0;

    const viewportHeight = window.innerHeight;
    const revealBounds = revealTarget.getBoundingClientRect();

    if (
      !isVisible &&
      window.scrollY > 24 &&
      revealBounds.top <= viewportHeight * 0.6 &&
      revealBounds.bottom > 0
    ) {
      isVisible = true;
      companion.classList.add("is-visible");
    }

    let message = saySections[0].dataset.say;
    const atPageEnd =
      window.scrollY + viewportHeight >= document.documentElement.scrollHeight - 2;

    if (atPageEnd) {
      message = footer.dataset.say;
    } else {
      saySections.forEach((section) => {
        if (section.getBoundingClientRect().top <= viewportHeight * 0.5) {
          message = section.dataset.say;
        }
      });
    }

    if (message !== currentMessage) {
      currentMessage = message;
      bubble.textContent = message;

      if (isVisible && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        bubble.classList.remove("is-popping");
        void bubble.offsetWidth;
        bubble.classList.add("is-popping");
      }
    }
  };

  const scheduleCompanionUpdate = () => {
    if (!frameId) {
      frameId = window.requestAnimationFrame(updateCompanion);
    }
  };

  window.addEventListener("scroll", scheduleCompanionUpdate, { passive: true });
  window.addEventListener("resize", scheduleCompanionUpdate);
  scheduleCompanionUpdate();
}
