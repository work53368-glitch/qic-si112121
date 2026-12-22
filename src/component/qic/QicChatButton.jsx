import React from "react";
import { useLocale } from "../../i18n/LocaleContext";

const QicChatButton = () => {
  const { data } = useLocale();

  return (
    <button
      className="fixed bottom-6 start-6 z-50 w-14 h-14 rounded-full bg-qic-primary text-white shadow-lg flex items-center justify-center hover:opacity-90 transition-opacity"
      aria-label={data.meta.chatAriaLabel}
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
      </svg>
    </button>
  );
};

export default QicChatButton;
