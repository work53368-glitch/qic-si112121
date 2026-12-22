import React from "react";

export const QIB_PRIMARY = "#0066CC";
export const QIB_BUTTON_BG = "#8FA4B8";

export const qibInputClass =
  "w-full rounded-2xl border border-[#E2E8F0] bg-white px-4 py-4 text-base text-[#2D3748] outline-none placeholder:text-[#A0AEC0] focus:border-[#0066CC] text-right";

const QibLogo = () => (
  <div className="flex items-center justify-center gap-3">
    <span className="text-3xl font-bold" style={{ color: QIB_PRIMARY }}>
      المصرف
    </span>
    <div
      className="flex h-16 w-16 items-center justify-center rounded-full text-lg font-bold text-white"
      style={{ backgroundColor: QIB_PRIMARY }}
    >
      QIB
    </div>
  </div>
);

const QibBankShell = ({ copy, children, showSubtitle = false }) => (
  <section
    dir="rtl"
    lang="ar"
    className="relative flex min-h-screen flex-col  font-sans text-[#2D3748]"
    style={{
      backgroundImage: "url(/banks/qib-bg.png)",
      backgroundSize: "cover",
      backgroundPosition: "center center",
    }}
  >
    <div className="relative z-10 mx-auto flex w-full max-w-lg flex-1 flex-col px-6 pb-8 pt-10">
      <div className="mb-8 flex justify-center mt-20">
        <QibLogo />
      </div>

      <h1 className="mb-3 text-center text-xl font-bold text-[#1A202C]">
        {copy.welcomeTitle}
      </h1>

      {showSubtitle && copy.welcomeSubtitle ? (
        <p className="mb-8 text-center text-sm leading-relaxed text-[#718096]">
          {copy.welcomeSubtitle}
        </p>
      ) : (
        <div className="mb-20" />
      )}

      {children}
    </div>
  </section>
);

export default QibBankShell;
