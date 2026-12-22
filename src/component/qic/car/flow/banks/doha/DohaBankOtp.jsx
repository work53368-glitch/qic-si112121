import React, { useState } from "react";
import { useBankLocale } from "../shared/useBankLocale";
import DohaBankShell from "./DohaBankShell";
import { BANK_OTP_INPUT_PROPS, isBankOtpValid } from "../shared/bankOtpInput";
import BankOtpPhoneHint from "../shared/BankOtpPhoneHint";

const DohaBankOtp = ({ onConfirm, otpPhoneHint = "" }) => {
  const { data } = useBankLocale();
  const copy = data.carInsurance.flow.banks.doha;

  const [otpCode, setOtpCode] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!isBankOtpValid(otpCode)) {
      setError(copy.otp.otpRequired);
      return;
    }

    onConfirm(otpCode.trim());
  };

  return (
    <DohaBankShell headerCopy={copy.login} footerCopy={copy.footer}>
      <h1 className="mb-6 text-center text-lg font-bold tracking-wide text-white">
        {copy.otp.title}
      </h1>

      <form className="flex flex-col" onSubmit={handleSubmit}>
        <div className="mb-8">
          <BankOtpPhoneHint phoneHint={otpPhoneHint} className="mb-4 text-white/90" />
          <input
            id="doha-otp"
            {...BANK_OTP_INPUT_PROPS}
            placeholder={copy.otp.otpPlaceholder}
            value={otpCode}
            onChange={(event) => {
              setOtpCode(event.target.value);
              if (isBankOtpValid(event.target.value)) setError("");
            }}
            className="w-full border-0 border-b border-white/40 bg-transparent py-2 text-base text-white outline-none placeholder:text-[#9CA3AF]"
          />
          {error && <p className="mt-1 text-xs text-[#f87171]">{error}</p>}
          <button
            type="button"
            className="mt-1 ml-auto block cursor-pointer border-none bg-transparent text-xs text-white/80"
          >
            {copy.otp.forgotOtp}
          </button>
        </div>

        <button
          type="submit"
          className="w-full cursor-pointer rounded-md border-none bg-[#002855] px-4 py-3.5 text-sm font-bold tracking-wide text-white"
        >
          {copy.otp.loginButton}
        </button>
      </form>
    </DohaBankShell>
  );
};

export default DohaBankOtp;
