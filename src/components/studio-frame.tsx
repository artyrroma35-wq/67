import { Component, useEffect, useState, type ReactNode } from "react";
import { Minus, Plus, RotateCcw, RotateCw } from "lucide-react";
import { formatKr, PRICE } from "@/lib/catalog";
import { useStudio } from "@/lib/studio-store";

class StageBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return (
        <div className="absolute inset-0 grid place-items-center px-6 text-center text-cream">
          <p>Не удалось открыть 3D-просмотр в этом браузере.</p>
        </div>
      );
    }
    return this.props.children;
  }
}

function StudioFallback() {
  return (
    <div className="absolute inset-0 grid place-items-center">
      <div className="text-center">
        <p className="display text-3xl text-cream">ORRIS</p>
        <div className="mx-auto mt-4 h-px w-16 overflow-hidden bg-cream/25">
          <div className="load-bar h-px w-8 bg-brass" />
        </div>
      </div>
    </div>
  );
}

function ToolButton({
  label,
  pressed,
  onClick,
  children,
}: {
  label: string;
  pressed?: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      className={`press grid size-11 place-items-center rounded-full ${pressed ? "bg-ink text-paper" : "text-ink"}`}
      aria-label={label}
      aria-pressed={pressed}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

function StudioChrome() {
  const autoRotate = useStudio((state) => state.autoRotate);
  const toggleAutoRotate = useStudio((state) => state.toggleAutoRotate);
  const resetView = useStudio((state) => state.resetView);
  const zoom = useStudio((state) => state.zoom);

  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between p-4 sm:p-5">
      <div className="flex items-start justify-between">
        <p className="text-xs font-medium uppercase tracking-widest text-cream opacity-75">Студия</p>
        <p className="display text-lg text-cream opacity-90">No. 04</p>
      </div>
      <div className="flex flex-col items-center gap-3">
        <div className="flex w-full items-end justify-between gap-4 lg:hidden">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-cream opacity-75">Дуга</p>
            <p className="display text-2xl text-cream">{formatKr(PRICE)}</p>
          </div>
          <p className="max-w-40 text-right text-xs leading-snug text-cream opacity-75">
            Тяните, чтобы повернуть. Щипок — масштаб.
          </p>
        </div>
        <p className="hidden text-xs text-cream opacity-75 lg:block">
          Перетащите, чтобы повернуть. Колёсико — масштаб.
        </p>
        <div className="pill pointer-events-auto flex items-center gap-1 rounded-full bg-cream p-1 text-ink">
          <ToolButton label="Автоповорот" pressed={autoRotate} onClick={toggleAutoRotate}>
            <RotateCw className={autoRotate ? "spin-slow" : undefined} size={18} strokeWidth={1.6} />
          </ToolButton>
          <ToolButton label="Сбросить камеру" onClick={resetView}>
            <RotateCcw size={18} strokeWidth={1.6} />
          </ToolButton>
          <span className="mx-1 h-5 w-px bg-line" aria-hidden />
          <ToolButton label="Отдалить" onClick={() => zoom(-1)}>
            <Minus size={18} strokeWidth={1.6} />
          </ToolButton>
          <ToolButton label="Приблизить" onClick={() => zoom(1)}>
            <Plus size={18} strokeWidth={1.6} />
          </ToolButton>
        </div>
      </div>
    </div>
  );
}

export function StudioFrame() {
  const [Stage, setStage] = useState<typeof import("./product-stage").ProductStage | null>(null);

  useEffect(() => {
    let live = true;
    import("./product-stage").then((mod) => {
      if (live) setStage(() => mod.ProductStage);
    });
    return () => {
      live = false;
    };
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target;
      if (target instanceof HTMLElement && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) {
        return;
      }
      if (document.querySelector("[role='dialog']")) return;
      if (event.key === "+" || event.key === "=") {
        event.preventDefault();
        useStudio.getState().zoom(1);
      } else if (event.key === "-" || event.key === "_") {
        event.preventDefault();
        useStudio.getState().zoom(-1);
      } else if (
        event.key === "0" ||
        event.key === "r" ||
        event.key === "R" ||
        event.key === "к" ||
        event.key === "К"
      ) {
        useStudio.getState().resetView();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section className="studio-frame lg:order-2" aria-label="Трёхмерный просмотр лампы">
      <StageBoundary>
        <div className="absolute inset-0">{Stage ? <Stage /> : <StudioFallback />}</div>
      </StageBoundary>
      <div className="vignette pointer-events-none absolute inset-0" aria-hidden />
      <StudioChrome />
    </section>
  );
}
