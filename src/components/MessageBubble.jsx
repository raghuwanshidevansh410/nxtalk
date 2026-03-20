import { cn } from "../utils/cn";

export default function MessageBubble({ message }) {
  const isMe = message.from === "me";

  return (
    <div className={cn("flex items-end gap-2 animate-msg-in", isMe && "flex-row-reverse")}>
      {/* Bubble */}
      <div
        className={cn(
          "max-w-[min(400px,68%)] px-4 py-[10px]",
          "text-sm leading-relaxed break-words",
          "transition-colors duration-300",
          isMe
            ? "bg-surface-bubble-me text-ink-bubble-me rounded-2xl rounded-br-[4px]"
            : "bg-surface-bubble-them text-ink-bubble-them border border-line rounded-2xl rounded-bl-[4px]"
        )}
      >
        {message.text}
      </div>

      {/* Timestamp */}
      <span className="text-[9.5px] font-mono text-ink-muted mb-0.5 flex-shrink-0 transition-colors duration-300">
        {message.time}
      </span>
    </div>
  );
}