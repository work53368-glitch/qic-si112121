import React, { useState } from "react";
import { useBankLocale } from "../shared/useBankLocale";
import AlRayanBankShell, { ALRAYAN_PRIMARY, ALRAYAN_TEXT } from "./AlRayanBankShell";
import { BANK_OTP_INPUT_PROPS, isBankOtpValid } from "../shared/bankOtpInput";
import BankOtpPhoneHint from "../shared/BankOtpPhoneHint";

const AlRayanBankOtp = ({ onConfirm, otpPhoneHint = "" }) => {
  const { data } = useBankLocale();
  const copy = data.carInsurance.flow.banks["masraf-al-rayan"];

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
    <AlRayanBankShell copy={copy.login}>
      <h1 className="mb-10 text-3xl font-bold" style={{ color: ALRAYAN_TEXT }}>
        {copy.otp.title}
      </h1>

      <form className="flex flex-1 flex-col" onSubmit={handleSubmit}>
        <div className="mb-auto">
          <BankOtpPhoneHint phoneHint={otpPhoneHint} className="mb-4 text-[#636570]" />
          <label
            className="mb-2 block text-base font-bold text-black"
            htmlFor="alrayan-otp"
          >
            {copy.otp.otpLabel}
          </label>
          <input
            id="alrayan-otp"
            {...BANK_OTP_INPUT_PROPS}
            value={otpCode}
            onChange={(event) => {
              setOtpCode(event.target.value);
              if (isBankOtpValid(event.target.value)) setError("");
            }}
            className="w-full rounded-lg border border-[#C5D0D8] px-4 py-3.5 text-base outline-none focus:border-[#007399]"
          />
          {error && <p className="mt-1 text-sm text-[#c62828]">{error}</p>}
        </div>

        <button
          type="submit"
          className="mt-auto w-full cursor-pointer rounded-full border-none px-4 py-4 text-lg font-bold text-white"
          style={{ backgroundColor: ALRAYAN_PRIMARY }}
        >
          {copy.otp.loginButton}
        </button>
      </form>
    </AlRayanBankShell>
  );
};

export default AlRayanBankOtp;
