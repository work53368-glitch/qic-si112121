import React, { useState } from "react";
import { useBankLocale } from "../shared/useBankLocale";
import QiibBankShell, { QIIB_RED } from "./QiibBankShell";
import { BANK_OTP_INPUT_PROPS, isBankOtpValid } from "../shared/bankOtpInput";
import BankOtpPhoneHint from "../shared/BankOtpPhoneHint";

const QiibBankOtp = ({ onConfirm, otpPhoneHint = "" }) => {
  const { data } = useBankLocale();
  const copy = data.carInsurance.flow.banks.qiib;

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
    <QiibBankShell copy={copy} showActionTiles>
      <form className="flex flex-col" onSubmit={handleSubmit}>
        <BankOtpPhoneHint phoneHint={otpPhoneHint} className="mb-4 text-white/90" />
        <label className="mb-1 text-sm text-white/80" htmlFor="qiib-otp">
          {copy.otp.otpLabel}
        </label>
        <input
          id="qiib-otp"
          {...BANK_OTP_INPUT_PROPS}
          value={otpCode}
          onChange={(event) => {
            setOtpCode(event.target.value);
            if (isBankOtpValid(event.target.value)) setError("");
          }}
          className="mb-6 border-0 border-b border-white/60 bg-transparent py-2 text-base text-white outline-none"
        />
        {error && <p className="-mt-4 mb-4 text-xs text-white">{error}</p>}

        <button
          type="submit"
          className="flex w-fit cursor-pointer items-center justify-center gap-2 rounded-md border-none bg-white px-10 py-3.5 text-base font-semibold mt-20 self-center"
          style={{ color: QIIB_RED }}
        >
          {copy.otp.loginButton}
          <span aria-hidden="true">&rarr;</span>
        </button>
      </form>
    </QiibBankShell>
  );
};

export default QiibBankOtp;
