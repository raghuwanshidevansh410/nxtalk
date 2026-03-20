import { useState, useRef, useEffect, useCallback } from "react";
import { CONTACTS, AUTO_REPLIES } from "../data/contacts";

export function useChat() {
  const [contacts, setContacts]     = useState(CONTACTS);
  const [activeId, setActiveId]     = useState(CONTACTS[0].id);
  const [input, setInput]           = useState("");
  const [mobileView, setMobileView] = useState("list"); // "list" | "chat"
  const [typing, setTyping]         = useState(false);

  const messagesEndRef = useRef(null);
  const textareaRef    = useRef(null);

  const activeContact = contacts.find((c) => c.id === activeId) ?? null;

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeContact?.messages?.length, activeId, typing]);

  const selectContact = useCallback((id) => {
    setActiveId(id);
    setMobileView("chat");
  }, []);

  const sendMessage = useCallback(() => {
    const text = input.trim();
    if (!text) return;

    setInput("");
    if (textareaRef.current) textareaRef.current.style.height = "22px";

    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    setContacts((prev) =>
      prev.map((c) =>
        c.id === activeId
          ? { ...c, messages: [...c.messages, { id: Date.now(), from: "me", text, time: now }] }
          : c
      )
    );

    textareaRef.current?.focus();

    // Simulate incoming reply with typing indicator
    const delay = 1800 + Math.random() * 900;
    setTimeout(() => setTyping(true), 600);
    setTimeout(() => {
      setTyping(false);
      const replyText = AUTO_REPLIES[Math.floor(Math.random() * AUTO_REPLIES.length)];
      const replyTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      setContacts((prev) =>
        prev.map((c) =>
          c.id === activeId
            ? { ...c, messages: [...c.messages, { id: Date.now() + 1, from: "them", text: replyText, time: replyTime }] }
            : c
        )
      );
    }, delay);
  }, [input, activeId]);

  return {
    contacts,
    activeContact,
    activeId,
    input,
    setInput,
    mobileView,
    setMobileView,
    typing,
    messagesEndRef,
    textareaRef,
    selectContact,
    sendMessage,
  };
}