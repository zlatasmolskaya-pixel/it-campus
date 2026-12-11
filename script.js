const links = document.querySelectorAll(".nav-link");

links.forEach(function (link) {
  link.addEventListener("click", function () {
    links.forEach(function (item) {
      item.classList.remove("active");
      item.removeAttribute("aria-current");
    });
    link.classList.add("active");
    link.setAttribute("aria-current", "page");
  });
});


const themeButton = document.getElementById("themeButton");
themeButton.addEventListener("click", function () {
  const dark = document.documentElement.dataset.bsTheme !== "dark";
  document.documentElement.dataset.bsTheme = dark ? "dark" : "light";
  themeButton.textContent = dark ? "Светлая тема" : "Тёмная тема";
  themeButton.setAttribute("aria-pressed", dark);
});


const cards = document.querySelectorAll(".event");
const search = document.getElementById("search");
const filters = document.querySelectorAll("[data-filter]");
let category = "all";

function filterEvents() {
  const query = search.value.trim().toLowerCase();
  let count = 0;
  cards.forEach(function (card) {
    const title = card.querySelector("h3").textContent.toLowerCase();
    const matchesCategory = category === "all" || card.dataset.category === category;
    card.hidden = !(title.includes(query) && matchesCategory);
    if (!card.hidden) count++;
  });
  document.getElementById("counter").textContent = "Показано: " + count + " из " + cards.length;
  document.getElementById("emptyMessage").hidden = count > 0;
}

search.addEventListener("input", filterEvents);
filters.forEach(function (button) {
  button.addEventListener("click", function () {
    category = button.dataset.filter;
    filters.forEach(function (item) {
      item.classList.toggle("active", item === button);
      item.setAttribute("aria-pressed", item === button);
    });
    filterEvents();
  });
});
filterEvents();

const modal = document.getElementById("infoModal");
const modalTitle = document.getElementById("modalTitle");
const form = document.getElementById("registrationForm");
const userName = document.getElementById("userName");
const userEmail = document.getElementById("userEmail");
const result = document.getElementById("formResult");

modal.addEventListener("show.bs.modal", function (event) {
  const card = event.relatedTarget.closest(".event");
  modalTitle.textContent = card.querySelector("h3").textContent.trim();
  document.getElementById("modalDescription").textContent = card.querySelector(".card-text").textContent;
  document.getElementById("modalDate").textContent = card.querySelector(".event-date").textContent;
  document.getElementById("modalRequirements").textContent = card.dataset.requirements;
  document.getElementById("modalStatus").textContent = card.querySelector(".badge").textContent;
  form.reset();
  userName.setCustomValidity("");
  form.hidden = card.dataset.open !== "true";
  result.hidden = true;
});


form.addEventListener("submit", function (event) {
  event.preventDefault();
  userName.value = userName.value.trim();
  userEmail.value = userEmail.value.trim();
  userName.setCustomValidity(userName.value.length < 2 ? "Введите имя: минимум 2 символа." : "");
  if (!form.reportValidity()) return;
  result.textContent = "Форма для «" + modalTitle.textContent + "» заполнена верно";
  form.hidden = true;
  form.reset();
  result.hidden = false;
  result.focus();
});
