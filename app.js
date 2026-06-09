const nav = document.querySelector(".site-nav");

window.addEventListener(
  "scroll",
  () => {
    nav?.classList.toggle("is-scrolled", window.scrollY > 24);
  },
  { passive: true },
);
