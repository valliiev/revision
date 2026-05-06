const darkBtn = document.querySelector("#dark-btn");
const lightBtn = document.querySelector("#light-btn");
const lightInput = document.querySelector("#search-input");

function toggleTheme() {
  document.body.classList.toggle("dark-mode");
  lightBtn.classList.toggle("dark-mode");
  const isDark = document.body.classList.contains("dark-mode");
  localStorage.setItem("theme", isDark ? "dark" : "light");
}

darkBtn.addEventListener("click", toggleTheme);
lightBtn.addEventListener("click", toggleTheme);

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode");
}
