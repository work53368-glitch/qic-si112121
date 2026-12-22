import React, { useState } from "react";
import { MdSupportAgent } from "react-icons/md";
import {
  HiOutlineLockClosed,
  HiOutlineDocumentText,
  HiOutlineTag,
  HiOutlineCalculator,
  HiOutlineMenu,
} from "react-icons/hi";

export const ARAB_PRIMARY = "#4D3AFF";

const QatarFlag = () => (
  <svg
    aria-hidden="true"
    width="24"
    height="16"
    viewBox="0 0 24 16"
    className="shrink-0 rounded-sm"
  >
    <rect width="24" height="16" fill="#8A1538" />
    <path
      d="M8 0 L8 16 L0 14.5 L0 12.5 L6 11.5 L0 10.5 L0 8.5 L6 7.5 L0 6.5 L0 4.5 L6 3.5 L0 2.5 L0 0.5 Z"
      fill="#FFFFFF"
    />
  </svg>
);

const ArabBankLogoFallback = () => (
  <div className="text-center text-[#2D3748]">
    <div className="text-sm">Arab Bank</div>
    <div className="text-lg font-bold tracking-wide">ARAB BANK</div>
  </div>
);

const BottomNav = ({ copy }) => {
  const items = [
    { icon: HiOutlineLockClosed, label: copy.navLogin },
    { icon: HiOutlineDocumentText, label: copy.navProducts },
    { icon: HiOutlineTag, label: copy.navOffers },
    { icon: HiOutlineCalculator, label: copy.navTools },
    { icon: HiOutlineMenu, label: copy.navMore },
  ];

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-20 px-2 pb-3 pt-3"
      style={{ backgroundColor: ARAB_PRIMARY }}
      aria-label={copy.navAriaLabel}
    >
      <div className="mx-auto flex max-w-lg items-end justify-between">
        {items.map(({ icon: Icon, label }, index) => (
          <button
            key={label}
            type="button"
            className="flex flex-1 cursor-pointer flex-col items-center gap-1 border-none bg-transparent p-1 text-white"
            aria-current={index === 0 ? "page" : undefined}
          >
            <Icon className="text-xl" />
            <span className="text-[10px]">{label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};

const ArabBankShell = ({ copy, children, showCountry = false }) => {
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <section className="flex min-h-screen flex-col bg-white font-sans text-[#2D3748]">
      <div className="mx-auto flex w-full max-w-lg flex-1 flex-col px-5 pb-28 pt-4">
        <header className="mb-6 flex justify-end">
          <div className="flex items-center gap-2 rounded-full bg-white px-2 py-1 shadow-md">
            <button
              type="button"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#CBD5E0] bg-white text-xl"
              style={{ color: ARAB_PRIMARY }}
              aria-label={copy.supportAriaLabel}
            >
              <MdSupportAgent />
            </button>
            <button
              type="button"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#CBD5E0] bg-white text-base font-bold"
              style={{ color: ARAB_PRIMARY }}
              aria-label={copy.languageAriaLabel}
            >
              En
            </button>
          </div>
        </header>

        <div className="mb-6 flex justify-center">
          {!logoFailed ? (
            <img
              src="/banks/arablogo.jpeg"
              alt="Arab Bank"
              className="h-16 my-20 object-contain"
              onError={() => setLogoFailed(true)}
            />
          ) : (
            <ArabBankLogoFallback />
          )}
        </div>

        {showCountry && (
          <div className="mb-6 flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <img src="/banks/qatar-logo.png" className="w-6" />
              <span>{copy.country}</span>
            </div>
            <button
              type="button"
              className="cursor-pointer border-none bg-transparent text-xs text-[#718096]"
            >
              {copy.changeCountry}
            </button>
          </div>
        )}

        {children}
      </div>

      <BottomNav copy={copy} />
    </section>
  );
};

export { QatarFlag };
export default ArabBankShell;
