"use strict"

const stats = document.querySelector(".about-stats");

if (stats && "IntersectionObserver" in window) {
  const numbers = stats.querySelectorAll("[data-count]");
  const finalTexts = Array.from(numbers, (number) => number.textContent);

  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;

    observer.disconnect();
    const duration = 1000;
    let start;

    function countUp(now) {
      if (start === undefined) start = now;
      const progress = Math.min((now - start) / duration, 1);

      numbers.forEach((number, index) => {
        const value = Math.floor(Number(number.dataset.count) * progress);
        number.textContent = progress === 1 ? finalTexts[index] : value.toLocaleString("en-US");
      });

      if (progress < 1) requestAnimationFrame(countUp);
    }

    requestAnimationFrame(countUp);
  }, { threshold: 0.25 });

  observer.observe(stats);
}
