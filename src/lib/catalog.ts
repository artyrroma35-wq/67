export type FinishId = "bone" | "obsidian" | "amber" | "sage" | "milk";

export type Finish = {
  id: FinishId;
  name: string;
  glaze: string;
  note: string;
  swatch: [string, string];
  shade: {
    color: string;
    roughness: number;
    metalness: number;
    transmission: number;
    thickness: number;
    clearcoat: number;
  };
  metal: { color: string; roughness: number; metalness: number };
  base: { color: string; roughness: number; metalness: number };
  glow: string;
};

export const PRICE = 12400;

export const FINISHES: Finish[] = [
  {
    id: "bone",
    name: "Кость",
    glaze: "Керамика и латунь",
    note: "Тёплый колокол цвета слоновой кости, дуга из шлифованной латуни, основание из травертина.",
    swatch: ["#f0e6d4", "#b08a52"],
    shade: {
      color: "#f6efe4",
      roughness: 0.48,
      metalness: 0.02,
      transmission: 0,
      thickness: 0.4,
      clearcoat: 0.12,
    },
    metal: { color: "#d4b072", roughness: 0.22, metalness: 1 },
    base: { color: "#d7c8b2", roughness: 0.82, metalness: 0.02 },
    glow: "#ffb56a",
  },
  {
    id: "obsidian",
    name: "Обсидиан",
    glaze: "Шамот и воронёная сталь",
    note: "Глубокий матовый колокол, дуга из воронёной стали, основание почти чёрного камня.",
    swatch: ["#1c1b1e", "#8d9096"],
    shade: {
      color: "#141418",
      roughness: 0.38,
      metalness: 0.22,
      transmission: 0,
      thickness: 0.4,
      clearcoat: 0.28,
    },
    metal: { color: "#9aa0a6", roughness: 0.26, metalness: 1 },
    base: { color: "#2c2926", roughness: 0.72, metalness: 0.08 },
    glow: "#ffc08a",
  },
  {
    id: "amber",
    name: "Янтарь",
    glaze: "Стекло и медь",
    note: "Полупрозрачный янтарный колокол, медная дуга, основание тёплого ореха.",
    swatch: ["#e39a3a", "#b4683c"],
    shade: {
      color: "#e7a24a",
      roughness: 0.08,
      metalness: 0,
      transmission: 0.92,
      thickness: 0.9,
      clearcoat: 1,
    },
    metal: { color: "#b4683c", roughness: 0.32, metalness: 1 },
    base: { color: "#6b3f2a", roughness: 0.52, metalness: 0.06 },
    glow: "#ff9a3c",
  },
  {
    id: "sage",
    name: "Шалфей",
    glaze: "Глазурь и античная латунь",
    note: "Глухая шалфейная глазурь, патинированная латунь, светлый известняк.",
    swatch: ["#8ea48b", "#8c7048"],
    shade: {
      color: "#8fa48c",
      roughness: 0.52,
      metalness: 0.02,
      transmission: 0,
      thickness: 0.4,
      clearcoat: 0.14,
    },
    metal: { color: "#8d7349", roughness: 0.42, metalness: 0.92 },
    base: { color: "#cfc4b2", roughness: 0.84, metalness: 0.02 },
    glow: "#ffc48a",
  },
  {
    id: "milk",
    name: "Молоко",
    glaze: "Молочное стекло и никель",
    note: "Рассеивающее молочное стекло, полированный никель, основание из белого мрамора.",
    swatch: ["#f4f1ea", "#c9ccd0"],
    shade: {
      color: "#f7f4ee",
      roughness: 0.14,
      metalness: 0,
      transmission: 0.62,
      thickness: 1.15,
      clearcoat: 0.45,
    },
    metal: { color: "#d5d8dc", roughness: 0.16, metalness: 1 },
    base: { color: "#e6e1d8", roughness: 0.42, metalness: 0.05 },
    glow: "#fff1dd",
  },
];

const IDS = new Set(FINISHES.map((finish) => finish.id));

export function isFinishId(value: string): value is FinishId {
  return IDS.has(value as FinishId);
}

export function getFinish(id: FinishId): Finish {
  return FINISHES.find((finish) => finish.id === id) ?? FINISHES[0];
}

export function formatKr(value: number) {
  return `${new Intl.NumberFormat("ru-RU").format(value)}\u00a0kr`;
}

export const SPECS: [string, string][] = [
  ["Высота", "46 см"],
  ["Основание", "Ø 24 см"],
  ["Источник", "LED 6 Вт · 2700 K"],
  ["Управление", "касание основания"],
  ["Кабель", "ткань, 1,8 м"],
];
