import React from "react";
import { IoChevronBack } from "react-icons/io5";

export const ALRAYAN_PRIMARY = "#007399";
export const ALRAYAN_TEXT = "#0B2340";

const AlRayanBankShell = ({ copy, children }) => (
  <section className="flex min-h-screen flex-col bg-white font-sans">
    <div className="mx-auto flex w-full max-w-lg flex-1 flex-col px-6 pb-8 pt-4">
      <button
        type="button"
        className="mb-8 w-fit cursor-pointer border-none bg-transparent p-1 text-2xl"
        style={{ color: ALRAYAN_PRIMARY }}
        aria-label={copy.backAriaLabel}
      >
        <IoChevronBack />
      </button>

      {children}
    </div>
  </section>
);

export default AlRayanBankShell;
