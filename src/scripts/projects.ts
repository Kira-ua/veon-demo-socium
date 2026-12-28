// Filter, sort and selection for the six complexes. All rows are in the HTML; this only reorders and hides them.
const root = document.querySelector<HTMLElement>("[data-projects]");
const list = root?.querySelector<HTMLElement>("[data-list]");
if (root && list) {
  const rows = [...list.querySelectorAll<HTMLElement>("[data-row]")];
  const shots = [...root.querySelectorAll<HTMLElement>("[data-shot]")];
  const count = root.querySelector<HTMLElement>("[data-count]");
  const caption = root.querySelector<HTMLElement>("[data-caption]");
  const mail = root.querySelector<HTMLAnchorElement>("[data-mail]");
  const sort = root.querySelector<HTMLSelectElement>("[data-sort]");
  const filter: Record<string, string> = { class: "", state: "" };
  let selected = rows[0]?.dataset.row ?? "";

  const select = (id: string) => {
    if (!id || id === selected) return;
    const row = rows.find((r) => r.dataset.row === id);
    if (!row) return;
    for (const s of shots) {
      s.classList.toggle("is-prev", s.dataset.shot === selected);
      s.classList.toggle("is-current", s.dataset.shot === id);
      s.toggleAttribute("aria-hidden", false);
      if (s.dataset.shot !== id) s.setAttribute("aria-hidden", "true");
    }
    for (const r of rows) {
      const on = r === row;
      r.classList.toggle("is-selected", on);
      r.querySelector("[data-select]")?.setAttribute("aria-pressed", String(on));
    }
    selected = id;
    if (caption) caption.textContent = row.dataset.caption ?? "";
    if (mail) mail.href = row.dataset.mail ?? mail.href;
  };

  const apply = () => {
    const visible = rows.filter((r) => {
      const ok = (!filter.class || r.dataset.class === filter.class) && (!filter.state || (r.dataset.state ?? "").split(" ").includes(filter.state));
      r.hidden = !ok;
      return ok;
    });
    const dir = sort?.value === "desc" ? -1 : 1;
    [...rows].sort((a, b) => dir * (Number(a.dataset.price) - Number(b.dataset.price))).forEach((r) => list.append(r));
    if (count) count.textContent = `Показано ${visible.length} з ${rows.length} комплексів`;
    if (!visible.some((r) => r.dataset.row === selected)) {
      const first = [...list.querySelectorAll<HTMLElement>("[data-row]:not([hidden])")][0];
      select(first?.dataset.row ?? "");
    }
  };

  rows.forEach((r) => r.querySelector("[data-select]")?.addEventListener("click", () => select(r.dataset.row ?? "")));
  root.querySelectorAll<HTMLButtonElement>("[data-filter]").forEach((b) => b.addEventListener("click", () => {
    const key = b.dataset.filter ?? "";
    filter[key] = b.dataset.value ?? "";
    root.querySelectorAll<HTMLButtonElement>(`[data-filter="${key}"]`).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    apply();
  }));
  sort?.addEventListener("change", apply);

  // A home on the first screen opens its own row.
  document.querySelectorAll<HTMLAnchorElement>("[data-goto]").forEach((a) => a.addEventListener("click", (e) => {
    root.querySelectorAll<HTMLButtonElement>('[data-filter][data-value=""]').forEach((b) => b.click());
    select(a.dataset.goto ?? "");
    // Wide screens: show the image and the rows together instead of jumping to one row.
    if (window.matchMedia("(min-width: 80rem)").matches) {
      e.preventDefault();
      root.querySelector("[data-grid]")?.scrollIntoView();
      rows.find((r) => r.dataset.row === selected)?.querySelector<HTMLElement>("[data-select]")?.focus({ preventScroll: true });
    }
  }));
}
