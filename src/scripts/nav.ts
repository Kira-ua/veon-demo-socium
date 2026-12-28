// Mobile menu, current section in the header and the bottom contact bar.
const header = document.querySelector<HTMLElement>("[data-header]");
const toggle = document.querySelector<HTMLButtonElement>("[data-menu-toggle]");
const bar = document.querySelector<HTMLElement>("[data-callbar]");
const hero = document.getElementById("hero");
const contacts = document.getElementById("contacts");
let menuOpen = false;

function updateBar() {
  if (!bar || !hero || !contacts) return;
  const past = hero.getBoundingClientRect().bottom < 0;
  const atContacts = contacts.getBoundingClientRect().top < window.innerHeight;
  bar.classList.toggle("is-shown", past && !atContacts && !menuOpen);
}

function setMenu(open: boolean, returnFocus = false) {
  if (!header || !toggle) return;
  menuOpen = open;
  header.classList.toggle("is-open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.textContent = open ? "Закрити" : "Меню";
  if (returnFocus) toggle.focus();
  updateBar();
}

toggle?.addEventListener("click", () => setMenu(!menuOpen));
header?.querySelectorAll("nav a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menuOpen) setMenu(false, true); });
document.addEventListener("click", (e) => { if (menuOpen && e.target instanceof Node && !header?.contains(e.target)) setMenu(false); });
window.matchMedia("(min-width: 75rem)").addEventListener("change", () => setMenu(false));

let queued = false;
window.addEventListener("scroll", () => {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => { queued = false; updateBar(); });
}, { passive: true });
window.addEventListener("resize", updateBar);
updateBar();

const links = new Map<string, HTMLAnchorElement>();
header?.querySelectorAll<HTMLAnchorElement>('nav a[href^="#"]').forEach((a) => links.set(a.hash.slice(1), a));
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const link = links.get(e.target.id);
      if (e.isIntersecting) link?.setAttribute("aria-current", "location");
      else link?.removeAttribute("aria-current");
    }
  }, { rootMargin: "-45% 0px -54% 0px" });
  links.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
}
