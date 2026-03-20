import Avatar from "./Avatar";
import MessageBubble from "./MessageBubble";
import TypingIndicator from "./TypingIndicator";

export default function MessageList({ contact, typing, messagesEndRef }) {
  const messages = contact?.messages ?? [];

  return (
    <div className="flex-1 overflow-y-auto scrollbar-hide px-6 pt-6 pb-4 flex flex-col gap-0.5">
      {/* Date separator */}
      <div className="flex items-center gap-2.5 my-3.5">
        <div className="flex-1 h-px bg-line" />
        <span className="text-[9.5px] font-mono tracking-[0.12em] uppercase text-ink-muted whitespace-nowrap">
          Today
        </span>
        <div className="flex-1 h-px bg-line" />
      </div>

      {messages.map((msg, idx) => {
        const isMe     = msg.from === "me";
        const prevSame = idx > 0 && messages[idx - 1].from === msg.from;

        return (
          <div
            key={msg.id}
            className={`flex items-end gap-2 ${isMe ? "flex-row-reverse" : ""}`}
            style={{ marginTop: prevSame ? 2 : 10 }}
          >
            {/* Avatar — left side only for "them", show on first in group */}
            {!isMe && (
              prevSame
                ? <div className="w-7 flex-shrink-0" />
                : <Avatar initials={contact.avatar} color={contact.color} size={28} showStatus={false} />
            )}

            <MessageBubble message={msg} />
          </div>
        );
      })}

      {/* Typing indicator */}
      {typing && contact && (
        <div className="flex items-end gap-2 mt-2.5">
          <Avatar initials={contact.avatar} color={contact.color} size={28} showStatus={false} />
          <TypingIndicator />
        </div>
      )}

      {/* Scroll anchor */}
      <div ref={messagesEndRef} />
    </div>
  );
}