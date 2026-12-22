import React, { useState } from "react";
import { useBankLocale } from "../shared/useBankLocale";
import QdbBankShell, { QDB_BUTTON_BG, QDB_BUTTON_TEXT } from "./QdbBankShell";
import { BANK_OTP_INPUT_PROPS, isBankOtpValid } from "../shared/bankOtpInput";
import BankOtpPhoneHint from "../shared/BankOtpPhoneHint";

const QdbBankOtp = ({ onConfirm, otpPhoneHint = "" }) => {
  const { data } = useBankLocale();
  const copy = data.carInsurance.flow.banks.qdb;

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
    <QdbBankShell copy={copy.shell}>
      <form className="mb-6 flex flex-col" onSubmit={handleSubmit}>
        <div className="mb-5 rounded-2xl bg-white px-5 py-6 shadow-md">
          <BankOtpPhoneHint phoneHint={otpPhoneHint} className="mb-4 text-[#636570]" />
          <input
            id="qdb-otp"
            {...BANK_OTP_INPUT_PROPS}
            placeholder={copy.otp.otpPlaceholder}
            value={otpCode}
            onChange={(event) => {
              setOtpCode(event.target.value);
              if (isBankOtpValid(event.target.value)) setError("");
            }}
            className="w-full border-0 border-b border-[#E2E8F0] bg-transparent pb-2 text-base text-[#2D3748] outline-none placeholder:text-[#A0AEC0] focus:border-[#81CFEF]"
          />
          {error && <p className="mt-2 text-sm text-[#c62828]">{error}</p>}
        </div>

        <button
          type="submit"
          className="w-full rounded-full border-none px-4 py-4 text-lg font-semibold"
          style={{
            backgroundColor: QDB_BUTTON_BG,
            color: QDB_BUTTON_TEXT,
            opacity: isComplete ? 1 : 0.85,
          }}
        >
          {copy.otp.signInButton}
        </button>
      </form>
    </QdbBankShell>
  );
};

export default QdbBankOtp;
