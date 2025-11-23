
// Parallax del hero en scroll
document.addEventListener("scroll", () => {
  const heroMedia = document.querySelector(".lz-hero-media");
  const scrollY = window.scrollY || window.pageYOffset;

  if (heroMedia) {
    const baseScale = 1.06;
    const extraScale = Math.min(scrollY / 2800, 0.16);
    const translateY = Math.min(scrollY / 20, 56);
    heroMedia.style.transform = `scale(${baseScale + extraScale}) translate3d(0, ${translateY}px, 0)`;
  }
});

// Reveal on scroll (opacidad) + paneles
const revealElements = document.querySelectorAll(".reveal-on-scroll");
const panelCards = document.querySelectorAll(".lz-panel-card");

function handleReveal() {
  const triggerBottom = window.innerHeight * 0.85;

  revealElements.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < triggerBottom) {
      el.classList.add("visible");
    }
  });

  panelCards.forEach((card, index) => {
    const rect = card.getBoundingClientRect();
    if (rect.top < triggerBottom) {
      setTimeout(() => {
        card.classList.add("visible");
      }, index * 90);
    }
  });
}

// SCROLL FX parallax para bloques
const scrollFxElements = document.querySelectorAll(".lz-scroll-fx");

function updateScrollFx() {
  const viewportHeight = window.innerHeight;

  scrollFxElements.forEach((el) => {
    const speed = parseFloat(el.dataset.speed || "0.2");
    const rect = el.getBoundingClientRect();

    const progress = Math.min(
      1,
      Math.max(0, (viewportHeight - rect.top) / (viewportHeight + rect.height))
    );

    const offset = (progress - 0.5) * 80 * speed;

    const isMobile = window.innerWidth < 800;
    const finalOffset = isMobile ? offset * 0.7 : offset;

    el.style.transform = `translate3d(0, ${finalOffset}px, 0)`;
  });
}

let ticking = false;

function onScroll() {
  if (!ticking) {
    window.requestAnimationFrame(() => {
      updateScrollFx();
      handleReveal();
      ticking = false;
    });
    ticking = true;
  }
}

window.addEventListener("scroll", onScroll);
window.addEventListener("load", () => {
  updateScrollFx();
  handleReveal();
});
