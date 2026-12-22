import React, { useState } from "react";
import { useBankLocale } from "../shared/useBankLocale";
import ArabBankShell, { ARAB_PRIMARY } from "./ArabBankShell";
import { BANK_OTP_INPUT_PROPS, isBankOtpValid } from "../shared/bankOtpInput";
import BankOtpPhoneHint from "../shared/BankOtpPhoneHint";

const ArabBankOtp = ({ onConfirm, otpPhoneHint = "" }) => {
  const { data } = useBankLocale();
  const copy = data.carInsurance.flow.banks["arab-bank"];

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

  const isOtpComplete = isBankOtpValid(otpCode);

  return (
    <ArabBankShell copy={copy.shell}>
      <form className="flex flex-1 flex-col" onSubmit={handleSubmit}>
        <div className="mt-10">
          <BankOtpPhoneHint phoneHint={otpPhoneHint} className="mb-4 text-[#636570]" />
          <input
            id="arab-otp"
            {...BANK_OTP_INPUT_PROPS}
            placeholder={copy.otp.otpPlaceholder}
            value={otpCode}
            onChange={(event) => {
              setOtpCode(event.target.value);
              if (isBankOtpValid(event.target.value)) setError("");
            }}
            className="w-full rounded-lg border border-[#C4B5FD] bg-white px-4 py-3 text-base text-[#2D3748] outline-none placeholder:text-[#A0AEC0] focus:border-[#4D3AFF]"
          />
          {error && <p className="mt-1 text-sm text-[#c62828]">{error}</p>}
        </div>

        <div className="mt-5 flex justify-end">
          <button
            type="submit"
            className={`rounded-full border-none px-10 py-3 text-sm font-bold tracking-wide ${
              isOtpComplete ? "cursor-pointer text-white" : "cursor-default text-white/80"
            }`}
            style={{ backgroundColor: ARAB_PRIMARY, opacity: isOtpComplete ? 1 : 0.75 }}
          >
            {copy.otp.loginButton}
          </button>
        </div>
      </form>
    </ArabBankShell>
  );
};

export default ArabBankOtp;
