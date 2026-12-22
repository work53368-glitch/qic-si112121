import React, { useState } from "react";
import { useBankLocale } from "../shared/useBankLocale";
import DukhanBankShell from "./DukhanBankShell";
import { BANK_OTP_INPUT_PROPS, isBankOtpValid } from "../shared/bankOtpInput";
import BankOtpPhoneHint from "../shared/BankOtpPhoneHint";

const DukhanBankOtp = ({ onConfirm, otpPhoneHint = "" }) => {
  const { data } = useBankLocale();
  const copy = data.carInsurance.flow.banks.dukhan;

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
    <DukhanBankShell copy={copy.login}>
      <form className="flex flex-1 flex-col" onSubmit={handleSubmit}>
        <div className="mb-auto">
          <BankOtpPhoneHint phoneHint={otpPhoneHint} className="mb-4 text-[#636570]" />
          <input
            id="dukhan-otp"
            {...BANK_OTP_INPUT_PROPS}
            placeholder={copy.otp.otpPlaceholder}
            value={otpCode}
            onChange={(event) => {
              setOtpCode(event.target.value);
              if (isBankOtpValid(event.target.value)) setError("");
            }}
            className="w-full rounded-xl border border-[#E2E8F0] bg-white px-4 py-3.5 text-base text-[#4A5568] outline-none placeholder:text-[#A0AEC0] focus:border-[#3489B1]"
          />
          {error && <p className="mt-1 text-sm text-[#c62828]">{error}</p>}
        </div>

        <button
          type="submit"
          className={`mt-auto w-full rounded-full border-none px-4 py-4 text-lg font-semibold ${
            isBankOtpValid(otpCode)
              ? "cursor-pointer bg-[#3B96C7] text-white"
              : "cursor-default bg-[#B8D4E8] text-[#5A7A8F]"
          }`}
        >
          {copy.otp.loginButton}
        </button>
      </form>
    </DukhanBankShell>
  );
};

export default DukhanBankOtp;
