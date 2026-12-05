import { i as __toESM } from "../_runtime.mjs";
import { a as require_jsx_runtime, o as require_react } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as create } from "../_libs/zustand.mjs";
import { a as RotateCcw, i as RotateCw, o as Plus, r as ShoppingBag, s as Minus, t as X } from "../_libs/lucide-react.mjs";
import { i as SliderTrack, n as SliderRange, r as SliderThumb, t as Slider } from "../_libs/@radix-ui/react-slider+[...].mjs";
import { n as SwitchThumb, t as Switch } from "../_libs/radix-ui__react-switch.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-Bvt5FSYi.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var PRICE = 12400;
var FINISHES = [
	{
		id: "bone",
		name: "Кость",
		glaze: "Керамика и латунь",
		note: "Тёплый колокол цвета слоновой кости, дуга из шлифованной латуни, основание из травертина.",
		swatch: ["#f0e6d4", "#b08a52"],
		shade: {
			color: "#f3eadb",
			roughness: .48,
			metalness: .02,
			transmission: 0,
			thickness: .4,
			clearcoat: .12
		},
		metal: {
			color: "#b08d56",
			roughness: .34,
			metalness: 1
		},
		base: {
			color: "#d7c8b2",
			roughness: .82,
			metalness: .02
		},
		glow: "#ffb56a"
	},
	{
		id: "obsidian",
		name: "Обсидиан",
		glaze: "Шамот и воронёная сталь",
		note: "Глубокий матовый колокол, дуга из воронёной стали, основание почти чёрного камня.",
		swatch: ["#1c1b1e", "#8d9096"],
		shade: {
			color: "#141418",
			roughness: .38,
			metalness: .22,
			transmission: 0,
			thickness: .4,
			clearcoat: .28
		},
		metal: {
			color: "#9aa0a6",
			roughness: .26,
			metalness: 1
		},
		base: {
			color: "#2c2926",
			roughness: .72,
			metalness: .08
		},
		glow: "#ffc08a"
	},
	{
		id: "amber",
		name: "Янтарь",
		glaze: "Стекло и медь",
		note: "Полупрозрачный янтарный колокол, медная дуга, основание тёплого ореха.",
		swatch: ["#e39a3a", "#b4683c"],
		shade: {
			color: "#e7a24a",
			roughness: .08,
			metalness: 0,
			transmission: .92,
			thickness: .9,
			clearcoat: 1
		},
		metal: {
			color: "#b4683c",
			roughness: .32,
			metalness: 1
		},
		base: {
			color: "#6b3f2a",
			roughness: .52,
			metalness: .06
		},
		glow: "#ff9a3c"
	},
	{
		id: "sage",
		name: "Шалфей",
		glaze: "Глазурь и античная латунь",
		note: "Глухая шалфейная глазурь, патинированная латунь, светлый известняк.",
		swatch: ["#8ea48b", "#8c7048"],
		shade: {
			color: "#8fa48c",
			roughness: .52,
			metalness: .02,
			transmission: 0,
			thickness: .4,
			clearcoat: .14
		},
		metal: {
			color: "#8d7349",
			roughness: .42,
			metalness: .92
		},
		base: {
			color: "#cfc4b2",
			roughness: .84,
			metalness: .02
		},
		glow: "#ffc48a"
	},
	{
		id: "milk",
		name: "Молоко",
		glaze: "Молочное стекло и никель",
		note: "Рассеивающее молочное стекло, полированный никель, основание из белого мрамора.",
		swatch: ["#f4f1ea", "#c9ccd0"],
		shade: {
			color: "#f7f4ee",
			roughness: .14,
			metalness: 0,
			transmission: .62,
			thickness: 1.15,
			clearcoat: .45
		},
		metal: {
			color: "#d5d8dc",
			roughness: .16,
			metalness: 1
		},
		base: {
			color: "#e6e1d8",
			roughness: .42,
			metalness: .05
		},
		glow: "#fff1dd"
	}
];
var IDS = new Set(FINISHES.map((finish) => finish.id));
function isFinishId(value) {
	return IDS.has(value);
}
function getFinish(id) {
	return FINISHES.find((finish) => finish.id === id) ?? FINISHES[0];
}
function formatKr(value) {
	return `${new Intl.NumberFormat("ru-RU").format(value)}\u00a0kr`;
}
var SPECS = [
	["Высота", "46 см"],
	["Основание", "Ø 24 см"],
	["Источник", "LED 6 Вт · 2700 K"],
	["Управление", "касание основания"],
	["Кабель", "ткань, 1,8 м"]
];
var LIGHT_DEFAULTS = {
	key: 2.7,
	fill: .55,
	rim: 1.35,
	warmth: .7
};
var LIGHT_RANGES = {
	key: {
		min: .2,
		max: 5,
		step: .05
	},
	fill: {
		min: 0,
		max: 2,
		step: .05
	},
	rim: {
		min: 0,
		max: 3,
		step: .05
	},
	warmth: {
		min: 0,
		max: 1,
		step: .01
	}
};
var STORAGE_KEY = "orris.studio.v1";
function clamp(value, min, max, fallback) {
	if (typeof value !== "number" || !Number.isFinite(value)) return fallback;
	return Math.min(max, Math.max(min, value));
}
var useStudio = create((set) => ({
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
	zoom: (zoomDir) => set((state) => ({
		zoomToken: state.zoomToken + 1,
		zoomDir
	})),
	resetLights: () => set({
		...LIGHT_DEFAULTS,
		lampOn: true
	}),
	hydrate: (partial) => set(partial)
}));
function readPersisted() {
	if (typeof window === "undefined") return null;
	const raw = window.localStorage.getItem(STORAGE_KEY);
	if (!raw) return null;
	try {
		const data = JSON.parse(raw);
		return {
			finishId: typeof data.finishId === "string" && isFinishId(data.finishId) ? data.finishId : "bone",
			key: clamp(data.key, LIGHT_RANGES.key.min, LIGHT_RANGES.key.max, LIGHT_DEFAULTS.key),
			fill: clamp(data.fill, LIGHT_RANGES.fill.min, LIGHT_RANGES.fill.max, LIGHT_DEFAULTS.fill),
			rim: clamp(data.rim, LIGHT_RANGES.rim.min, LIGHT_RANGES.rim.max, LIGHT_DEFAULTS.rim),
			warmth: clamp(data.warmth, LIGHT_RANGES.warmth.min, LIGHT_RANGES.warmth.max, LIGHT_DEFAULTS.warmth),
			lampOn: typeof data.lampOn === "boolean" ? data.lampOn : true,
			autoRotate: typeof data.autoRotate === "boolean" ? data.autoRotate : true,
			qty: Math.round(clamp(data.qty, 0, 99, 0))
		};
	} catch {
		return null;
	}
}
function persistStudio(state) {
	const payload = {
		finishId: state.finishId,
		key: state.key,
		fill: state.fill,
		rim: state.rim,
		warmth: state.warmth,
		lampOn: state.lampOn,
		autoRotate: state.autoRotate,
		qty: state.qty
	};
	window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
}
var StageBoundary = class extends import_react.Component {
	state = { failed: false };
	static getDerivedStateFromError() {
		return { failed: true };
	}
	render() {
		if (this.state.failed) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute inset-0 grid place-items-center px-6 text-center text-cream",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Не удалось открыть 3D-просмотр в этом браузере." })
		});
		return this.props.children;
	}
};
function StudioFallback() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "absolute inset-0 grid place-items-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "text-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "display text-3xl text-cream",
				children: "ORRIS"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mx-auto mt-4 h-px w-16 overflow-hidden bg-cream/25",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "load-bar h-px w-8 bg-brass" })
			})]
		})
	});
}
function ToolButton({ label, pressed, onClick, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		className: `press grid size-11 place-items-center rounded-full ${pressed ? "bg-ink text-paper" : "text-ink"}`,
		"aria-label": label,
		"aria-pressed": pressed,
		onClick,
		children
	});
}
function StudioChrome() {
	const autoRotate = useStudio((state) => state.autoRotate);
	const toggleAutoRotate = useStudio((state) => state.toggleAutoRotate);
	const resetView = useStudio((state) => state.resetView);
	const zoom = useStudio((state) => state.zoom);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pointer-events-none absolute inset-0 z-10 flex flex-col justify-between p-4 sm:p-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-start justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-medium uppercase tracking-widest text-cream opacity-75",
				children: "Студия"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "display text-lg text-cream opacity-90",
				children: "No. 04"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col items-center gap-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex w-full items-end justify-between gap-4 lg:hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium uppercase tracking-widest text-cream opacity-75",
						children: "Дуга"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "display text-2xl text-cream",
						children: formatKr(PRICE)
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "max-w-40 text-right text-xs leading-snug text-cream opacity-75",
						children: "Тяните, чтобы повернуть. Щипок — масштаб."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "hidden text-xs text-cream opacity-75 lg:block",
					children: "Перетащите, чтобы повернуть. Колёсико — масштаб."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pill pointer-events-auto flex items-center gap-1 rounded-full bg-cream p-1 text-ink",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToolButton, {
							label: "Автоповорот",
							pressed: autoRotate,
							onClick: toggleAutoRotate,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCw, {
								className: autoRotate ? "spin-slow" : void 0,
								size: 18,
								strokeWidth: 1.6
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToolButton, {
							label: "Сбросить камеру",
							onClick: resetView,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, {
								size: 18,
								strokeWidth: 1.6
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mx-1 h-5 w-px bg-line",
							"aria-hidden": true
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToolButton, {
							label: "Отдалить",
							onClick: () => zoom(-1),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, {
								size: 18,
								strokeWidth: 1.6
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToolButton, {
							label: "Приблизить",
							onClick: () => zoom(1),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
								size: 18,
								strokeWidth: 1.6
							})
						})
					]
				})
			]
		})]
	});
}
function StudioFrame() {
	const [Stage, setStage] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		let live = true;
		import("./product-stage-BLe-tqjQ.mjs").then((mod) => {
			if (live) setStage(() => mod.ProductStage);
		});
		return () => {
			live = false;
		};
	}, []);
	(0, import_react.useEffect)(() => {
		const onKey = (event) => {
			if (event.metaKey || event.ctrlKey || event.altKey) return;
			const target = event.target;
			if (target instanceof HTMLElement && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) return;
			if (document.querySelector("[role='dialog']")) return;
			if (event.key === "+" || event.key === "=") {
				event.preventDefault();
				useStudio.getState().zoom(1);
			} else if (event.key === "-" || event.key === "_") {
				event.preventDefault();
				useStudio.getState().zoom(-1);
			} else if (event.key === "0" || event.key === "r" || event.key === "R" || event.key === "к" || event.key === "К") useStudio.getState().resetView();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "studio-frame lg:order-2",
		"aria-label": "Трёхмерный просмотр лампы",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StageBoundary, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0",
				children: Stage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stage, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StudioFallback, {})
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "vignette pointer-events-none absolute inset-0",
				"aria-hidden": true
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StudioChrome, {})
		]
	});
}
function PersistStudio() {
	(0, import_react.useEffect)(() => {
		const saved = readPersisted();
		if (saved) useStudio.getState().hydrate(saved);
		else if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) useStudio.getState().setAutoRotate(false);
		return useStudio.subscribe((state) => persistStudio(state));
	}, []);
	return null;
}
function Label({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
		className: "text-xs font-medium uppercase tracking-widest text-muted",
		children
	});
}
function Field({ id, label, value, min, max, step, onChange, ends }) {
	const pct = Math.round((value - min) / (max - min) * 100);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-1 flex items-baseline justify-between gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
			htmlFor: id,
			className: "text-sm text-ink",
			children: label
		}), ends ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "text-xs text-muted",
			children: [
				ends[0],
				" — ",
				ends[1]
			]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-xs tabular-nums text-muted",
			children: pct
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Slider, {
		id,
		className: "relative flex h-11 w-full touch-none items-center select-none",
		min,
		max,
		step,
		value: [value],
		onValueChange: ([next]) => onChange(next ?? value),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderTrack, {
			className: "relative h-px grow bg-line",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderRange, { className: "absolute h-px bg-brass" })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderThumb, {
			className: "block size-4 rounded-full border border-brass bg-paper",
			"aria-label": label
		})]
	})] });
}
function ToggleRow({ id, label, detail, checked, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-between gap-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
			htmlFor: id,
			className: "text-sm text-ink",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs text-muted",
			children: detail
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
			id,
			checked,
			onCheckedChange: onChange,
			className: "relative h-7 w-12 shrink-0 rounded-full bg-line transition-colors data-[state=checked]:bg-ink",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SwitchThumb, { className: "block size-5 translate-x-1 rounded-full bg-paper transition-transform duration-200 data-[state=checked]:translate-x-6" })
		})]
	});
}
function Stepper({ qty, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center rounded-full border border-line",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "press grid size-11 place-items-center",
				"aria-label": "Уменьшить количество",
				onClick: () => onChange(qty - 1),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, {
					size: 16,
					strokeWidth: 1.6
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "w-6 text-center text-sm tabular-nums",
				children: qty
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "press grid size-11 place-items-center",
				"aria-label": "Увеличить количество",
				onClick: () => onChange(qty + 1),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
					size: 16,
					strokeWidth: 1.6
				})
			})
		]
	});
}
function CartDrawer({ open, onClose }) {
	const [rendered, setRendered] = (0, import_react.useState)(false);
	const qty = useStudio((state) => state.qty);
	const finish = getFinish(useStudio((state) => state.finishId));
	const setQty = useStudio((state) => state.setQty);
	(0, import_react.useEffect)(() => {
		if (open) setRendered(true);
	}, [open]);
	(0, import_react.useEffect)(() => {
		if (open || !rendered) return;
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setRendered(false);
	}, [open, rendered]);
	(0, import_react.useEffect)(() => {
		if (!rendered) return;
		const previous = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		return () => {
			document.body.style.overflow = previous;
		};
	}, [rendered]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const onKey = (event) => {
			if (event.key === "Escape") onClose();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [open, onClose]);
	if (!rendered) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `fixed inset-0 z-40 bg-ink/40 ${open ? "scrim-in" : "scrim-out"}`,
		onClick: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": "cart-title",
			className: `absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-paper px-6 py-6 text-ink sm:px-8 ${open ? "drawer-in" : "drawer-out"}`,
			onClick: (event) => event.stopPropagation(),
			onAnimationEnd: (event) => {
				if (event.target !== event.currentTarget) return;
				if (!open) setRendered(false);
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					id: "cart-title",
					className: "display text-3xl",
					children: "Корзина"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "press grid size-11 place-items-center rounded-full border border-line",
					"aria-label": "Закрыть корзину",
					onClick: onClose,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
						size: 18,
						strokeWidth: 1.6
					})
				})]
			}), qty === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-1 flex-col justify-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "display text-4xl",
						children: "Пусто"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-xs text-sm leading-relaxed text-muted",
						children: "На витрине — No. 04. Добавьте лампу, когда выберете отделку."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "press mt-8 h-12 rounded-full bg-ink text-paper",
						onClick: onClose,
						children: "К лампе"
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-10 flex flex-1 flex-col",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 size-11 shrink-0 rounded-full border border-line",
							style: { background: `linear-gradient(135deg, ${finish.swatch[0]} 50%, ${finish.swatch[1]} 50%)` },
							"aria-hidden": true
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "display text-2xl",
									children: "Дуга"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm text-muted",
									children: ["No. 04 · ", finish.name]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm text-ink-soft",
									children: formatKr(PRICE)
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm text-muted",
							children: "Количество"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stepper, {
							qty,
							onChange: setQty
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-auto border-t border-line pt-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-baseline justify-between gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm text-muted",
								children: "Итого"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "display text-3xl",
								children: formatKr(PRICE * qty)
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-sm leading-relaxed text-muted",
							children: "Оплата не подключена. Список хранится только в этом браузере."
						})]
					})
				]
			})]
		})
	});
}
function ShopPanel() {
	const finishId = useStudio((state) => state.finishId);
	const finish = getFinish(finishId);
	const qty = useStudio((state) => state.qty);
	const lampOn = useStudio((state) => state.lampOn);
	const autoRotate = useStudio((state) => state.autoRotate);
	const key = useStudio((state) => state.key);
	const fill = useStudio((state) => state.fill);
	const rim = useStudio((state) => state.rim);
	const warmth = useStudio((state) => state.warmth);
	const setFinish = useStudio((state) => state.setFinish);
	const addToCart = useStudio((state) => state.addToCart);
	const setQty = useStudio((state) => state.setQty);
	const setLampOn = useStudio((state) => state.setLampOn);
	const setAutoRotate = useStudio((state) => state.setAutoRotate);
	const setKey = useStudio((state) => state.setKey);
	const setFill = useStudio((state) => state.setFill);
	const setRim = useStudio((state) => state.setRim);
	const setWarmth = useStudio((state) => state.setWarmth);
	const resetLights = useStudio((state) => state.resetLights);
	const lightsDirty = lampOn !== true || key !== LIGHT_DEFAULTS.key || fill !== LIGHT_DEFAULTS.fill || rim !== LIGHT_DEFAULTS.rim || warmth !== LIGHT_DEFAULTS.warmth;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
		className: "px-5 py-7 sm:px-8 sm:py-8 lg:order-1 lg:min-h-0 lg:overflow-y-auto",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex w-full max-w-md flex-col gap-8 lg:mx-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium uppercase tracking-widest text-muted",
						children: "No. 04 · Стокгольм"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "display mt-3 text-5xl text-ink sm:text-6xl",
						children: "Дуга"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-lg text-ink-soft",
						children: "Настольная лампа"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 max-w-prose text-base leading-relaxed text-ink-soft",
						children: "Латунная дуга выносит колокол над столом. Свет тёплый и направлен вниз — на поверхность, не в глаза."
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "display text-4xl text-ink",
						children: formatKr(PRICE)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 flex items-center gap-2 text-sm text-muted",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "size-1.5 rounded-full bg-brass",
							"aria-hidden": true
						}), "В мастерской · 3–5 дней"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "press mt-5 h-12 w-full rounded-full bg-ink text-sm font-medium text-paper",
						onClick: addToCart,
						children: qty === 0 ? "В корзину" : "Добавить ещё"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex h-11 items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "sr-only",
							"aria-live": "polite",
							children: qty > 0 ? `В корзине ${qty}` : "Корзина пуста"
						}), qty > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm text-muted",
							children: "В корзине"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stepper, {
							qty,
							onChange: setQty
						})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm text-muted",
							children: "Все отделки — одна цена"
						})]
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Отделка" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 flex flex-wrap gap-2",
						role: "radiogroup",
						"aria-label": "Отделка",
						children: FINISHES.map((item) => {
							const selected = item.id === finishId;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								role: "radio",
								"aria-label": item.name,
								"aria-checked": selected,
								onClick: () => setFinish(item.id),
								className: `press size-11 rounded-full border border-line ${selected ? "ring-2 ring-brass ring-offset-2 ring-offset-paper" : ""}`,
								style: { background: `linear-gradient(135deg, ${item.swatch[0]} 50%, ${item.swatch[1]} 50%)` }
							}, item.id);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "fade-swap mt-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "display text-2xl text-ink",
								children: finish.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-muted",
								children: finish.glaze
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm leading-relaxed text-ink-soft",
								children: finish.note
							})
						]
					}, finish.id)
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-2 border-t border-line pt-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-2 flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Свет" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "text-sm text-muted underline-offset-4 hover:text-ink hover:underline disabled:opacity-40",
								onClick: resetLights,
								disabled: !lightsDirty,
								children: "Сбросить"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToggleRow, {
							id: "lamp",
							label: "Лампа",
							detail: lampOn ? "Включена" : "Выключена",
							checked: lampOn,
							onChange: setLampOn
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToggleRow, {
							id: "spin",
							label: "Вращение",
							detail: "Медленный оборот в студии",
							checked: autoRotate,
							onChange: setAutoRotate
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2 flex flex-col gap-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									id: "key-light",
									label: "Основной",
									value: key,
									...LIGHT_RANGES.key,
									onChange: setKey
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									id: "fill-light",
									label: "Заполняющий",
									value: fill,
									...LIGHT_RANGES.fill,
									onChange: setFill
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									id: "rim-light",
									label: "Контур",
									value: rim,
									...LIGHT_RANGES.rim,
									onChange: setRim
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									id: "warmth",
									label: "Теплота",
									value: warmth,
									...LIGHT_RANGES.warmth,
									onChange: setWarmth,
									ends: ["холод", "тепло"]
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border-t border-line pt-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Характеристики" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
							className: "mt-4 flex flex-col gap-2 text-sm",
							children: SPECS.map(([name, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-baseline justify-between gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-muted",
									children: name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "text-right text-ink",
									children: value
								})]
							}, name))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-6 text-xs leading-relaxed text-muted",
							children: "Касание точки на основании включает лампу. Клавиша R сбрасывает камеру."
						})
					]
				})
			]
		})
	});
}
function Storefront() {
	const [cartOpen, setCartOpen] = (0, import_react.useState)(false);
	const qty = useStudio((state) => state.qty);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-dvh flex-col bg-paper text-ink lg:h-dvh lg:overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PersistStudio, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between border-b border-line bg-paper px-5 sm:px-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "leading-none",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "display text-2xl text-ink",
						children: "ORRIS"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs font-medium uppercase tracking-widest text-muted",
						children: "Ателье света"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "press flex h-11 items-center gap-2 rounded-full border border-line px-3",
					"aria-label": qty > 0 ? `Корзина, товаров: ${qty}` : "Корзина пуста",
					onClick: () => setCartOpen(true),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, {
						size: 18,
						strokeWidth: 1.6
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "min-w-4 text-sm tabular-nums",
						children: qty
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lg:grid lg:min-h-0 lg:flex-1 lg:grid-cols-[minmax(22rem,30rem)_minmax(0,1fr)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StudioFrame, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShopPanel, {})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartDrawer, {
				open: cartOpen,
				onClose: () => setCartOpen(false)
			})
		]
	});
}
var routes_exports = /* @__PURE__ */ __exportAll({ component: () => SplitComponent });
var SplitComponent = Storefront;
//#endregion
export { useStudio as n, getFinish as r, routes_exports as t };
