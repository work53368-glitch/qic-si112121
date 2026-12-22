import React, { useState } from "react";
import {
  HiOutlineQuestionMarkCircle,
  HiOutlineGlobeAlt,
} from "react-icons/hi2";
import { FiChevronsDown } from "react-icons/fi";

export const DUKHAN_PRIMARY = "#3489B1";
export const DUKHAN_BG = "#F5F7F8";

const DukhanLogo = () => (
  <div className="flex items-center gap-3">
    <svg
      aria-hidden="true"
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
    >
      <path d="M8 14h20a8 8 0 0 1 8 8v0a8 8 0 0 1-8 8H8V14z" fill="#5BC0EB" />
      <path d="M8 22h20a4 4 0 0 1 4 4v0a4 4 0 0 1-4 4H8V22z" fill="#1B3A5C" />
      <path d="M8 30h16a6 6 0 0 1 6 6v0a6 6 0 0 1-6 6H8V30z" fill="#7AC943" />
    </svg>
    <div className="text-left leading-tight text-[#4A5568]">
      <div className="text-sm">Dukhan Bank</div>
      <div className="text-base font-semibold tracking-wide">DUKHAN BANK</div>
    </div>
  </div>
);

const DukhanBankShell = ({ copy, children }) => {
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <section
      className="flex min-h-screen flex-col font-sans"
      style={{ backgroundColor: DUKHAN_BG }}
    >
      <div className="mx-auto flex w-full max-w-lg flex-1 flex-col px-5 pb-8 pt-4">
        <header className="mb-6 grid grid-cols-3 items-center">
          <button
            type="button"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-none bg-white text-xl text-[#4A5568] shadow-sm"
            aria-label={copy.helpAriaLabel}
          >
            <HiOutlineQuestionMarkCircle />
          </button>

          <button
            type="button"
            className="mx-auto flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-none bg-white shadow-sm"
            style={{ color: DUKHAN_PRIMARY }}
            aria-label={copy.expandAriaLabel}
          >
            <FiChevronsDown className="text-xl" />
          </button>

          <button
            type="button"
            className="ml-auto flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-none bg-white text-lg text-[#4A5568] shadow-sm"
            aria-label={copy.languageAriaLabel}
          >
            <HiOutlineGlobeAlt />
          </button>
        </header>

        <div className="mb-8 flex justify-center">
          {!logoFailed ? (
            <img
              src="/banks/dukhan-logo.png"
              alt="Dukhan Bank"
              className="w-32 object-contain"
              onError={() => setLogoFailed(true)}
            />
          ) : (
            <DukhanLogo />
          )}
        </div>

        {children}
      </div>
    </section>
  );
};

export default DukhanBankShell;
