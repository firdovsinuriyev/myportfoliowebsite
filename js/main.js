const currentYear = String(new Date().getFullYear());

document.querySelectorAll("[data-current-year]").forEach((year) => {
  year.textContent = currentYear;
});

const companion = document.querySelector(".home-companion");

if (companion) {
  const bubble = companion.querySelector(".companion-bubble");
  const revealTarget = document.querySelector(".home-who");
  const footer = document.querySelector(".site-footer");
  const callToAction = document.querySelector(".home-cta");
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

    let companionBottom = viewportHeight - 16;
    const footerTop = footer.getBoundingClientRect().top;

    if (footerTop < companionBottom) {
      companionBottom = footerTop - 7;
    }

    const companionBounds = companion.getBoundingClientRect();
    const bubbleBounds = bubble.getBoundingClientRect();
    const bubbleTopOffset = bubbleBounds.top - companionBounds.top;
    const bubbleBottomOffset = bubbleBounds.bottom - companionBounds.top;
    const buttons = Array.from(callToAction.querySelectorAll("a"));
    let bubbleLift = 0;
    let overlappingButton;

    do {
      overlappingButton = buttons.find((button) => {
        const bounds = button.getBoundingClientRect();
        const overlapsHorizontally = bubbleBounds.left < bounds.right && bubbleBounds.right > bounds.left;
        const bubbleTop =
          companionBottom - companionBounds.height + bubbleTopOffset + bubbleLift;
        const bubbleBottom =
          companionBottom - companionBounds.height + bubbleBottomOffset + bubbleLift;
        const overlapsVertically =
          bubbleTop < bounds.bottom && bubbleBottom > bounds.top;

        return overlapsHorizontally && overlapsVertically;
      });

      if (overlappingButton) {
        const buttonTop = overlappingButton.getBoundingClientRect().top;
        const bubbleBottom =
          companionBottom - companionBounds.height + bubbleBottomOffset + bubbleLift;
        bubbleLift = Math.min(
          bubbleLift,
          buttonTop - 8 - bubbleBottom
        );
      }
    } while (overlappingButton);

    companionBottom = Math.max(8, companionBottom);
    companion.style.bottom = `${viewportHeight - companionBottom}px`;
    bubble.style.setProperty("--companion-bubble-lift", `${bubbleLift}px`);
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
