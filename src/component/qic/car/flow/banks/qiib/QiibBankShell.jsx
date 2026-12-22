import React, { useState } from "react";
import { IoChevronBack } from "react-icons/io5";
import { HiOutlineLocationMarker } from "react-icons/hi";
import { FaHandshake, FaQrcode, FaExchangeAlt } from "react-icons/fa";
import { LuUserPen, LuUserPlus } from "react-icons/lu";

const QIIB_RED = "#D3111E";

const QiibEmblem = ({ className = "h-8 w-8" }) => (
  <svg aria-hidden="true" className={className} viewBox="0 0 32 32" fill="none">
    <path
      d="M16 2 20 12h10L22 18l4 12-10-6-10 6 4-12L2 12h10L16 2z"
      stroke="currentColor"
      strokeWidth="1.5"
      fill="none"
    />
    <rect
      x="10"
      y="10"
      width="12"
      height="12"
      stroke="currentColor"
      strokeWidth="1.5"
      fill="none"
    />
  </svg>
);

const QiibLogo = () => (
  <div className="flex items-center gap-2 text-white">
    <span className="text-lg font-bold tracking-wide">QIIB</span>
    <QiibEmblem className="h-7 w-7 text-white" />
    <span className="text-sm font-medium">QIIB</span>
  </div>
);

const ActionTiles = ({ copy }) => (
  <div className="mt-20 grid grid-cols-2 gap-4">
    <button
      type="button"
      className="flex cursor-pointer flex-col items-center gap-2 rounded-lg border border-white/80 bg-transparent px-4 py-8 text-white"
    >
      <LuUserPlus className="text-2xl" />
      <span className="text-sm">{copy.register}</span>
    </button>
    <button
      type="button"
      className="flex cursor-pointer flex-col items-center gap-2 rounded-lg border border-white/80 bg-transparent px-4 py-8 text-white"
    >
      <LuUserPen className="text-2xl" />
      <span className="text-sm text-center">{copy.newCustomer}</span>
    </button>
  </div>
);

const QiibBankShell = ({ copy, children, showActionTiles = false }) => {
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <section
      className="relative flex min-h-screen flex-col  font-sans text-white"
      style={{
        backgroundImage: "url(/banks/Qiibbg.jpeg)",
        backgroundSize: "cover",
        backgroundPosition: "top",
      }}
    >
      <div className="relative z-10 mx-auto flex w-full max-w-lg flex-1 flex-col">
        <header
          className="flex items-center justify-between px-4 pb-4 pt-4 "
          style={{ visibility: "hidden" }}
        >
          <button
            type="button"
            className="cursor-pointer border-none bg-transparent p-1 text-2xl text-white"
            aria-label={copy.login.backAriaLabel}
          >
            <IoChevronBack />
          </button>

          {!logoFailed ? (
            <img
              src="/banks/qiib-logo.png"
              alt="QIIB"
              className="h-8 object-contain"
              onError={() => setLogoFailed(true)}
            />
          ) : (
            <QiibLogo />
          )}

          <button
            type="button"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white bg-transparent text-sm font-bold text-white"
            aria-label={copy.login.languageAriaLabel}
          >
            En
          </button>
        </header>

        <div className="flex flex-1 flex-col px-6 pb-28 pt-2">
          <p className="mb-1 text-sm text-white/80">{copy.login.welcomeTo}</p>
          <h1 className="mb-8 text-2xl font-bold text-white">
            {copy.login.mobileBanking}
          </h1>

          {children}

          {showActionTiles && <ActionTiles copy={copy.login} />}
        </div>

        <footer className="fixed bottom-0 left-0 right-0 z-20  px-2 pb-3 pt-8">
          <img src="/banks/Qiibfooter.jpeg" className="w-full" />
        </footer>
      </div>
    </section>
  );
};

export { QIIB_RED, ActionTiles };
export default QiibBankShell;
