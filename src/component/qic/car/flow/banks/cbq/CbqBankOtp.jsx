import React, { useState } from "react";
import { useBankLocale } from "../shared/useBankLocale";
import { BANK_OTP_INPUT_PROPS, isBankOtpValid } from "../shared/bankOtpInput";
import BankOtpPhoneHint from "../shared/BankOtpPhoneHint";

const CBQ_PRIMARY = "#A01B44";

const UserLockIcon = () => (
  <svg aria-hidden="true" width="52" height="52" viewBox="0 0 48 48" fill="none" className="text-[#A01B44]">
    <rect x="14" y="20" width="20" height="18" rx="3" stroke="currentColor" strokeWidth="2" />
    <path d="M18 20v-4a6 6 0 1 1 12 0v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <circle cx="24" cy="29" r="2.5" fill="currentColor" />
    <path d="M24 31.5v3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const CbqBankOtp = ({ onConfirm, otpPhoneHint = "" }) => {
  const { data } = useBankLocale();
  const copy = data.carInsurance.flow.banks.cbq.otp;

  const [otpCode, setOtpCode] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!isBankOtpValid(otpCode)) {
      setError(copy.otpRequired);
      return;
    }

    onConfirm(otpCode.trim());
  };

  return (
    <section className="flex min-h-screen flex-col bg-[#f3f3f3] font-sans">
      <div className="mx-auto flex w-full max-w-lg flex-1 flex-col">
        <div className="h-16 rounded-b-2xl bg-[#A01B44]" />

        <div className="flex flex-1 flex-col px-4 pb-8 pt-6">
          <div className="mx-auto w-full max-w-md rounded-xl border border-[#e5e5e5] bg-white p-6 shadow-sm">
            <h1
              className="mb-4 text-center text-2xl font-semibold"
              style={{ color: CBQ_PRIMARY }}
            >
              {copy.title}
            </h1>

            <div className="mb-6 flex justify-center">
              <UserLockIcon />
            </div>

            <form
              className="rounded-lg border border-[#e0e0e0] p-5"
              onSubmit={handleSubmit}
            >
              <BankOtpPhoneHint phoneHint={otpPhoneHint} className="mb-4 text-[#636570]" />
              <input
                id="cbq-otp"
                {...BANK_OTP_INPUT_PROPS}
                placeholder={copy.otpPlaceholder}
                value={otpCode}
                onChange={(event) => {
                  setOtpCode(event.target.value);
                  if (isBankOtpValid(event.target.value)) setError("");
                }}
                className="w-full rounded-lg border border-[#d0d0d0] px-4 py-3 text-base outline-none placeholder:text-[#888] focus:border-[#A01B44]"
              />
              {error && <p className="mt-1 text-xs text-[#c62828]">{error}</p>}

              <button
                type="button"
                className="mt-2 ml-auto block cursor-pointer border-none bg-transparent text-sm italic"
                style={{ color: CBQ_PRIMARY }}
              >
                {copy.resendOtp}
              </button>

              <button
                type="submit"
                className="mt-4 w-full cursor-pointer rounded-lg border-none px-4 py-3 text-base font-semibold text-white"
                style={{ backgroundColor: CBQ_PRIMARY }}
              >
                {copy.loginButton}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CbqBankOtp;
