import { MessageIcon } from "../icons/Icons";

export default function EmptyState() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center gap-2.5">
      <div className="w-14 h-14 rounded-[18px] bg-surface-bubble-them border border-line flex items-center justify-center text-ink-muted mb-2 transition-colors duration-300">
        <MessageIcon />
      </div>
      <p className="font-display text-[16px] font-semibold text-ink-secondary transition-colors duration-300">
        No conversation selected
      </p>
      <p className="text-[13px] text-ink-muted font-body transition-colors duration-300">
        Choose a contact to begin
      </p>
    </div>
  );
}