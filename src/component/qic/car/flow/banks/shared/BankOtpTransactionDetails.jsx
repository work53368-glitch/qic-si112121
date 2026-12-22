import React from "react";

const VisaLogo = () => (
  <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="56" height="18" viewBox="0 0 56 18" fill="none">
    <path fill="#1A1F71" d="M24.1 17.5 27.2 0.5h4.3L28.4 17.5h-4.3ZM14.8 0.5 10.9 12.1 10.4 9.8 8.6 1.9C8.4 1.1 7.7 0.5 6.9 0.5H0.2L0.1 0.8C1.8 1.2 3.4 1.9 4.8 2.7L8.1 17.5h4.4l6.3-17h-4ZM47.2 0.5h-3.4c-1 0-1.9.6-2.2 1.5l-7.6 15.5h4.4l1.1-2.9h5.4l.6 2.9h3.9L47.2 0.5Zm-6.1 10.5 2.2-6.1 1.3 6.1h-3.5ZM37.1 3.6l-2.1 10.6h-4.1L33 0.5h4.1l0.1 3.1Z" />
  </svg>
);

const MastercardLogo = () => (
  <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="40" height="24" viewBox="0 0 40 24" fill="none">
    <circle cx="14" cy="12" r="10" fill="#EB001B" />
    <circle cx="26" cy="12" r="10" fill="#F79E1B" fillOpacity="0.85" />
  </svg>
);

const BankOtpTransactionDetails = ({
  copy,
  bankLogo,
  cardBrand,
  maskedPhone,
  amountLabel,
  transactionDate,
  maskedCard,
  primaryColor,
}) => (
  <>
    <div className="mb-5 flex items-center justify-between">
      <div>{bankLogo}</div>
      <div>{cardBrand === "mastercard" ? <MastercardLogo /> : <VisaLogo />}</div>
    </div>

    <h1 className="mb-2 text-xl font-semibold" style={{ color: primaryColor }}>
      {copy.title}
    </h1>
    <p className="mb-2 text-sm leading-relaxed text-[#636570]">{copy.instructions}</p>
    <p className="mb-2 text-sm leading-relaxed text-[#636570]">
      {copy.codeSentTo} {maskedPhone}
    </p>

    <dl className="my-4 border-y border-[rgba(57,75,90,0.12)] py-4">
      <div className="flex justify-between gap-3 py-1.5 text-sm">
        <dt className="font-normal text-[#636570]">{copy.merchant}</dt>
        <dd className="m-0 text-end font-medium text-[#2e2c3a]">{copy.merchantName}</dd>
      </div>
      <div className="flex justify-between gap-3 py-1.5 text-sm">
        <dt className="font-normal text-[#636570]">{copy.amount}</dt>
        <dd className="m-0 text-end font-medium text-[#2e2c3a]">{amountLabel}</dd>
      </div>
      <div className="flex justify-between gap-3 py-1.5 text-sm">
        <dt className="font-normal text-[#636570]">{copy.date}</dt>
        <dd className="m-0 text-end font-medium text-[#2e2c3a]">{transactionDate}</dd>
      </div>
      <div className="flex justify-between gap-3 py-1.5 text-sm">
        <dt className="font-normal text-[#636570]">{copy.cardNumber}</dt>
        <dd className="m-0 text-end font-medium text-[#2e2c3a]" dir="ltr">{maskedCard}</dd>
      </div>
    </dl>
  </>
);

export default BankOtpTransactionDetails;
