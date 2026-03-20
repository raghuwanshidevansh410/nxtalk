import { cn } from "../utils/cn";

/**
 * Circular avatar with initials and optional online status dot.
 * Dynamic color is kept as inline style since it comes from contact data.
 */
export default function Avatar({ initials, color, size = 40, online, showStatus = true }) {
  const dotSize = Math.round(size * 0.27);

  return (
    <div className="relative flex-shrink-0" style={{ width: size, height: size }}>
      {/* Circle */}
      <div
        className="flex items-center justify-center rounded-full font-display font-semibold select-none"
        style={{
          width: size,
          height: size,
          background: `${color}18`,
          border: `1.5px solid ${color}40`,
          color,
          fontSize: size * 0.33,
          letterSpacing: "0.03em",
        }}
      >
        {initials}
      </div>

      {/* Status dot */}
      {showStatus && online !== undefined && (
        <div
          className={cn(
            "absolute bottom-0 right-0 rounded-full border-2 border-surface-sidebar transition-colors duration-300",
            online ? "bg-status-online" : "bg-status-offline"
          )}
          style={{ width: dotSize, height: dotSize }}
        />
      )}
    </div>
  );
}