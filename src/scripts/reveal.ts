// Adds .is-visible to [data-reveal] elements when they enter the viewport (payment bars, house numbers).
// Content stays visible without JS and with prefers-reduced-motion: the hidden state is written only under .js.
const items = document.querySelectorAll<HTMLElement>("[data-reveal]");
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (reduce || !("IntersectionObserver" in window)) {
  items.forEach((el) => el.classList.add("is-visible"));
} else {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add("is-visible");
        io.unobserve(e.target);
      }
    }
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.2 });
  items.forEach((el) => io.observe(el));
}
