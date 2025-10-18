// Botones de idioma
const esBtn = document.getElementById("es-btn");
const enBtn = document.getElementById("en-btn");

const elements = document.querySelectorAll("[data-es]");

esBtn.addEventListener("click", () => {
  elements.forEach(el => {
    el.textContent = el.getAttribute("data-es");
  });
});

enBtn.addEventListener("click", () => {
  elements.forEach(el => {
    el.textContent = el.getAttribute("data-en");
  });
});
function setLanguage(lang) {
  document.querySelectorAll("[data-es]").forEach(el => {
    el.textContent = el.getAttribute(`data-${lang}`);
  });
}
