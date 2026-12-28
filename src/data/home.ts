// All facts come from veon/client.json (W-F001…W-F028). Do not add numbers that are not there.
import type { ImageMetadata } from "astro";

const files = import.meta.glob<{ default: ImageMetadata }>("../assets/*.jpg", { eager: true });
export function img(name: string): ImageMetadata {
  const file = files[`../assets/${name}.jpg`];
  if (!file) throw new Error(`Image not found: ${name}`);
  return file.default;
}

export const phone = { href: "tel:+380970000215", text: "097\u00a00000\u00a0215" };
export const email = "sociumdeveloper@gmail.com";
export const soon = "Розділ у розробці";
export const socials = [
  { name: "Telegram-канал", url: "https://t.me/socium_developer" },
  { name: "Instagram", url: "https://www.instagram.com/socium_developer/" },
  { name: "Facebook", url: "https://www.facebook.com/sociumdeveloper/" },
];

// Confirmed profiles for the Organization markup (client.json, socials).
export const profiles = [socials[1].url, socials[2].url, "https://www.youtube.com/@sociumdeveloper", "https://www.tiktok.com/@socium_developer"];

export interface Project {
  id: string;
  street: string;
  name: string;
  className: "Комфорт" | "Комфорт плюс" | "Бізнес";
  ready: boolean;
  fresh: boolean;
  status: string[];
  price: number;
  months: number | null;
}

// W-F001…W-F006, ordered by the starting price.
export const projects: Project[] = [
  { id: "business-port", street: "вул.\u00a0Надрічна", name: "Business Port", className: "Бізнес", ready: true, fresh: false, status: ["Готові квартири"], price: 47200, months: null },
  { id: "kozatskyi", street: "вул.\u00a0Довженка-Мазепи", name: "ЖК\u00a0Козацький", className: "Комфорт", ready: true, fresh: false, status: ["Готові квартири"], price: 49900, months: 10 },
  { id: "harmonia", street: "вул.\u00a0Галицька", name: "ЖК\u00a0Гармонія", className: "Комфорт", ready: false, fresh: true, status: ["Старт продажу 2-го будинку"], price: 50800, months: 25 },
  { id: "astoria", street: "вул.\u00a0Гетьмана Мазепи", name: "Асторія", className: "Комфорт плюс", ready: false, fresh: true, status: ["Новий проєкт"], price: 51300, months: 31 },
  { id: "senat", street: "вул.\u00a0Хоткевича", name: "SENAT", className: "Бізнес", ready: false, fresh: true, status: ["Відкрито продаж"], price: 51500, months: 10 },
  { id: "pivdenne", street: "вул.\u00a0Коновальця-Дудаєва", name: "Містечко Південне", className: "Комфорт плюс", ready: true, fresh: true, status: ["Готові квартири", "Старт продажу 2-ї черги"], price: 53500, months: 22 },
];

export const uah = (n: number) => String(n).replace(/(\d)(?=(\d{3})+$)/g, "$1\u00a0");
export const alt = (p: Project) => `${p.name}, ${p.street}, візуалізація`.replace(/\u00a0/g, " ");
export const mailto = (name: string) => `mailto:${email}?subject=${encodeURIComponent(`Запит: ${name.replace(/\u00a0/g, " ")}`)}`;
export const months = (n: number) => `до ${n} ${n % 10 === 1 && n % 100 !== 11 ? "місяця" : "місяців"}`;

// W-F008…W-F012. Comfort Park has no house number in the data, so none is shown.
export const built = [
  { id: "elitnyi", number: "35", street: "вул.\u00a0Ольги Кисілевської", name: "ЖК\u00a0Елітний", render: false, note: "" },
  { id: "molodizhnyi", number: "53", street: "вул.\u00a0Молодіжна", name: "ЖК\u00a0Молодіжний", render: false, note: "" },
  { id: "parkovyi", number: "1", street: "вул.\u00a0Романа Вірастюка", name: "ЖК\u00a0Парковий", render: false, note: "" },
  { id: "zatyshnyi", number: "20", street: "вул.\u00a0Горбачевського", name: "ЖК\u00a0Затишний", render: true, note: "" },
  { id: "comfort-park", number: "", street: "вул.\u00a0Хіміків", name: "Comfort Park", render: false, note: "спільно з blago developer" },
];

// W-F014, W-F018, W-F017, W-F016.
export const awards = [
  { who: "ЛУН", what: "ТОП-2 за зданими квартирами за 2024 рік в Івано-Франківській області" },
  { who: "ЛУН Місто Awards 2026", what: "перемога в номінації «Моє місто»" },
  { who: "European Property Awards 2026–2027", what: "Business Port, перемога у двох номінаціях" },
  { who: "European Property Awards", what: "Містечко Південне, дві нагороди" },
];

const route = (to: string) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(to)}`;
const week = "Пн–Пт 9:00–18:00";
// Routes: the office has a house number; the other points use the sales office coordinates from audit/home-source.html.
// Business Port: the map marks that point with the name of another complex, so it gets no route link.
export const office = { place: "вул.\u00a0Івасюка,\u00a084", role: "Представницький офіс", hours: [week], route: route("Івано-Франківськ, вулиця Івасюка, 84") };
export const points = [
  { place: "вул.\u00a0Довженка-Мазепи (кільце)", role: "Відділ продажу ЖК\u00a0Козацький", hours: [week, "Сб 10:00–14:00"], route: route("48.905221,24.681670") },
  { place: "вул.\u00a0Довженка (WOG)", role: "Відділ продажу ЖК\u00a0Козацький", hours: [week], route: route("48.902941,24.685618") },
  { place: "вул.\u00a0Молодіжна", role: "Відділ продажу ЖК\u00a0Молодіжний", hours: [week], route: route("48.928361,24.735056") },
  { place: "вул.\u00a0Надрічна", role: "Відділ продажу Business Port", hours: [week], route: "" },
];
