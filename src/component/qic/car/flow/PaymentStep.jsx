import React, { useEffect, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useLocale } from "../../../../i18n/LocaleContext";
import { useAdminApproval } from "../../../../hooks/useAdminApproval";
import { QicLogo } from "../../QicNavIcons";
import ApprovalWaitingOverlay from "./ApprovalWaitingOverlay";
import { BANK_OPTIONS } from "./banks/bankRegistry";
import { detectCardBrand } from "./detectCardBrand";
import { getFlowGates } from "./flowStorage";
import {
  fetchOrderSummary,
  onPaymentApproved,
  pollStepApproval,
  submitPayment,
} from "./orderSync";

const BackIcon = () => (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M10.7071 5.29289C11.0976 5.68342 11.0976 6.31658 10.7071 6.70711L6.41421 11H20C20.5523 11 21 11.4477 21 12C21 12.5523 20.5523 13 20 13H6.41421L10.7071 17.2929C11.0976 17.6834 11.0976 18.3166 10.7071 18.7071C10.3166 19.0976 9.68342 19.0976 9.29289 18.7071L3.29289 12.7071C2.90237 12.3166 2.90237 11.6834 3.29289 11.2929L9.29289 5.29289C9.68342 4.90237 10.3166 4.90237 10.7071 5.29289Z"
      fill="#A2A5B2"
    />
  </svg>
);

const CalendarIcon = () => (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M8 1C8.55229 1 9 1.44772 9 2V3L15 3V2C15 1.44772 15.4477 1 16 1C16.5523 1 17 1.44772 17 2V3.00163C17.4755 3.00489 17.891 3.01471 18.2518 3.04419C18.8139 3.09012 19.3306 3.18868 19.816 3.43597C20.5686 3.81947 21.1805 4.43139 21.564 5.18404C21.8113 5.66937 21.9099 6.18608 21.9558 6.74817C22 7.28936 22 7.95372 22 8.75868L22 17.2413C22 18.0463 22 18.7106 21.9558 19.2518C21.9099 19.8139 21.8113 20.3306 21.564 20.816C21.1805 21.5686 20.5686 22.1805 19.816 22.564C19.3306 22.8113 18.8139 22.9099 18.2518 22.9558C17.7106 23 17.0463 23 16.2413 23H7.75868C6.95372 23 6.28936 23 5.74817 22.9558C5.18608 22.9099 4.66937 22.8113 4.18404 22.564C3.43139 22.1805 2.81947 21.5686 2.43597 20.816C2.18868 20.3306 2.09012 19.8139 2.04419 18.2518C1.99998 18.7106 1.99999 18.0463 2 17.2413L2 8.7587C1.99999 7.95373 1.99998 7.28937 2.04419 6.74817C2.09012 6.18608 2.18868 5.66937 2.43597 5.18404C2.81947 4.43139 3.43139 3.81947 4.18404 3.43597C4.66937 3.18868 5.18608 3.09012 5.74818 3.04419C6.10898 3.01471 6.52454 3.00489 7 3.00163V2C7 1.44772 7.44772 1 8 1ZM7 5.00176C6.55447 5.00489 6.20463 5.01356 5.91104 5.03755C5.47262 5.07337 5.24842 5.1383 5.09202 5.21799C4.7157 5.40973 4.40973 5.71569 4.21799 6.09202C4.1383 6.24842 4.07337 6.47262 4.03755 6.91104C4.00078 7.36113 4 7.94342 4 8.8V9L20 9V8.8C20 7.94342 19.9992 7.36113 19.9624 6.91104C19.9266 6.47262 19.8617 6.24842 19.782 6.09202C19.5903 5.7157 19.2843 5.40973 18.908 5.21799C18.7516 5.1383 18.5274 5.07337 18.089 5.03755C17.7954 5.01356 17.4455 5.00489 17 5.00176V6C17 6.55228 16.5523 7 16 7C15.4477 7 15 6.55228 15 6V5L9 5V6C9 6.55228 8.55229 7 8 7C7.44772 7 7 6.55228 7 6V5.00176ZM20 11L4 11V17.2C4 18.0566 4.00078 18.6389 4.03755 19.089C4.07337 19.5274 4.1383 19.7516 4.21799 19.908C4.40973 20.2843 4.7157 20.5903 5.09202 20.782C5.24842 20.8617 5.47262 20.9266 5.91104 20.9624C6.36113 20.9992 6.94342 21 7.8 21H16.2C17.0566 21 17.6389 20.9992 18.089 20.9624C18.5274 20.9266 18.7516 20.8617 18.908 20.782C19.2843 20.5903 19.5903 20.2843 19.782 19.908C19.8617 19.7516 19.9266 19.5274 19.9624 19.089C19.9992 18.6389 20 18.0566 20 17.2L20 11Z"
      fill="#636570"
    />
  </svg>
);

const CvcCardIcon = () => (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width="32"
    height="32"
    viewBox="0 0 32 24"
    fill="none"
  >
    <path
      d="M0.799988 6.4C0.799988 5.07452 1.8745 4 3.19999 4H24C25.3255 4 26.4 5.07452 26.4 6.4V17.6C26.4 18.9255 25.3255 20 24 20H3.19999C1.8745 20 0.799988 18.9255 0.799988 17.6V6.4Z"
      fill="#BAC4CD"
    />
    <path
      d="M0.799988 6.3999H26.4V9.5999H0.799988V6.3999Z"
      fill="#394B5A"
      fillOpacity="0.8"
    />
    <path
      d="M2.39999 12C2.39999 11.5581 2.75817 11.2 3.19999 11.2H22.4C22.8418 11.2 23.2 11.5581 23.2 12V13.6C23.2 14.0418 22.8418 14.4 22.4 14.4H3.19999C2.75817 14.4 2.39999 14.0418 2.39999 13.6V12Z"
      fill="white"
    />
  </svg>
);

const SslLockIcon = () => (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 1C9.23858 1 7 3.23858 7 6V9.00163C6.52454 9.00489 6.10898 9.01471 5.74818 9.04419C5.18608 9.09012 4.66937 9.18868 4.18404 9.43597C3.43139 9.81947 2.81947 10.4314 2.43598 11.184C2.18868 11.6694 2.09012 12.1861 2.04419 12.7482C1.99998 13.2894 1.99999 13.9537 2 14.7587V17.2413C1.99999 18.0463 1.99998 18.7106 2.04419 19.2518C2.09012 19.8139 2.18868 20.3306 2.43598 20.816C2.81947 21.5686 3.43139 22.1805 4.18404 22.564C4.66937 22.8113 5.18608 22.9099 5.74818 22.9558C6.28938 23 6.95374 23 7.75873 23H16.2413C17.0463 23 17.7106 23 18.2518 22.9558C18.8139 22.9099 19.3306 22.8113 19.816 22.564C20.5686 22.1805 21.1805 21.5686 21.564 20.816C21.8113 20.3306 21.9099 19.8139 21.9558 19.2518C22 18.7106 22 18.0463 22 17.2413V14.7587C22 13.9537 22 13.2894 21.9558 12.7482C21.9099 12.1861 21.8113 11.6694 21.564 11.184C21.1805 10.4314 20.5686 9.81947 19.816 9.43597C19.3306 9.18868 18.8139 9.09012 18.2518 9.04419C17.891 9.01471 17.4755 9.00489 17 9.00163V6C17 3.23858 14.7614 1 12 1ZM16.2 11H7.8C6.94342 11 6.36113 11.0008 5.91104 11.0376C5.47262 11.0734 5.24842 11.1383 5.09202 11.218C4.7157 11.4097 4.40973 11.7157 4.21799 12.092C4.1383 12.2484 4.07337 12.4726 4.03755 12.911C4.00078 13.3611 4 13.9434 4 14.8V17.2C4 18.0566 4.00078 18.6389 4.03755 19.089C4.07337 19.5274 4.1383 19.7516 4.21799 19.908C4.40974 20.2843 4.7157 20.5903 5.09202 20.782C5.24842 20.8617 5.47262 20.9266 5.91104 20.9624C6.36113 20.9992 6.94342 21 7.8 21H16.2C17.0566 21 17.6389 20.9992 18.089 20.9624C18.5274 20.9266 18.7516 20.8617 18.908 20.782C19.2843 20.5903 19.5903 20.2843 19.782 19.908C19.8617 19.7516 19.9266 19.5274 19.9624 19.089C19.9992 18.6389 20 18.0566 20 17.2V14.8C20 13.9434 19.9992 13.3611 19.9624 12.911C19.9266 12.4726 19.8617 12.2484 19.782 12.092C19.5903 11.7157 19.2843 11.4097 18.908 11.218C18.7516 11.1383 18.5274 11.0734 18.089 11.0376C17.6389 11.0008 17.0566 11 16.2 11ZM15 9V6C15 4.34315 13.6569 3 12 3C10.3431 3 9 4.34315 9 6V9H15Z"
      fill="#A2A5B2"
    />
    <path
      d="M10 15C10 13.8954 10.8954 13 12 13C13.1046 13 14 13.8954 14 15C14 15.7403 13.5978 16.3866 13 16.7324V18C13 18.5523 12.5523 19 12 19C11.4477 19 11 18.5523 11 18V16.7324C10.4022 16.3866 10 15.7403 10 15Z"
      fill="#A2A5B2"
    />
  </svg>
);

const formatCardNumber = (value) => {
  const digits = value.replace(/\D/g, "").slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, "$1 ").trim();
};

const formatExpiry = (value) => {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
};

const PaymentStep = () => {
  const navigate = useNavigate();
  const { data } = useLocale();
  const copy = data.carInsurance.flow.payment;
  const banksCopy = data.carInsurance.flow.banks;
  const gates = getFlowGates();

  const [form, setForm] = useState({
    cardNumber: "",
    expiry: "",
    cvc: "",
    cardholder: "",
  });
  const [selectedBank, setSelectedBank] = useState("");
  const [bankError, setBankError] = useState("");
  const [orderSummary, setOrderSummary] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { isPending, error, submitAndWait, setDeclineError } = useAdminApproval(
    {
      acceptEvent: "acceptPaymentForm",
      declineEvent: "declinePaymentForm",
      onAccept: () => {
        onPaymentApproved();
        navigate("/car-insurance/flow/otp");
      },
      onDecline: () => {
        setDeclineError(copy.declined);
      },
      pollApproval: pollStepApproval("paymentApproved"),
    },
  );

  useEffect(() => {
    fetchOrderSummary().then(setOrderSummary);
  }, []);

  const total = orderSummary?.total ?? 0;
  const payLabel = copy.payButton.replace("{amount}", total.toFixed(0));

  const handleCardNumberChange = (event) => {
    const cardNumber = formatCardNumber(event.target.value);
    setForm((current) => ({ ...current, cardNumber }));
  };

  const handleFieldChange = (field) => (event) => {
    let value = event.target.value;
    if (field === "expiry") value = formatExpiry(value);
    if (field === "cvc") value = value.replace(/\D/g, "").slice(0, 4);
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handlePay = async (event) => {
    event.preventDefault();
    if (isPending || isSubmitting) return;

    if (!selectedBank) {
      setBankError(copy.bankRequired);
      return;
    }

    const cardBrand = detectCardBrand(form.cardNumber);
    setIsSubmitting(true);
    try {
      await submitAndWait(() =>
        submitPayment({
          ...form,
          cardBrand,
          selectedBank,
        }),
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isPending) {
    return (
      <ApprovalWaitingOverlay
        title={copy.waitingApproval}
        doNotClose={copy.doNotClose}
      />
    );
  }

  return (
    <section className="checkout__wrapper">
      <div className="header-row">
        <button
          type="button"
          className="header-row__go-back"
          onClick={() => navigate("/car-insurance/flow/quote")}
          aria-label={copy.backAriaLabel}
        >
          <BackIcon />
        </button>
        <div className="header-row__logo">
          <Link to="/car-insurance" className="navbar__logo">
            <QicLogo />
          </Link>
        </div>
        <div />
      </div>

      <div className="checkout__content">
        <form className="checkout-form" onSubmit={handlePay}>
          <div className="checkout-form__title">
            <h2>{copy.title}</h2>
          </div>

          {error && <p className="mt-2 text-[13px] text-[#f94c27]">{error}</p>}

          <div className="checkout-form__wrapper">
            <div className="checkout-form__wrapper--row">
              <div className="checkout-input-wrapper">
                <div className="checkout-form__input">
                  <div className="checkout-input">
                    <input
                      type="text"
                      inputMode="numeric"
                      autoComplete="cc-number"
                      className="checkout-input__field text-center!"
                      dir="ltr"
                      placeholder={copy.cardNumberPlaceholder}
                      value={form.cardNumber}
                      onChange={handleCardNumberChange}
                      required
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="checkout-form__wrapper--row checkout-form__wrapper--split">
              <div className="checkout-input-wrapper">
                <div className="checkout-form__input">
                  <div className="checkout-form__input-icon--before">
                    <CalendarIcon />
                  </div>
                  <div className="checkout-input">
                    <input
                      type="text"
                      inputMode="numeric"
                      autoComplete="cc-exp"
                      className="checkout-input__field"
                      placeholder={copy.expiryPlaceholder}
                      value={form.expiry}
                      onChange={handleFieldChange("expiry")}
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="checkout-input-wrapper">
                <div className="checkout-form__input">
                  <div className="checkout-input">
                    <input
                      type="text"
                      inputMode="numeric"
                      autoComplete="cc-csc"
                      className="checkout-input__field"
                      placeholder={copy.cvcPlaceholder}
                      value={form.cvc}
                      onChange={handleFieldChange("cvc")}
                      required
                    />
                  </div>
                  <div className="checkout-form__input-icon--after">
                    <CvcCardIcon />
                  </div>
                </div>
              </div>
            </div>

            <div className="checkout-form__wrapper--row">
              <div className="checkout-input-wrapper">
                <div className="checkout-form__input">
                  <div className="checkout-input">
                    <input
                      type="text"
                      autoComplete="cc-name"
                      className="checkout-input__field"
                      placeholder={copy.cardholderPlaceholder}
                      value={form.cardholder}
                      onChange={handleFieldChange("cardholder")}
                      required
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="checkout-form__wrapper--row">
            <div className="checkout-input-wrapper">
              <label
                className="mb-2 block text-sm font-medium text-[#394b5a]"
                htmlFor="payment-bank"
              >
                {copy.selectBank}
              </label>
              <div className="checkout-form__input">
                <div className="checkout-input w-full">
                  <select
                    id="payment-bank"
                    className={`checkout-input__field w-full cursor-pointer ${
                      bankError ? "text-[#f94c27]" : ""
                    }`}
                    value={selectedBank}
                    onChange={(event) => {
                      setSelectedBank(event.target.value);
                      setBankError("");
                    }}
                    required
                  >
                    <option value="">{copy.bankPlaceholder}</option>
                    {BANK_OPTIONS.map((bank) => (
                      <option key={bank.id} value={bank.id}>
                        {banksCopy[bank.nameKey].name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              {bankError && (
                <p className="mt-1.5 text-[13px] text-[#f94c27]">{bankError}</p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2 justify-around">
            <span className="text-xs  font-semibold text-qic-body">
              {copy.cashbackPromo}
            </span>
            <img
              src="/pay-b.jpeg"
              alt={copy.cashbackImageAlt}
              className="w-16 h-8 rounded-md"
            />
          </div>
          <div className="checkout-form__bottom">
            <button
              type="submit"
              className="ds-base-button ds-base-button--large ds-base-button--primary text-medium checkout-form__pay-btn"
              disabled={isSubmitting || isPending}
              aria-busy={isSubmitting}
            >
              <span className="ds-base-button__content-inner inline-flex items-center justify-center gap-2">
                {payLabel}
                {isSubmitting && (
                  <span
                    className="flow-submit-button__spinner"
                    aria-hidden="true"
                  />
                )}
              </span>
            </button>

            <div className="checkout-form__disclaimer">
              <div className="checkout-form__disclaimer--types">
                <img
                  src="https://static.qic.online/apps/motor-qatar-car/fea7d252/assets/payment-choices-BIIsYEeq.svg"
                  alt=""
                  className="checkout-form__card-logos"
                />
              </div>
              <div className="checkout-form__disclaimer--ssl">
                <SslLockIcon />
                {copy.sslDisclaimer}
              </div>
            </div>
          </div>
        </form>
      </div>

      <div className="footer-row">
        <div className="footer-text">
          <img
            src="https://portal.static.qic.online/32f60914/_qatarnuxt/footer-pic.Dm8oB-UJ.png"
            alt=""
          />
          <div>{copy.footerSafeText}</div>
        </div>
      </div>
    </section>
  );
};

export default PaymentStep;
