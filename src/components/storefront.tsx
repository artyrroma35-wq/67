import { useEffect, useState, type ReactNode } from "react";
import * as Slider from "@radix-ui/react-slider";
import * as Switch from "@radix-ui/react-switch";
import { Minus, Plus, ShoppingBag, X } from "lucide-react";
import { FINISHES, formatKr, getFinish, PRICE, SPECS, type FinishId } from "@/lib/catalog";
import {
  LIGHT_DEFAULTS,
  LIGHT_RANGES,
  persistStudio,
  readPersisted,
  useStudio,
} from "@/lib/studio-store";
import { StudioFrame } from "@/components/studio-frame";

function PersistStudio() {
  useEffect(() => {
    const saved = readPersisted();
    if (saved) useStudio.getState().hydrate(saved);
    else if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      useStudio.getState().setAutoRotate(false);
    }
    return useStudio.subscribe((state) => persistStudio(state));
  }, []);
  return null;
}

function Label({ children }: { children: ReactNode }) {
  return <h2 className="text-xs font-medium uppercase tracking-widest text-muted">{children}</h2>;
}

function Field({
  id,
  label,
  value,
  min,
  max,
  step,
  onChange,
  ends,
}: {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  ends?: [string, string];
}) {
  const pct = Math.round(((value - min) / (max - min)) * 100);
  return (
    <div>
      <div className="mb-1 flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm text-ink">
          {label}
        </label>
        {ends ? (
          <span className="text-xs text-muted">
            {ends[0]} — {ends[1]}
          </span>
        ) : (
          <span className="text-xs tabular-nums text-muted">{pct}</span>
        )}
      </div>
      <Slider.Root
        id={id}
        className="relative flex h-11 w-full touch-none items-center select-none"
        min={min}
        max={max}
        step={step}
        value={[value]}
        onValueChange={([next]) => onChange(next ?? value)}
      >
        <Slider.Track className="relative h-px grow bg-line">
          <Slider.Range className="absolute h-px bg-brass" />
        </Slider.Track>
        <Slider.Thumb
          className="block size-4 rounded-full border border-brass bg-paper"
          aria-label={label}
        />
      </Slider.Root>
    </div>
  );
}

function ToggleRow({
  id,
  label,
  detail,
  checked,
  onChange,
}: {
  id: string;
  label: string;
  detail: string;
  checked: boolean;
  onChange: (on: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <label htmlFor={id} className="text-sm text-ink">
          {label}
        </label>
        <p className="text-xs text-muted">{detail}</p>
      </div>
      <Switch.Root
        id={id}
        checked={checked}
        onCheckedChange={onChange}
        className="relative h-7 w-12 shrink-0 rounded-full bg-line transition-colors data-[state=checked]:bg-ink"
      >
        <Switch.Thumb className="block size-5 translate-x-1 rounded-full bg-paper transition-transform duration-200 data-[state=checked]:translate-x-6" />
      </Switch.Root>
    </div>
  );
}

function Stepper({ qty, onChange }: { qty: number; onChange: (qty: number) => void }) {
  return (
    <div className="flex items-center rounded-full border border-line">
      <button
        type="button"
        className="press grid size-11 place-items-center"
        aria-label="Уменьшить количество"
        onClick={() => onChange(qty - 1)}
      >
        <Minus size={16} strokeWidth={1.6} />
      </button>
      <span className="w-6 text-center text-sm tabular-nums">{qty}</span>
      <button
        type="button"
        className="press grid size-11 place-items-center"
        aria-label="Увеличить количество"
        onClick={() => onChange(qty + 1)}
      >
        <Plus size={16} strokeWidth={1.6} />
      </button>
    </div>
  );
}

function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [rendered, setRendered] = useState(false);
  const qty = useStudio((state) => state.qty);
  const finish = getFinish(useStudio((state) => state.finishId));
  const setQty = useStudio((state) => state.setQty);

  useEffect(() => {
    if (open) setRendered(true);
  }, [open]);

  useEffect(() => {
    if (open || !rendered) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setRendered(false);
  }, [open, rendered]);

  useEffect(() => {
    if (!rendered) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [rendered]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!rendered) return null;

  return (
    <div
      className={`fixed inset-0 z-40 bg-ink/40 ${open ? "scrim-in" : "scrim-out"}`}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        className={`absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-paper px-6 py-6 text-ink sm:px-8 ${open ? "drawer-in" : "drawer-out"}`}
        onClick={(event) => event.stopPropagation()}
        onAnimationEnd={(event) => {
          if (event.target !== event.currentTarget) return;
          if (!open) setRendered(false);
        }}
      >
        <div className="flex items-center justify-between">
          <h2 id="cart-title" className="display text-3xl">
            Корзина
          </h2>
          <button
            type="button"
            className="press grid size-11 place-items-center rounded-full border border-line"
            aria-label="Закрыть корзину"
            onClick={onClose}
          >
            <X size={18} strokeWidth={1.6} />
          </button>
        </div>

        {qty === 0 ? (
          <div className="flex flex-1 flex-col justify-center">
            <p className="display text-4xl">Пусто</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
              На витрине — No. 04. Добавьте лампу, когда выберете отделку.
            </p>
            <button
              type="button"
              className="press mt-8 h-12 rounded-full bg-ink text-paper"
              onClick={onClose}
            >
              К лампе
            </button>
          </div>
        ) : (
          <div className="mt-10 flex flex-1 flex-col">
            <div className="flex items-start gap-4">
              <span
                className="mt-1 size-11 shrink-0 rounded-full border border-line"
                style={{
                  background: `linear-gradient(135deg, ${finish.swatch[0]} 50%, ${finish.swatch[1]} 50%)`,
                }}
                aria-hidden
              />
              <div className="min-w-0 flex-1">
                <p className="display text-2xl">Дуга</p>
                <p className="text-sm text-muted">No. 04 · {finish.name}</p>
                <p className="mt-1 text-sm text-ink-soft">{formatKr(PRICE)}</p>
              </div>
            </div>
            <div className="mt-6 flex items-center justify-between">
              <span className="text-sm text-muted">Количество</span>
              <Stepper qty={qty} onChange={setQty} />
            </div>
            <div className="mt-auto border-t border-line pt-5">
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-sm text-muted">Итого</span>
                <span className="display text-3xl">{formatKr(PRICE * qty)}</span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                Оплата не подключена. Список хранится только в этом браузере.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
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
  const lightsDirty =
    lampOn !== true ||
    key !== LIGHT_DEFAULTS.key ||
    fill !== LIGHT_DEFAULTS.fill ||
    rim !== LIGHT_DEFAULTS.rim ||
    warmth !== LIGHT_DEFAULTS.warmth;

  return (
    <aside className="px-5 py-7 sm:px-8 sm:py-8 lg:order-1 lg:min-h-0 lg:overflow-y-auto">
      <div className="mx-auto flex w-full max-w-md flex-col gap-8 lg:mx-0">
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-muted">No. 04 · Стокгольм</p>
          <h1 className="display mt-3 text-5xl text-ink sm:text-6xl">Дуга</h1>
          <p className="mt-3 text-lg text-ink-soft">Настольная лампа</p>
          <p className="mt-4 max-w-prose text-base leading-relaxed text-ink-soft">
            Латунная дуга выносит колокол над столом. Свет тёплый и направлен вниз — на поверхность, не в
            глаза.
          </p>
        </div>

        <div>
          <p className="display text-4xl text-ink">{formatKr(PRICE)}</p>
          <p className="mt-2 flex items-center gap-2 text-sm text-muted">
            <span className="size-1.5 rounded-full bg-brass" aria-hidden />
            В мастерской · 3–5 дней
          </p>
          <button
            type="button"
            className="press mt-5 h-12 w-full rounded-full bg-ink text-sm font-medium text-paper"
            onClick={addToCart}
          >
            {qty === 0 ? "В корзину" : "Добавить ещё"}
          </button>
          <div className="mt-3 flex h-11 items-center justify-between">
            <p className="sr-only" aria-live="polite">
              {qty > 0 ? `В корзине ${qty}` : "Корзина пуста"}
            </p>
            {qty > 0 ? (
              <>
                <span className="text-sm text-muted">В корзине</span>
                <Stepper qty={qty} onChange={setQty} />
              </>
            ) : (
              <span className="text-sm text-muted">Все отделки — одна цена</span>
            )}
          </div>
        </div>

        <div>
          <Label>Отделка</Label>
          <div className="mt-4 flex flex-wrap gap-2" role="radiogroup" aria-label="Отделка">
            {FINISHES.map((item) => {
              const selected = item.id === finishId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="radio"
                  aria-label={item.name}
                  aria-checked={selected}
                  onClick={() => setFinish(item.id as FinishId)}
                  className={`press size-11 rounded-full border border-line ${selected ? "ring-2 ring-brass ring-offset-2 ring-offset-paper" : ""}`}
                  style={{
                    background: `linear-gradient(135deg, ${item.swatch[0]} 50%, ${item.swatch[1]} 50%)`,
                  }}
                />
              );
            })}
          </div>
          <div key={finish.id} className="fade-swap mt-4">
            <p className="display text-2xl text-ink">{finish.name}</p>
            <p className="mt-1 text-sm text-muted">{finish.glaze}</p>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{finish.note}</p>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-line pt-6">
          <div className="mb-2 flex items-center justify-between gap-3">
            <Label>Свет</Label>
            <button
              type="button"
              className="text-sm text-muted underline-offset-4 hover:text-ink hover:underline disabled:opacity-40"
              onClick={resetLights}
              disabled={!lightsDirty}
            >
              Сбросить
            </button>
          </div>
          <ToggleRow
            id="lamp"
            label="Лампа"
            detail={lampOn ? "Включена" : "Выключена"}
            checked={lampOn}
            onChange={setLampOn}
          />
          <ToggleRow
            id="spin"
            label="Вращение"
            detail="Медленный оборот в студии"
            checked={autoRotate}
            onChange={setAutoRotate}
          />
          <div className="mt-2 flex flex-col gap-1">
            <Field
              id="key-light"
              label="Основной"
              value={key}
              {...LIGHT_RANGES.key}
              onChange={setKey}
            />
            <Field
              id="fill-light"
              label="Заполняющий"
              value={fill}
              {...LIGHT_RANGES.fill}
              onChange={setFill}
            />
            <Field id="rim-light" label="Контур" value={rim} {...LIGHT_RANGES.rim} onChange={setRim} />
            <Field
              id="warmth"
              label="Теплота"
              value={warmth}
              {...LIGHT_RANGES.warmth}
              onChange={setWarmth}
              ends={["холод", "тепло"]}
            />
          </div>
        </div>

        <div className="border-t border-line pt-6">
          <Label>Характеристики</Label>
          <dl className="mt-4 flex flex-col gap-2 text-sm">
            {SPECS.map(([name, value]) => (
              <div key={name} className="flex items-baseline justify-between gap-4">
                <dt className="text-muted">{name}</dt>
                <dd className="text-right text-ink">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-xs leading-relaxed text-muted">
            Касание точки на основании включает лампу. Клавиша R сбрасывает камеру.
          </p>
        </div>
      </div>
    </aside>
  );
}

export function Storefront() {
  const [cartOpen, setCartOpen] = useState(false);
  const qty = useStudio((state) => state.qty);

  return (
    <div className="flex min-h-dvh flex-col bg-paper text-ink lg:h-dvh lg:overflow-hidden">
      <PersistStudio />
      <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between border-b border-line bg-paper px-5 sm:px-8">
        <div className="leading-none">
          <p className="display text-2xl text-ink">ORRIS</p>
          <p className="mt-1 text-xs font-medium uppercase tracking-widest text-muted">Ателье света</p>
        </div>
        <button
          type="button"
          className="press flex h-11 items-center gap-2 rounded-full border border-line px-3"
          aria-label={qty > 0 ? `Корзина, товаров: ${qty}` : "Корзина пуста"}
          onClick={() => setCartOpen(true)}
        >
          <ShoppingBag size={18} strokeWidth={1.6} />
          <span className="min-w-4 text-sm tabular-nums">{qty}</span>
        </button>
      </header>
      <div className="lg:grid lg:min-h-0 lg:flex-1 lg:grid-cols-[minmax(22rem,30rem)_minmax(0,1fr)]">
        <StudioFrame />
        <ShopPanel />
      </div>
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  );
}
