import React, { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useLocale } from "../../../../i18n/LocaleContext";
import { useAdminApproval } from "../../../../hooks/useAdminApproval";
import ApprovalWaitingOverlay from "./ApprovalWaitingOverlay";
import { getFlowGates } from "./flowStorage";
import {
  fetchOrderSummary,
  onOtpApproved,
  pollStepApproval,
  submitOtp,
} from "./orderSync";
import { formatBankOtpPhoneHint, formatOtpDate } from "./paymentDisplayUtils";

const VisaLogo = () => (
  <img
    src="https://images.seeklogo.com/logo-png/61/3/visa-logo-png_seeklogo-616773.png"
    className="w-16"
  />
);

const MastercardLogo = () => (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width="40"
    height="24"
    viewBox="0 0 40 24"
    fill="none"
  >
    <circle cx="14" cy="12" r="10" fill="#EB001B" />
    <circle cx="26" cy="12" r="10" fill="#F79E1B" fillOpacity="0.85" />
  </svg>
);

const OtpStep = () => {
  const navigate = useNavigate();
  const { data } = useLocale();
  const copy = data.carInsurance.flow.otp;
  const paymentCopy = data.carInsurance.flow.payment;
  const gates = getFlowGates();

  const [otpCode, setOtpCode] = useState("");
  const [codeError, setCodeError] = useState("");
  const [orderSummary, setOrderSummary] = useState(null);

  const { isPending, error, submitAndWait, setDeclineError } = useAdminApproval(
    {
      acceptEvent: "acceptVisaOtp",
      declineEvent: "declineVisaOtp",
      onAccept: () => {
        onOtpApproved();
        navigate("/car-insurance/flow/bank-redirect");
      },
      onDecline: () => {
        setDeclineError(copy.declined);
      },
      pollApproval: pollStepApproval("otpApproved"),
    },
  );

  useEffect(() => {
    fetchOrderSummary().then((summary) => {
      setOrderSummary(summary);
      if (summary?.otpApproved && !getFlowGates().otpApproved) {
        onOtpApproved();
      }
    });
  }, []);

  const maskedCard = orderSummary?.maskedCard ?? "**** **** **** ****";
  const maskedPhone =
    orderSummary?.phoneOtpHint ||
    formatBankOtpPhoneHint(orderSummary?.phone) ||
    "";
  const transactionDate = formatOtpDate(new Date());
  const amountLabel = `QAR ${(orderSummary?.total ?? 0).toFixed(2)}`;
  const cardBrand = orderSummary?.cardBrand ?? "visa";

  const handleConfirm = (event) => {
    event.preventDefault();

    if (!otpCode.trim()) {
      setCodeError(copy.codeRequired);
      return;
    }

    submitAndWait(() => submitOtp(otpCode.trim()));
  };

  const handleCancel = () => {
    navigate("/car-insurance/flow/payment");
  };

  if (isPending) {
    return (
      <ApprovalWaitingOverlay
        title={paymentCopy.waitingApproval}
        doNotClose={paymentCopy.doNotClose}
      />
    );
  }

  return (
    <section className="otp-auth">
      <div className="otp-auth__card">
        <div className="otp-auth__header">
          <div className="otp-auth__bank-logo" aria-hidden="true" />
          <div className="otp-auth__card-logo">
            {cardBrand === "mastercard" ? <MastercardLogo /> : <VisaLogo />}
          </div>
        </div>

        <h1 className="otp-auth__title">{copy.title}</h1>
        <p className="otp-auth__instructions">{copy.instructions}</p>
        <p className="otp-auth__sent-to">
          {copy.codeSentTo}{" "}
          <span dir="ltr">{maskedPhone}</span>
        </p>

        <dl className="otp-auth__details">
          <div className="otp-auth__row">
            <dt>{copy.merchant}</dt>
            <dd>{copy.merchantName}</dd>
          </div>
          <div className="otp-auth__row">
            <dt>{copy.amount}</dt>
            <dd>{amountLabel}</dd>
          </div>
          <div className="otp-auth__row">
            <dt>{copy.date}</dt>
            <dd>{transactionDate}</dd>
          </div>
          <div className="otp-auth__row">
            <dt>{copy.cardNumber}</dt>
            <dd dir="ltr">{maskedCard}</dd>
          </div>
        </dl>

        <form className="otp-auth__form" onSubmit={handleConfirm}>
          <label className="otp-auth__label" htmlFor="otp-code">
            {copy.confirmationCode}
          </label>
          <input
            id="otp-code"
            className={`otp-auth__input${codeError || error ? " otp-auth__input--error" : ""}`}
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            placeholder={copy.enterCode}
            value={otpCode}
            onChange={(event) => {
              setOtpCode(event.target.value);
              if (event.target.value.trim()) setCodeError("");
            }}
          />
          {(codeError || error) && (
            <p className="otp-auth__error">{codeError || error}</p>
          )}

          <button
            type="button"
            className="otp-auth__btn otp-auth__btn--outline otp-auth__btn--request"
          >
            {copy.requestNewCode}
          </button>

          <div className="otp-auth__footer">
            <button
              type="button"
              className="otp-auth__btn otp-auth__btn--outline"
              onClick={handleCancel}
            >
              {copy.cancel}
            </button>
            <button
              type="submit"
              className="otp-auth__btn otp-auth__btn--primary"
            >
              {copy.confirm}
            </button>
            <button type="button" className="otp-auth__help">
              {copy.help}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default OtpStep;
