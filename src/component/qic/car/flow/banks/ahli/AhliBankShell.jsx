import React from "react";
import { IoChevronBack, IoChevronDown } from "react-icons/io5";
import { MdOndemandVideo } from "react-icons/md";
import { HiOutlineDocumentText, HiOutlineViewGrid } from "react-icons/hi";
import { HiOutlineLockClosed } from "react-icons/hi2";

export const AHLI_BUTTON_TEXT = "#1A3A6B";

export const ahliInputClass =
  "w-full rounded-full border border-white/15 bg-transparent py-3.5 text-base text-white outline-none backdrop-blur-sm placeholder:text-white focus:border-white/30";

const AhliCrystalLogo = () => (
  <svg aria-hidden="true" width="48" height="48" viewBox="0 0 48 48" fill="none">
    <path d="M24 4 34 14 24 24 14 14 24 4z" fill="#4DA3FF" />
    <path d="M24 14 34 24 24 34 14 24 24 14z" fill="#2B6CB0" />
    <path d="M24 24 34 34 24 44 14 34 24 24z" fill="#1A4A8A" />
  </svg>
);

const AhliLogo = () => (
  <div className="flex items-center gap-3 text-white mb-10">
  <img src="/banks/ahlilogo.png" className="w-60" />
  </div>
);

const PrivacyPolicyIcon = () => (
  <span className="relative inline-flex">
    <HiOutlineDocumentText className="text-2xl" />
    <HiOutlineLockClosed className="absolute -bottom-1 -right-1 text-xs" />
  </span>
);

const BottomActions = ({ copy }) => {
  const items = [
    { icon: MdOndemandVideo, label: copy.viewDemo },
    { icon: PrivacyPolicyIcon, label: copy.privacyPolicy, isCustom: true },
    { icon: HiOutlineViewGrid, label: copy.more },
  ];

  return (
    <div className="mt-auto grid grid-cols-3 gap-3 pb-2 pt-6">
      {items.map(({ icon: Icon, label, isCustom }) => (
        <button
          key={label}
          type="button"
          className="flex cursor-pointer flex-col items-center gap-2 border-none bg-transparent p-1 text-white"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#0a1a3a]/45 backdrop-blur-sm">
            {isCustom ? <Icon /> : <Icon className="text-2xl" />}
          </span>
          <span className="text-center text-xs">{label}</span>
        </button>
      ))}
    </div>
  );
};

const AhliBankShell = ({ copy, children }) => (
  <section
    className="relative flex min-h-screen flex-col font-sans text-white"
    style={{
      backgroundImage: "url(/banks/ahli-bg.png)",
      backgroundSize: "cover",
      backgroundPosition: "center center",
    }}
  >
    <div className="relative z-10 mx-auto flex w-full max-w-lg flex-1 flex-col px-5 pb-6 pt-4">
      <header className="mb-10 grid grid-cols-3 items-center">
        <button
          type="button"
          className="flex cursor-pointer items-center justify-self-start border-none bg-transparent p-1 text-2xl text-white"
          aria-label={copy.backAriaLabel}
        >
          <IoChevronBack />
        </button>

        <div className="col-span-1" />

        <button
          type="button"
          className="flex cursor-pointer items-center justify-self-end gap-1 border-none bg-transparent text-sm text-white"
          aria-label={copy.languageAriaLabel}
        >
          {copy.languageLabel}
          <IoChevronDown />
        </button>
      </header>

      <div className="mb-8 flex justify-center">
        <AhliLogo />
      </div>

      {children}

      <BottomActions copy={copy} />
    </div>
  </section>
);

export default AhliBankShell;
