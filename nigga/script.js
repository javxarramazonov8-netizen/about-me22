
// Переключение темы
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");

  themeBtn.textContent =
    document.body.classList.contains("light") ? "🌙" : "☀️";
});

// Мобильное меню
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
  nav.classList.toggle("active");
  menuBtn.textContent =
    nav.classList.contains("active") ? "✕" : "☰";
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("active");
    menuBtn.textContent = "☰";
  });
});

// Эффект печатающегося текста
const typing = document.getElementById("typing");

const words = [
  "творческий человек",
  "любитель технологий",
  "будущий программист",
  "исследователь мира"
];

let wordIndex = 0;
let letterIndex = 0;
let deleting = false;

function typeEffect() {
  const currentWord = words[wordIndex];

  if (deleting) {
    letterIndex--;
  } else {
    letterIndex++;
  }

  typing.textContent = currentWord.substring(0, letterIndex);

  let speed = deleting ? 50 : 100;

  if (!deleting && letterIndex === currentWord.length) {
    deleting = true;
    speed = 1300;
  } else if (deleting && letterIndex === 0) {
    deleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    speed = 400;
  }

  setTimeout(typeEffect, speed);
}

typeEffect();

// Кнопка наверх
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {
  topBtn.classList.toggle("show", window.scrollY > 400);
});

topBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});
