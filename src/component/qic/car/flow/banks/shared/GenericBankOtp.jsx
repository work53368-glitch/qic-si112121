import React, { useState } from "react";
import { useBankLocale } from "./useBankLocale";
import BankOtpForm from "./BankOtpForm";

const GenericBankOtp = ({
  bankId,
  primaryColor,
  secondaryColor,
  transactionData,
  otpPhoneHint = "",
  onConfirm,
  onCancel,
}) => {
  const { data } = useBankLocale();
  const copy = data.carInsurance.flow.otp;
  const bankCopy = data.carInsurance.flow.banks[bankId];

  const bankLogo = (
    <div
      className="inline-flex items-center justify-center rounded-lg px-3.5 py-2 text-sm font-bold"
      style={{ backgroundColor: secondaryColor, color: primaryColor }}
    >
      {bankCopy.shortName}
    </div>
  );

  return (
    <BankOtpForm
      bankId={bankId}
      primaryColor={primaryColor}
      copy={copy}
      bankLogo={bankLogo}
      transactionData={transactionData}
      otpPhoneHint={otpPhoneHint}
      onConfirm={onConfirm}
      onCancel={onCancel}
    />
  );
};

export default GenericBankOtp;
