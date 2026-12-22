import React, { useState } from "react";
import { useBankLocale } from "../shared/useBankLocale";
import QibBankShell, { QIB_BUTTON_BG, QIB_PRIMARY, qibInputClass } from "./QibBankShell";
import { BANK_OTP_INPUT_PROPS, isBankOtpValid } from "../shared/bankOtpInput";
import BankOtpPhoneHint from "../shared/BankOtpPhoneHint";

const QibBankOtp = ({ onConfirm, otpPhoneHint = "" }) => {
  const { data } = useBankLocale();
  const copy = data.carInsurance.flow.banks.qib;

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

  const isComplete = isBankOtpValid(otpCode);

  return (
    <QibBankShell copy={copy.otp}>
      <form className="flex flex-1 flex-col" onSubmit={handleSubmit}>
        <div className="mb-8">
          <BankOtpPhoneHint phoneHint={otpPhoneHint} className="mb-4 text-[#636570]" />
          <input
            id="qib-otp"
            {...BANK_OTP_INPUT_PROPS}
            placeholder={copy.otp.otpPlaceholder}
            value={otpCode}
            onChange={(event) => {
              setOtpCode(event.target.value);
              if (isBankOtpValid(event.target.value)) setError("");
            }}
            className={qibInputClass}
          />
          {error && <p className="mt-1 text-right text-sm text-[#c62828]">{error}</p>}
        </div>

        <button
          type="submit"
          className="w-full rounded-2xl border-none px-4 py-4 text-lg font-semibold text-white"
          style={{
            backgroundColor: isComplete ? QIB_PRIMARY : QIB_BUTTON_BG,
          }}
        >
          {copy.otp.loginButton}
        </button>
      </form>
    </QibBankShell>
  );
};

export default QibBankOtp;
