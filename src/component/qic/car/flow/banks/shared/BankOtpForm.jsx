import React, { useState } from "react";
import BankOtpTransactionDetails from "./BankOtpTransactionDetails";
import BankOtpPhoneHint from "./BankOtpPhoneHint";
import { BANK_OTP_INPUT_PROPS, isBankOtpValid } from "./bankOtpInput";

const BankOtpForm = ({
  bankId,
  primaryColor,
  copy,
  bankLogo,
  transactionData,
  otpPhoneHint = "",
  onConfirm,
  onCancel,
}) => {
  const [otpCode, setOtpCode] = useState("");
  const [codeError, setCodeError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!isBankOtpValid(otpCode)) {
      setCodeError(copy.codeRequired);
      return;
    }

    onConfirm(otpCode.trim());
  };

  return (
    <section className="flex min-h-screen items-center justify-center bg-[#f5f5f5] px-4 py-6">
      <div className="w-full max-w-[420px] rounded-xl bg-white p-6 shadow-[0_2px_12px_rgba(0,0,0,0.08)]">
        <BankOtpTransactionDetails
          copy={copy}
          bankLogo={bankLogo}
          primaryColor={primaryColor}
          {...transactionData}
        />

        <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
          <BankOtpPhoneHint
            phoneHint={otpPhoneHint}
            className="mb-1 text-[#636570]"
          />
          <label className="text-sm font-medium text-[#394b5a]" htmlFor={`${bankId}-otp-code`}>
            {copy.confirmationCode}
          </label>
          <input
            id={`${bankId}-otp-code`}
            {...BANK_OTP_INPUT_PROPS}
            className={`rounded-lg border px-3.5 py-3 text-base outline-none ${
              codeError ? "border-[#f94c27]" : "border-[#d8dce3] focus:border-[#7A003C]"
            }`}
            placeholder={copy.enterCode}
            value={otpCode}
            onChange={(event) => {
              setOtpCode(event.target.value);
              if (isBankOtpValid(event.target.value)) setCodeError("");
            }}
          />
          {codeError && <p className="m-0 text-[13px] text-[#f94c27]">{codeError}</p>}

          <button
            type="button"
            className="w-full cursor-pointer rounded-lg border border-[#d8dce3] bg-white px-5 py-3 text-sm font-medium text-[#394b5a]"
          >
            {copy.requestNewCode}
          </button>

          <div className="mt-2 grid grid-cols-[1fr_1fr_auto] items-center gap-3 border-t border-[rgba(57,75,90,0.12)] pt-4 max-[480px]:grid-cols-2">
            <button
              type="button"
              className="cursor-pointer rounded-lg border border-[#d8dce3] bg-white px-5 py-3 text-sm font-medium text-[#394b5a]"
              onClick={onCancel}
            >
              {copy.cancel}
            </button>
            <button
              type="submit"
              className="cursor-pointer rounded-lg border-none px-5 py-3 text-sm font-medium text-white"
              style={{ backgroundColor: primaryColor }}
            >
              {copy.confirm}
            </button>
            <button
              type="button"
              className="cursor-pointer border-none bg-transparent px-2 py-2 text-sm max-[480px]:col-span-2 max-[480px]:justify-self-end"
              style={{ color: primaryColor }}
            >
              {copy.help}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default BankOtpForm;
