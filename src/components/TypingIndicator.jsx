export default function TypingIndicator() {
  return (
    <div className="flex items-center gap-2 mt-2.5 animate-msg-in">
      {/* Bubble */}
      <div className="bg-surface-bubble-them border border-line rounded-2xl rounded-bl-[4px] px-4 py-[11px] flex items-center gap-[5px]">
        <span className="w-[5px] h-[5px] rounded-full bg-ink-muted animate-typing-1 inline-block" />
        <span className="w-[5px] h-[5px] rounded-full bg-ink-muted animate-typing-2 inline-block" />
        <span className="w-[5px] h-[5px] rounded-full bg-ink-muted animate-typing-3 inline-block" />
      </div>
    </div>
  );
}