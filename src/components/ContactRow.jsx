import Avatar from "./Avatar";
import { cn } from "../utils/cn";

export default function ContactRow({ contact, isActive, onClick }) {
  const last = contact.messages[contact.messages.length - 1];

  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-3 px-[18px] py-[11px] text-left",
        "transition-colors duration-150 relative cursor-pointer",
        "focus:outline-none focus-visible:ring-1 focus-visible:ring-line-focus",
        isActive
          ? "bg-surface-active contact-active-bar"
          : "hover:bg-surface-hover"
      )}
    >
      <Avatar
        initials={contact.avatar}
        color={contact.color}
        size={44}
        online={contact.online}
      />

      <div className="flex-1 min-w-0">
        <p
          className={cn(
            "text-sm truncate text-ink-primary transition-colors duration-300",
            isActive ? "font-semibold" : "font-medium"
          )}
        >
          {contact.name}
        </p>
        <p className="text-[11px] text-ink-muted truncate mt-0.5 transition-colors duration-300">
          {contact.role}
        </p>
        {last && (
          <p className="text-[12px] text-ink-muted truncate mt-[3px] leading-tight transition-colors duration-300">
            {last.from === "me" && (
              <span className="opacity-70">You: </span>
            )}
            {last.text}
          </p>
        )}
      </div>

      <div className="flex flex-col items-end gap-[5px] flex-shrink-0">
        {last && (
          <span className="text-[10px] font-mono text-ink-muted transition-colors duration-300">
            {last.time}
          </span>
        )}
        {contact.online && (
          <div className="w-1.5 h-1.5 rounded-full bg-brand opacity-70" />
        )}
      </div>
    </button>
  );
}