"use strict";
const MenuBtnEl = document.querySelector(".menuBtn");
const menuEl = document.querySelector(".hamburgerMenu");
const modalEl = document.querySelector(".modal");
const closeModalBtn = document.querySelector(".modal button");
let activeMenu = false;
closeModalBtn.addEventListener("click", () => {
  modalEl.classList.remove("showModal");
});
window.addEventListener("scroll", () => {
  modalEl.classList.remove("showModal");
});
setTimeout(() => {
  modalEl.classList.add("showModal");
}, 3000);
MenuBtnEl.addEventListener("click", () => {
  if (!activeMenu) {
    menuEl.classList.add("showMenu");
    activeMenu = true;
  } else {
    menuEl.classList.remove("showMenu");
    activeMenu = false;
  }
});
menuEl.addEventListener("click", (e) => {
  if (!e.target.closest(".hamburgerMenu ul")) {
    menuEl.classList.remove("showMenu");
  }
});
const stats = document.querySelector(".about-stats");

if (stats && "IntersectionObserver" in window) {
  const numbers = stats.querySelectorAll("[data-count]");
  const finalTexts = Array.from(numbers, (number) => number.textContent);

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;

      observer.disconnect();
      const duration = 1000;
      let start;

      function countUp(now) {
        if (start === undefined) start = now;
        const progress = Math.min((now - start) / duration, 1);

        numbers.forEach((number, index) => {
          const value = Math.floor(Number(number.dataset.count) * progress);
          number.textContent =
            progress === 1 ? finalTexts[index] : value.toLocaleString("en-US");
        });

        if (progress < 1) requestAnimationFrame(countUp);
      }

      requestAnimationFrame(countUp);
    },
    { threshold: 0.25 },
  );

  observer.observe(stats);
}
