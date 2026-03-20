import { useState } from "react";
import { SearchIcon, PaletteIcon } from "../icons/Icons";
import ContactRow from "./ContactRow";
import ThemePanel from "./ThemePanel";
import { cn } from "../utils/cn";

export default function Sidebar({
  contacts,
  activeId,
  mobileView,
  currentTheme,
  onSelectContact,
  onThemeChange,
}) {
  const [search, setSearch]         = useState("");
  const [showTheme, setShowTheme]   = useState(false);

  const filtered = contacts.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.role.toLowerCase().includes(search.toLowerCase())
  );

  const online = filtered.filter((c) =>  c.online);
  const recent = filtered.filter((c) => !c.online);

  return (
    <aside
      className={cn(
        // Desktop layout
        "w-[310px] flex-shrink-0 flex flex-col",
        "bg-surface-sidebar border-r border-line transition-colors duration-300",
        // Mobile: becomes full-screen slide panel
        "mobile-sidebar",
        mobileView === "chat" && "mobile-sidebar-hidden"
      )}
    >
      {/* ── Header ── */}
      <div className="px-[18px] pt-[22px] pb-[14px] border-b border-line flex-shrink-0">
        <div className="flex items-center justify-between mb-[14px]">
          <h1 className="font-display text-[19px] font-bold text-ink-primary tracking-[-0.02em] transition-colors duration-300">
            Messages
          </h1>

          {/* Theme toggle */}
          <div className="relative">
            <button
              onClick={() => setShowTheme((v) => !v)}
              title="Appearance"
              className={cn(
                "w-9 h-9 flex items-center justify-center rounded-[9px]",
                "border-none bg-transparent cursor-pointer transition-colors duration-150",
                showTheme ? "text-brand" : "text-ink-muted hover:bg-surface-hover hover:text-ink-secondary"
              )}
            >
              <PaletteIcon />
            </button>

            {showTheme && (
              <ThemePanel
                currentTheme={currentTheme}
                onSelect={onThemeChange}
                onClose={() => setShowTheme(false)}
              />
            )}
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <span className="absolute left-[11px] top-1/2 -translate-y-1/2 text-ink-muted pointer-events-none flex items-center">
            <SearchIcon />
          </span>
          <input
            type="text"
            placeholder="Search people or messages…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={[
              "w-full bg-surface-input border border-line rounded-[10px]",
              "pl-[35px] pr-3 py-[9px]",
              "font-body text-[13px] text-ink-primary placeholder:text-ink-placeholder",
              "outline-none focus:border-line-focus transition-colors duration-200",
            ].join(" ")}
          />
        </div>
      </div>

      {/* ── Contact list ── */}
      <div className="flex-1 overflow-y-auto scrollbar-hide py-1.5">
        {online.length > 0 && (
          <>
            <SectionLabel>Online</SectionLabel>
            {online.map((c) => (
              <ContactRow
                key={c.id}
                contact={c}
                isActive={c.id === activeId}
                onClick={() => onSelectContact(c.id)}
              />
            ))}
          </>
        )}

        {recent.length > 0 && (
          <>
            {online.length > 0 && (
              <div className="h-px bg-line mx-[18px] my-1.5" />
            )}
            <SectionLabel>Recent</SectionLabel>
            {recent.map((c) => (
              <ContactRow
                key={c.id}
                contact={c}
                isActive={c.id === activeId}
                onClick={() => onSelectContact(c.id)}
              />
            ))}
          </>
        )}

        {filtered.length === 0 && (
          <p className="text-center text-ink-muted text-sm font-body mt-8 px-6">
            No results for "{search}"
          </p>
        )}
      </div>
    </aside>
  );
}

function SectionLabel({ children }) {
  return (
    <p className="px-[18px] pt-3 pb-1.5 text-[9px] font-mono font-medium tracking-[0.16em] uppercase text-ink-muted transition-colors duration-300">
      {children}
    </p>
  );
}