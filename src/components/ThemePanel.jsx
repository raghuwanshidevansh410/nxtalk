import { useEffect, useRef } from "react";
import { THEMES } from "../constants/themes";
import { CheckIcon } from "../icons/Icons";

export default function ThemePanel({ currentTheme, onSelect, onClose }) {
  const ref = useRef(null);

  // Close on outside click
  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) onClose();
    };
    window.addEventListener("mousedown", handler);
    return () => window.removeEventListener("mousedown", handler);
  }, [onClose]);

  return (
    <div
      ref={ref}
      className={[
        "absolute top-[calc(100%+10px)] right-0 z-50",
        "bg-surface-panel border border-line rounded-2xl",
        "p-3.5 min-w-[210px] shadow-panel",
        "animate-fade-slide",
      ].join(" ")}
    >
      <p className="text-[9px] font-mono font-medium tracking-[0.14em] uppercase text-ink-muted mb-2.5 px-1">
        Appearance
      </p>

      {Object.entries(THEMES).map(([key, theme]) => (
        <button
          key={key}
          onClick={() => { onSelect(key); onClose(); }}
          className={[
            "w-full flex items-center gap-2.5 px-2.5 py-2 rounded-[9px] mb-0.5",
            "text-sm text-ink-primary text-left font-body transition-colors duration-150",
            "focus:outline-none focus-visible:ring-1 focus-visible:ring-line-focus",
            currentTheme === key
              ? "bg-surface-active font-semibold outline outline-1 outline-line-focus"
              : "hover:bg-surface-hover font-normal",
          ].join(" ")}
        >
          {/* Swatches */}
          <div className="flex gap-1 flex-shrink-0">
            {theme.swatches.map((c, i) => (
              <div
                key={i}
                className="w-3.5 h-3.5 rounded-full"
                style={{ background: c, border: "1px solid rgba(128,128,128,0.2)" }}
              />
            ))}
          </div>

          <span>{theme.name}</span>

          {currentTheme === key && (
            <span className="ml-auto text-brand">
              <CheckIcon />
            </span>
          )}
        </button>
      ))}
    </div>
  );
}