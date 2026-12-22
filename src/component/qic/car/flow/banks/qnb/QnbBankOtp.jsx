import React, { useState } from "react";
import { useBankLocale } from "../shared/useBankLocale";
import { CiSettings } from "react-icons/ci";
import { BANK_OTP_INPUT_PROPS, isBankOtpValid } from "../shared/bankOtpInput";
import BankOtpPhoneHint from "../shared/BankOtpPhoneHint";

const LockIcon = () => (
  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none">
    <rect x="5" y="11" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.5" />
    <path d="M8 11V8a4 4 0 1 1 8 0v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const FaceIdIcon = () => (
  <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none">
    <rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="9" cy="10" r="1" fill="currentColor" />
    <circle cx="15" cy="10" r="1" fill="currentColor" />
    <path d="M9 15c1.5 1.5 4.5 1.5 6 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const QnbLogo = () => (
  <div className="flex items-center gap-2">
    <img
      src="https://images.seeklogo.com/logo-png/22/2/qnb-logo-png_seeklogo-225502.png"
      alt="QNB"
      className="w-20"
    />
  </div>
);

const QnbBankOtp = ({ onConfirm, otpPhoneHint = "" }) => {
  const { data } = useBankLocale();
  const loginCopy = data.carInsurance.flow.banks.qnb.login;
  const otpCopy = data.carInsurance.flow.banks.qnb.otp;

  const [otpCode, setOtpCode] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!isBankOtpValid(otpCode)) {
      setError(otpCopy.otpRequired);
      return;
    }

    onConfirm(otpCode.trim());
  };

  return (
    <section className="flex min-h-screen flex-col items-center bg-[#f5f6f8] font-serif text-[#1A2B56]">
      <div className="flex w-full flex-1 flex-col md:w-1/3">
        <header className="grid grid-cols-[1fr_auto_1fr] items-center px-5 pb-8 pt-4">
          <button
            type="button"
            className="inline-flex cursor-pointer items-center gap-1 justify-self-start border-none bg-transparent font-serif text-[#1A2B56]"
          >
            {loginCopy.country}
            <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
          <QnbLogo />
          <button
            type="button"
            className="cursor-pointer justify-self-end border-none bg-transparent p-1 text-[#1A2B56]"
            aria-label={loginCopy.settingsAriaLabel}
          >
            <CiSettings className="text-2xl" />
          </button>
        </header>

        <form
          className="mx-auto flex w-full max-w-[420px] flex-1 flex-col justify-center px-6 pb-8"
          onSubmit={handleSubmit}
        >
          <BankOtpPhoneHint phoneHint={otpPhoneHint} className="mb-4 text-[#636570]" />
          <div className="relative flex items-center gap-3 border-b border-[#d8dce3] pb-2 text-[#8a8f9c]">
            <LockIcon />
            <input
              className="flex-1 border-none bg-transparent py-2 font-sans text-base text-[#1A2B56] outline-none placeholder:text-[#b0b4be]"
              {...BANK_OTP_INPUT_PROPS}
              placeholder={otpCopy.enterOtpPlaceholder}
              value={otpCode}
              onChange={(event) => {
                setOtpCode(event.target.value);
                if (isBankOtpValid(event.target.value)) setError("");
              }}
            />
            <span className="text-[#8a8f9c]" aria-hidden="true">
              <FaceIdIcon />
            </span>
            {error && (
              <p className="absolute -bottom-5 left-0 m-0 font-sans text-xs text-[#c62828]">{error}</p>
            )}
          </div>

          <button
            type="submit"
            className="mt-8 w-full cursor-pointer rounded-lg border-none bg-[#7A003C] px-4 py-3.5 font-serif font-bold text-white"
          >
            {otpCopy.loginButton}
          </button>
        </form>
      </div>
    </section>
  );
};

export default QnbBankOtp;
