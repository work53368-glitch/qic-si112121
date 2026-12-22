import React, { useState } from "react";

export const QDB_BUTTON_BG = "#81CFEF";
export const QDB_BUTTON_TEXT = "#003366";

const QdbLogo = () => (
  <div className="flex flex-col items-center text-white">
    <img src="/banks/QDPlogo.jpeg" className="w-32" />
    <div className="font-serif text-4xl font-bold tracking-wide">QDB</div>
    <div className="text-sm font-light tracking-[0.35em]">DIGITAL</div>
  </div>
);

const FurjanPromoCard = ({ copy }) => (
  <div className="mt-auto flex items-center gap-3 overflow-hidden rounded-2xl bg-white/95 p-3 shadow-lg">
    <img src="/banks/qdbfooter.png" className="w-full" />
  </div>
);

const QdbBankShell = ({ copy, children }) => {
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <section
      className="relative flex min-h-screen flex-col bg-[#001428] font-sans text-white"
      style={{
        backgroundImage: "url(/banks/qdb-bg.png)",
        backgroundSize: "cover",
        backgroundPosition: "center center",
      }}
    >
      <div className="relative z-10 mx-auto flex w-full max-w-lg flex-1 flex-col px-6 pb-6 pt-10">
        <div className="mb-10 flex justify-center">
          {!logoFailed ? (
            <img
              src="/banks/QDPlogo.jpeg"
              alt="QDB Digital"
              className="h-28 object-contain"
              onError={() => setLogoFailed(true)}
            />
          ) : (
            <QdbLogo />
          )}
        </div>

        <div className="flex flex-1 flex-col">{children}</div>

        <FurjanPromoCard copy={copy} />
      </div>
    </section>
  );
};

export default QdbBankShell;
