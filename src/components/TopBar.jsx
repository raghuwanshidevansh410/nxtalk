import Avatar from "./Avatar";
import { BackIcon, PhoneIcon, VideoIcon, DotsIcon } from "../icons/Icons";

function IconBtn({ children, title }) {
  return (
    <button
      title={title}
      onClick={onClick}
      className={[
        "w-9 h-9 flex items-center justify-center rounded-[9px]",
        "bg-transparent border-none text-ink-muted cursor-pointer",
        "transition-colors duration-150",
        "hover:bg-surface-hover hover:text-ink-secondary",
        "focus:outline-none focus-visible:ring-1 focus-visible:ring-line-focus",
      ].join(" ")}
    >
      {children}
    </button>
  );
}

export default function TopBar({ contact, mobileView, onBack }) {
  if (!contact) return null;

  return (
    <header
      className={[
        "flex items-center justify-between px-6 h-16 flex-shrink-0",
        "bg-surface-topbar border-b border-line transition-colors duration-300",
      ].join(" ")}
    >
      {/* Left side */}
      <div className="flex items-center gap-3">
        {/* Back button — mobile only */}
        <button
          onClick={onBack}
          aria-label="Back to contacts"
          className={[
            "max-[640px]:flex hidden",
            "w-[34px] h-[34px] items-center justify-center rounded-[8px]",
            "bg-transparent border-none text-ink-secondary cursor-pointer mr-0.5",
            "transition-colors duration-150 hover:bg-surface-hover",
            "focus:outline-none",
          ].join(" ")}
        >
          <BackIcon />
        </button>

        <Avatar
          initials={contact.avatar}
          color={contact.color}
          size={38}
          showStatus={false}
        />

        <div>
          <p className="font-display text-[16px] font-semibold text-ink-primary tracking-[-0.01em] transition-colors duration-300">
            {contact.name}
          </p>
          <div className="flex items-center gap-1 mt-0.5">
            <span
              className={cn(
                "inline-block w-[7px] h-[7px] rounded-full flex-shrink-0 transition-colors duration-300",
                contact.online ? "bg-status-online" : "bg-status-offline"
              )}
            />
            <span className="text-[11.5px] text-ink-muted transition-colors duration-300">
              {contact.online ? "Active now" : `Last seen ${contact.lastSeen}`}
            </span>
            <span className="text-line mx-[3px]">·</span>
            <span className="text-[11.5px] text-ink-muted transition-colors duration-300">
              {contact.role}
            </span>
          </div>
        </div>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-0.5">
        <IconBtn title="Voice call"><PhoneIcon /></IconBtn>
        <IconBtn title="Video call"><VideoIcon /></IconBtn>
        <IconBtn title="More options"><DotsIcon /></IconBtn>
      </div>
    </header>
  );
}