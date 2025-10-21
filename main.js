// menu
const menu = document.getElementById("menu");
const overlay = document.getElementById("overlay");

function openMenu() {
  menu.classList.add("translate-y-full");
  overlay.classList.remove("invisible", "opacity-0");
}
function closeMenu() {
  menu.classList.remove("translate-y-full");
  overlay.classList.add("opacity-0");
  setTimeout(() => overlay.classList.add("invisible"), 300);
}

// slide
const slides = document.querySelectorAll(".slide");
const info = document.querySelectorAll(".info");
const prev = document.getElementById("prev");
const next = document.getElementById("next");

let current = 0;
function handleSlider(index) {
  slides.forEach((slide, i) => {
    slide.style.opacity = i === index ? "1" : "0";
    slide.style.position = i === index ? "static" : "absolute";
  });
  info.forEach((content, i) => {
    content.style.opacity = i === index ? "1" : "0";
    content.style.position = i === index ? "static" : "absolute";
    content.style.visibility = i === index ? "visible" : "hidden";
  });
  prev.disabled = index === 0;
  next.disabled = index === slides.length - 1;
}
prev.addEventListener("click", () => {
  if (current > 0) {
    current--;
    handleSlider(current);
  }
});
next.addEventListener("click", () => {
  if (current < slides.length - 1) {
    current++;
    handleSlider(current);
  }
});
handleSlider(current);
