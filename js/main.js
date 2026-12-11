const currentYear = String(new Date().getFullYear());

document.querySelectorAll("[data-current-year]").forEach((year) => {
  year.textContent = currentYear;
});
