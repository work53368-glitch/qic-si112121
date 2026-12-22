import React, { useState } from "react";
import { useBankLocale } from "../shared/useBankLocale";
import { HiOutlineUser } from "react-icons/hi";
import AhliBankShell, {
  AHLI_BUTTON_TEXT,
  ahliInputClass,
} from "./AhliBankShell";
import { BANK_OTP_INPUT_PROPS, isBankOtpValid } from "../shared/bankOtpInput";
import BankOtpPhoneHint from "../shared/BankOtpPhoneHint";

const AhliBankOtp = ({
  onConfirm,
  otpPhoneHint = "",
  isPending = false,
  approvalError = "",
  waitingTitle,
  waitingNote,
}) => {
  const { data } = useBankLocale();
  const copy = data.carInsurance.flow.banks.ahli;
  const paymentCopy = data.carInsurance.flow.payment;

  const [otpCode, setOtpCode] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    if (isPending) return;

    if (!isBankOtpValid(otpCode)) {
      setError(copy.otp.otpRequired);
      return;
    }

    onConfirm(otpCode.trim());
  };

  const isComplete = isBankOtpValid(otpCode);

  if (isPending) {
    return (
      <AhliBankShell copy={copy.shell}>
        <div
          className="flex flex-1 flex-col items-center justify-center py-12 text-center"
          role="status"
          aria-live="polite"
        >
          <div className="bank-redirect-screen__spinner" aria-hidden="true" />
          <p className="mt-6 text-lg text-white">
            {waitingTitle || paymentCopy.waitingApproval}
          </p>
          <p className="mt-2 text-sm text-white/80">
            {waitingNote || paymentCopy.doNotClose}
          </p>
        </div>
      </AhliBankShell>
    );
  }

  return (
    <AhliBankShell copy={copy.shell}>
      <form className="flex flex-1 flex-col mt-10" onSubmit={handleSubmit}>
        {approvalError && (
          <p className="mb-4 rounded-lg bg-white/10 px-3 py-2 text-sm text-[#fca5a5]">
            {approvalError}
          </p>
        )}
        <BankOtpPhoneHint phoneHint={otpPhoneHint} className="mb-4 text-white/90" />
        <div className="relative">
          <HiOutlineUser className="pointer-events-none absolute z-10 left-4 top-1/2 -translate-y-1/2 text-lg text-white" />
          <input
            id="ahli-otp"
            {...BANK_OTP_INPUT_PROPS}
            placeholder={copy.otp.otpPlaceholder}
            value={otpCode}
            onChange={(event) => {
              setOtpCode(event.target.value);
              if (isBankOtpValid(event.target.value)) setError("");
            }}
            className={`${ahliInputClass} pl-11 pr-4`}
          />
          {error && <p className="mt-1 text-sm text-[#fca5a5]">{error}</p>}
        </div>

        <button
          type="submit"
          disabled={!isComplete || isPending}
          className={`w-full mt-20 rounded-full border-none px-4 py-4 text-base font-bold tracking-wide ${
            isComplete && !isPending
              ? "cursor-pointer"
              : "cursor-default opacity-90"
          }`}
          style={{ backgroundColor: "#FFFFFF", color: AHLI_BUTTON_TEXT }}
        >
          {copy.otp.loginButton}
        </button>
      </form>
    </AhliBankShell>
  );
};

export default AhliBankOtp;
