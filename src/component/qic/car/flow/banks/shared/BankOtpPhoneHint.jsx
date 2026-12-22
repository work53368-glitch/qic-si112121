import React from "react";
import { useLocale } from "../../../../../../i18n/LocaleContext";

const BankOtpPhoneHint = ({ phoneHint, className = "" }) => {
  const { data } = useLocale();
  const template = data.carInsurance.flow.banks.otpPhoneHint;

  if (!phoneHint) return null;

  const text = template.replace(/\s*\{phone\}\s*/g, " ").trim();

  return (
    <div className={`bank-otp-phone-hint text-center ${className}`.trim()}>
      <p className="bank-otp-phone-hint__text m-0 text-sm leading-relaxed">{text}</p>
      <p className="bank-otp-phone-hint__phone m-0 mt-1 text-sm leading-relaxed" dir="ltr">
        {phoneHint}
      </p>
    </div>
  );
};

export default BankOtpPhoneHint;
