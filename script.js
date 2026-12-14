document.getElementById("year-now").textContent = new Date().getFullYear();
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
  toggle.textContent = open ? "×" : "☰";
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open"); toggle.setAttribute("aria-expanded","false"); toggle.textContent="☰";
}));
document.getElementById("alumni-form").addEventListener("submit", event => {
  event.preventDefault();
  const message = document.querySelector(".form-message");
  message.textContent = "Thank you for your interest in SAMSA. This preview form is not connected to a live registration database yet. Please contact the site administrator to activate submissions.";
});