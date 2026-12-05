import { create } from "zustand";
import { isFinishId, type FinishId } from "@/lib/catalog";

export const LIGHT_DEFAULTS = {
  key: 4.4,
  fill: 1.15,
  rim: 2.1,
  warmth: 0.72,
};

export const LIGHT_RANGES = {
  key: { min: 0.2, max: 8, step: 0.05 },
  fill: { min: 0, max: 3, step: 0.05 },
  rim: { min: 0, max: 4, step: 0.05 },
  warmth: { min: 0, max: 1, step: 0.01 },
} as const;

type Persisted = {
  finishId: FinishId;
  key: number;
  fill: number;
  rim: number;
  warmth: number;
  lampOn: boolean;
  autoRotate: boolean;
  qty: number;
};

type StudioState = Persisted & {
  resetToken: number;
  zoomToken: number;
  zoomDir: 1 | -1;
  setFinish: (id: FinishId) => void;
  setKey: (value: number) => void;
  setFill: (value: number) => void;
  setRim: (value: number) => void;
  setWarmth: (value: number) => void;
  setLampOn: (on: boolean) => void;
  toggleLamp: () => void;
  setAutoRotate: (on: boolean) => void;
  toggleAutoRotate: () => void;
  addToCart: () => void;
  setQty: (qty: number) => void;
  resetView: () => void;
  zoom: (dir: 1 | -1) => void;
  resetLights: () => void;
  hydrate: (partial: Partial<Persisted>) => void;
};

const STORAGE_KEY = "orris.studio.v1";

function clamp(value: unknown, min: number, max: number, fallback: number) {
  if (typeof value !== "number" || !Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, value));
}

export const useStudio = create<StudioState>((set) => ({
  finishId: "bone",
  ...LIGHT_DEFAULTS,
  lampOn: true,
  autoRotate: true,
  qty: 0,
  resetToken: 0,
  zoomToken: 0,
  zoomDir: 1,
  setFinish: (finishId) => set({ finishId }),
  setKey: (key) => set({ key }),
  setFill: (fill) => set({ fill }),
  setRim: (rim) => set({ rim }),
  setWarmth: (warmth) => set({ warmth }),
  setLampOn: (lampOn) => set({ lampOn }),
  toggleLamp: () => set((state) => ({ lampOn: !state.lampOn })),
  setAutoRotate: (autoRotate) => set({ autoRotate }),
  toggleAutoRotate: () => set((state) => ({ autoRotate: !state.autoRotate })),
  addToCart: () => set((state) => ({ qty: Math.min(99, state.qty + 1) })),
  setQty: (qty) => set({ qty: Math.max(0, Math.min(99, Math.round(qty))) }),
  resetView: () => set((state) => ({ resetToken: state.resetToken + 1 })),
  zoom: (zoomDir) => set((state) => ({ zoomToken: state.zoomToken + 1, zoomDir })),
  resetLights: () => set({ ...LIGHT_DEFAULTS, lampOn: true }),
  hydrate: (partial) => set(partial),
}));

export function readPersisted(): Partial<Persisted> | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  try {
    const data = JSON.parse(raw) as Record<string, unknown>;
    const finishId =
      typeof data.finishId === "string" && isFinishId(data.finishId) ? data.finishId : "bone";
    return {
      finishId,
      key: clamp(data.key, LIGHT_RANGES.key.min, LIGHT_RANGES.key.max, LIGHT_DEFAULTS.key),
      fill: clamp(data.fill, LIGHT_RANGES.fill.min, LIGHT_RANGES.fill.max, LIGHT_DEFAULTS.fill),
      rim: clamp(data.rim, LIGHT_RANGES.rim.min, LIGHT_RANGES.rim.max, LIGHT_DEFAULTS.rim),
      warmth: clamp(
        data.warmth,
        LIGHT_RANGES.warmth.min,
        LIGHT_RANGES.warmth.max,
        LIGHT_DEFAULTS.warmth,
      ),
      lampOn: typeof data.lampOn === "boolean" ? data.lampOn : true,
      autoRotate: typeof data.autoRotate === "boolean" ? data.autoRotate : true,
      qty: Math.round(clamp(data.qty, 0, 99, 0)),
    };
  } catch {
    return null;
  }
}

export function persistStudio(state: StudioState) {
  const payload: Persisted = {
    finishId: state.finishId,
    key: state.key,
    fill: state.fill,
    rim: state.rim,
    warmth: state.warmth,
    lampOn: state.lampOn,
    autoRotate: state.autoRotate,
    qty: state.qty,
  };
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
}
