// Показ поточного року у футері
document.getElementById("year").textContent = new Date().getFullYear();

// Кнопка "вгору"
const toTop = document.getElementById("toTop");
window.addEventListener("scroll", () => {
  if (window.scrollY > 450) {
    toTop.style.display = "block";
  } else {
    toTop.style.display = "none";
  }
});
toTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Burger menu (mobile)
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");

burger.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("nav--open");
  burger.setAttribute("aria-expanded", String(isOpen));
});

// Закривати меню після кліку по пункту (на мобільному)
nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    if (nav.classList.contains("nav--open")) {
      nav.classList.remove("nav--open");
      burger.setAttribute("aria-expanded", "false");
    }
  });
});
