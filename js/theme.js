const themeBtn = document.getElementById("themeToggle"); // find the toggle button
const applyTheme = (theme) => { // one place that switches the theme
  document.documentElement.setAttribute("data-theme", theme); // used by style.css
  document.documentElement.setAttribute("data-bs-theme", theme); // used by Bootstrap
  if (themeBtn) themeBtn.innerHTML = `<i class="bi bi-${theme === "dark" ? "sun" : "moon"}-fill"></i>`; // swap icon
};
applyTheme(localStorage.getItem("theme") || "dark"); // saved choice, else dark
themeBtn?.addEventListener("click", () => { // on click
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark"; // flip it
  localStorage.setItem("theme", next); // remember it
  applyTheme(next); // show it
});
