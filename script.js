const field = document.querySelector(".petal-field");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reducedMotion && field) {
  function makePetal() {
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.style.left = `${Math.random() * 100}vw`;
    petal.style.setProperty("--drift", `${Math.random() * 160 - 80}px`);
    petal.style.animationDuration = `${8 + Math.random() * 8}s`;
    petal.style.transform = `rotate(${Math.random() * 360}deg)`;
    field.appendChild(petal);
    window.setTimeout(() => petal.remove(), 17000);
  }
  for (let i = 0; i < 9; i++) window.setTimeout(makePetal, i * 450);
  window.setInterval(makePetal, 1100);
}
