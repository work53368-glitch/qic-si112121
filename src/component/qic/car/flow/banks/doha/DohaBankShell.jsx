import React, { useState } from "react";

const QatarFlag = () => (
  <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" className="rounded-full">
    <circle cx="12" cy="12" r="12" fill="#8A1538" />
    <path
      d="M4 5h3v14H4V5zm3 0h11c1.1 0 2 .9 2 2v10c0 1.1-.9 2-2 2H7V5z"
      fill="#fff"
    />
  </svg>
);

const DohaLogo = () => (
  <div className="flex items-center gap-2">
   <img src="/banks/doha-logo.png" className="w-30"/>
  </div>
);

const DohaBankShell = ({ headerCopy, footerCopy, children }) => {
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <section className="flex min-h-screen flex-col bg-[#1A1B1E] font-sans text-white">
      <div className="mx-auto flex w-full max-w-lg flex-1 flex-col">
        <div className="bg-[#0B2D5E]">
          <header className="flex items-center justify-between px-4 pb-2 pt-4">
            {!logoFailed ? (
              <img
                src="/banks/doha-logo.png"
                alt="Doha Bank"
                className="h-10 object-contain"
                onError={() => setLogoFailed(true)}
              />
            ) : (
              <DohaLogo />
            )}

            <div className="flex items-center gap-10">
              <button
                type="button"
                className="cursor-pointer rounded-full border border-white/80 px-3 py-1 text-sm bg-[#302f2f] text-white"
              >
                {headerCopy.headerLanguage}
              </button>
              <button
                type="button"
                className="flex cursor-pointer items-center gap-1 border-none bg-transparent p-0"
                aria-label={headerCopy.countryAriaLabel}
              >
                <img src="/banks/qatar-logo.png" className="w-8" />
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 12 12" fill="none">
                  <path d="M3 4.5L6 7.5L9 4.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
            </div>
          </header>

          <div className="relative flex justify-center overflow-hidden px-4 pb-0 pt-2">
            <img
              src="/banks/doha-hero.png"
              alt=""
              className="max-h-44 w-full object-contain object-bottom"
            />
          </div>
        </div>

        <div className="flex flex-1 flex-col bg-[#1A1B1E] px-5 pb-4 pt-6">
          {children}
        </div>

        <footer className="rounded-t-2xl bg-[#252628] px-5 pb-5 pt-3">
          <div className="mx-auto mb-3 flex justify-center">
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-[#9CA3AF]">
              <path d="M4 10l4-4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
          <div className="flex justify-between text-sm text-[#9CA3AF]">
            <button type="button" className="cursor-pointer border-none bg-transparent p-0 text-[#9CA3AF]">
              {footerCopy.quickLinks}
            </button>
            <button type="button" className="cursor-pointer border-none bg-transparent p-0 text-[#9CA3AF]">
              {footerCopy.helpSupport}
            </button>
          </div>
        </footer>
      </div>
    </section>
  );
};

export default DohaBankShell;
