import React, { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useLocale } from "../../../../i18n/LocaleContext";
import { buildQuoteSummaryFromOrder } from "./buildQuoteSummary";
import FlowAccordion from "./FlowAccordion";
import PaymentRedirectOverlay from "./PaymentRedirectOverlay";
import { getFlowGates, setFlowGate } from "./flowStorage";
import { fetchOrderSummary, syncStep } from "./orderSync";
import QuoteAddonItem from "./QuoteAddonItem";
import { QUOTE_ADDONS } from "./quoteAddons";

const CarQuoteIcon = () => (
  <svg
    width="40"
    height="40"
    viewBox="0 0 40 40"
    fill="none"
    aria-hidden="true"
  >
    <rect width="40" height="40" rx="20" fill="#F5F5FF" />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M13.4108 19.3481C13.5412 19.2817 13.728 19.2276 14.0934 19.1977C14.4684 19.1671 14.9537 19.1664 15.6675 19.1664H24.3342C25.048 19.1664 25.5332 19.1671 25.9083 19.1977C26.2736 19.2276 26.4605 19.2817 26.5908 19.3481C26.9044 19.5079 27.1594 19.7628 27.3192 20.0764C27.3856 20.2068 27.4397 20.3936 27.4695 20.7589C27.5002 21.134 27.5008 21.6193 27.5008 22.3331V24.5831C27.5008 25.0102 27.4968 25.1021 27.4848 25.1623C27.4191 25.4929 27.1607 25.7513 26.8301 25.8171C26.7699 25.829 26.678 25.8331 26.2508 25.8331H25.8342C25.3739 25.8331 25.0008 25.46 25.0008 24.9997C25.0008 24.3094 24.4412 23.7497 23.7508 23.7497H16.2508C15.5605 23.7497 15.0008 24.3094 15.0008 24.9997C15.0008 25.46 14.6277 25.8331 14.1675 25.8331H13.7508C13.3237 25.8331 13.2318 25.829 13.1716 25.8171C12.841 25.7513 12.5826 25.4929 12.5168 25.1623C12.5049 25.1021 12.5008 25.0102 12.5008 24.5831V22.3331C12.5008 21.6193 12.5015 21.134 12.5321 20.7589C12.562 20.3936 12.6161 20.2068 12.6825 20.0764C12.8423 19.7628 13.0972 19.5079 13.4108 19.3481ZM13.3342 20.8331C13.3342 20.3728 13.7073 19.9997 14.1675 19.9997H16.6675C17.1277 19.9997 17.5008 20.3728 17.5008 20.8331C17.5008 21.2933 17.1277 21.6664 16.6675 21.6664H14.1675C13.7073 21.6664 13.3342 21.2933 13.3342 20.8331ZM22.5008 20.8331C22.5008 20.3728 22.8739 19.9997 23.3342 19.9997H25.8342C26.2944 19.9997 26.6675 20.3728 26.6675 20.8331C26.6675 21.2933 26.2944 21.6664 25.8342 21.6664H23.3342C22.8739 21.6664 22.5008 21.2933 22.5008 20.8331Z"
      fill="#2E2C3A"
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M16.802 12.4996L16.9229 12.4997H23.0788L23.1997 12.4996C23.7693 12.4988 24.2692 12.498 24.7146 12.6732C25.1041 12.8264 25.4489 13.0749 25.7174 13.396C26.0244 13.7631 26.1818 14.2376 26.3611 14.7782L26.3992 14.893L27.1542 17.158L27.9615 16.7544C28.3731 16.5486 28.8737 16.7154 29.0795 17.1271C29.2853 17.5387 29.1185 18.0393 28.7068 18.2451L28.209 18.494C28.4471 18.7357 28.6483 19.0138 28.8042 19.3198C29.0103 19.7242 29.0924 20.1548 29.1307 20.6232C29.1675 21.0742 29.1675 21.6278 29.1675 22.2986V24.5831L29.1675 24.653C29.1678 24.9702 29.168 25.2434 29.1195 25.4875C28.9222 26.4792 28.147 27.2544 27.1552 27.4517C26.9112 27.5003 26.638 27.5 26.3207 27.4998L26.2508 27.4997H25.8342C24.5954 27.4997 23.5671 26.5988 23.3687 25.4164H16.6329C16.4346 26.5988 15.4062 27.4997 14.1675 27.4997H13.7508L13.6809 27.4998C13.3637 27.5 13.0905 27.5003 12.8464 27.4517C11.8547 27.2544 11.0795 26.4792 10.8822 25.4875C10.8337 25.2434 10.8339 24.9702 10.8341 24.653L10.8342 24.5831L10.8342 22.2987C10.8342 21.6279 10.8341 21.0742 10.871 20.6232C10.9093 20.1548 10.9914 19.7242 11.1975 19.3198C11.3534 19.0138 11.5546 18.7357 11.7927 18.494L11.2948 18.2451C10.8832 18.0393 10.7163 17.5387 10.9221 17.1271C11.128 16.7154 11.6285 16.5486 12.0402 16.7544L12.8474 17.158L13.6025 14.893L13.6406 14.7782C13.8199 14.2376 13.9773 13.7631 14.2843 13.396C14.5528 13.0749 14.8976 12.8264 15.2871 12.6732C15.7325 12.498 16.2324 12.4988 16.802 12.4996ZM14.4872 17.5093C14.8238 17.4997 15.2046 17.4997 15.6331 17.4997H24.3686C24.7971 17.4997 25.1778 17.4997 25.5145 17.5093L24.8181 15.42C24.577 14.6969 24.5156 14.557 24.4388 14.4652C24.3493 14.3581 24.2344 14.2753 24.1046 14.2242C23.9932 14.1804 23.8411 14.1664 23.0788 14.1664H16.9229C16.1606 14.1664 16.0085 14.1804 15.8971 14.2242C15.7673 14.2753 15.6523 14.3581 15.5628 14.4652C15.486 14.557 15.4247 14.6969 15.1836 15.42L14.4872 17.5093Z"
      fill="#2E2C3A"
    />
  </svg>
);

const LockIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M14.1668 8.33333V6.66667C14.1668 4.36548 12.3013 2.5 10.0002 2.5C7.69898 2.5 5.8335 4.36548 5.8335 6.66667V8.33333M10.0002 12.0833V13.75M7.3335 17.5H12.6668C14.067 17.5 14.767 17.5 15.3018 17.2275C15.7722 16.9878 16.1547 16.6054 16.3943 16.135C16.6668 15.6002 16.6668 14.9001 16.6668 13.5V12.3333C16.6668 10.9332 16.6668 10.2331 16.3943 9.69836C16.1547 9.22795 15.7722 8.8455 15.3018 8.60582C14.767 8.33333 14.067 8.33333 12.6668 8.33333H7.3335C5.93336 8.33333 5.2333 8.33333 4.69852 8.60582C4.22811 8.8455 3.84566 9.22795 3.60598 9.69836C3.3335 10.2331 3.3335 10.9332 3.3335 12.3333V13.5C3.3335 14.9001 3.3335 15.6002 3.60598 16.135C3.84566 16.6054 4.22811 16.9878 4.69852 17.2275C5.2333 17.5 5.93336 17.5 7.3335 17.5Z"
      stroke="#9E9EA8"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const formatPrice = (amount) => amount.toFixed(2);

const QuotePolicyList = ({ rows }) => (
  <ul className="quote__policy-list">
    {rows.map((row) => (
      <li key={row.label}>
        <div className="quote__policy-name">{row.label}</div>
        <div className="quote__policy-value">{row.value}</div>
      </li>
    ))}
  </ul>
);

const QuoteStep = () => {
  const navigate = useNavigate();
  const { data } = useLocale();
  const copy = data.carInsurance.flow.quote;
  const coverCopy = data.carInsurance.flow.selectPlan.covers;
  const gates = getFlowGates();

  const [summary, setSummary] = useState(null);
  const [addons, setAddons] = useState({});
  const [paymentMethod, setPaymentMethod] = useState("CC");
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [isRedirecting, setIsRedirecting] = useState(false);

  useEffect(() => {
    fetchOrderSummary().then((orderSummary) => {
      const built = buildQuoteSummaryFromOrder(copy, orderSummary);
      setSummary(built);
    });
  }, [copy]);

  if (!gates.hasPolicyDate) {
    return <Navigate to="/car-insurance/flow/policy-start-date" replace />;
  }

  if (!summary) {
    return null;
  }

  const handleAddonToggle = (addonId, enabled) => {
    setAddons((current) => ({ ...current, [addonId]: enabled }));
  };

  const handlePaymentChange = (method) => {
    setPaymentMethod(method);
  };

  const handleTermsChange = (event) => {
    setTermsAccepted(event.target.checked);
  };

  const selectedAddons = QUOTE_ADDONS.filter((addon) => addons[addon.id]);
  const addonsTotal = selectedAddons.reduce(
    (sum, addon) => sum + addon.price,
    0,
  );
  const total = summary.basePrice + addonsTotal;

  const handleBuyNow = async () => {
    if (!termsAccepted || isRedirecting) return;
    setIsRedirecting(true);
    try {
      await syncStep("quote", {
        addons,
        paymentMethod,
        termsAccepted,
        total,
      });
      setFlowGate("hasQuote", true);
      navigate("/car-insurance/flow/payment");
    } catch {
      setIsRedirecting(false);
    }
  };

  return (
    <>
      {isRedirecting && (
        <PaymentRedirectOverlay
          message={data.carInsurance.flow.payment.redirectingMessage}
        />
      )}
      <div className="flow-card flow-card--quote">
        <header className="flow-card-section">
          <h1 className="flow-card__title">{copy.title}</h1>
        </header>
        <div className="flow-card__content flow-card-section">
          <div className="quote rythm-wrap-section-list">
            <div className="quote__info quote__info_car">
              <div className="quote__info-title">
                <CarQuoteIcon />
                {summary.carTitle}
              </div>
              <ul className="quote__info-list quote__info-list_top">
                <li>{summary.planLabel}</li>
                <li>
                  {copy.insurancePeriodLabel}: {summary.insurancePeriod}
                </li>
              </ul>
            </div>

            <div className="quote__list-insured quote__list-insured--accordion">
              <div className="quote__accordion">
                <FlowAccordion title={copy.sections.carInformation} divider>
                  <QuotePolicyList rows={summary.carInfoRows} />
                </FlowAccordion>
              </div>
            </div>

            <div className="quote__list-insured quote__list-insured--accordion">
              <div className="quote__accordion">
                <FlowAccordion
                  title={copy.sections.policyholderInformation}
                  divider
                >
                  <QuotePolicyList rows={summary.policyholderRows} />
                </FlowAccordion>
              </div>
            </div>

            <div className="quote__inclusive">
              <div className="quote__header">
                <div className="quote__header-top">
                  <div className="quote__title">
                    {copy.sections.inclusiveCovers}
                  </div>
                  <div className="quote__price">
                    {summary.currency} {summary.basePrice}
                  </div>
                </div>
              </div>
              <div className="quote__list">
                {summary.inclusiveCoverKeys.map((coverKey) => (
                  <div className="quote__accordion" key={coverKey}>
                    <FlowAccordion
                      title={coverCopy[coverKey]}
                      titleClassName="quote__inclusive-title"
                      defaultOpen={false}
                    >
                      <div className="quote__inclusive-ng">
                        <div className="quote__inclusive-optional">
                          {copy.inclusiveDescriptions[coverKey]}
                        </div>
                      </div>
                    </FlowAccordion>
                  </div>
                ))}
              </div>
            </div>

            <div className="quote__block">
              <div className="quote__header">
                <div className="quote__header-top">
                  <div className="quote__title">{copy.sections.addons}</div>
                </div>
              </div>
              <div className="quote__list-wrapper">
                {QUOTE_ADDONS.map((addon) => (
                  <QuoteAddonItem
                    key={addon.id}
                    title={copy.addons[addon.titleKey]}
                    description={copy.addons[addon.descriptionKey]}
                    price={addon.price}
                    currency={summary.currency}
                    checked={Boolean(addons[addon.id])}
                    onToggle={(enabled) => handleAddonToggle(addon.id, enabled)}
                  />
                ))}
              </div>
            </div>

            <div className="quote__checkout rythm-wrap">
              <ul className="quote__checkout-list">
                <li className="checkout-row">
                  <span>{summary.checkoutProductName}</span>
                  <span dir="ltr">
                    {summary.currency} {formatPrice(summary.basePrice)}
                  </span>
                </li>
                {selectedAddons.map((addon) => (
                  <li className="checkout-row" key={addon.id}>
                    <span>{copy.addons[addon.titleKey]}</span>
                    <span dir="ltr">
                      {summary.currency} {formatPrice(addon.price)}
                    </span>
                  </li>
                ))}
                <div className="checkout-total-price">
                  <span className="checkout-total-price__row">
                    {copy.total}
                  </span>
                  <span className="checkout-total-price__row" dir="ltr">
                    {summary.currency} {formatPrice(total)}
                  </span>
                </div>
              </ul>

              <div className="coins-total-new">
                <p>{copy.coinsReward}</p>
                <picture className="coin-image">
                  <source
                    srcSet="https://qic.online/web-cdn/qatar/loyalty/images/coin.webp"
                    type="image/webp"
                  />
                  <source
                    srcSet="https://qic.online/web-cdn/qatar/loyalty/images/coin.png"
                    type="image/png"
                  />
                  <img
                    width="22"
                    height="22"
                    src="https://qic.online/web-cdn/qatar/loyalty/images/coin.png"
                    alt=""
                  />
                </picture>
                <span className="coins-amount">+{summary.bonusCoins}</span>
              </div>

              <div className="checkout-payment-methods">
                <div className="checkout-payment-methods__title">
                  {copy.selectPaymentMethod}
                </div>
                <div className="checkout-payment-methods__list">
                  <div className="checkout-payment-methods__item">
                    <input
                      id="CC"
                      className="custom-radio"
                      name="card"
                      type="radio"
                      value="CC"
                      checked={paymentMethod === "CC"}
                      onChange={() => handlePaymentChange("CC")}
                    />
                    <label
                      htmlFor="CC"
                      className="checkout-payment-methods__name"
                    >
                      {copy.paymentMethods.creditCard}
                      <img
                        src="https://static.qic.online/apps/motor-qatar-car/fea7d252/assets/payment_external-BpcXx8VS.svg"
                        alt=""
                      />
                    </label>
                  </div>
                </div>
              </div>

              <div
                className="ds-base-checkbox"
                data-test="terms-conditions-checkbox"
              >
                <input
                  id="termsAndConditions"
                  type="checkbox"
                  name="termsAndConditions"
                  className="ds-base-checkbox__input ds-base-checkbox__input--large"
                  checked={termsAccepted}
                  onChange={handleTermsChange}
                />
                <label htmlFor="termsAndConditions">
                  <span className="ds-base-checkbox__checkmark">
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
                        d="M18.2071 7.29289C18.5976 7.68342 18.5976 8.31658 18.2071 8.70711L11.2071 15.7071C10.8166 16.0976 10.1834 16.0976 9.79289 15.7071L5.79289 11.7071C5.40237 11.3166 5.40237 10.6834 5.79289 10.2929C6.18342 9.90237 6.81658 9.90237 7.20711 10.2929L10.5 13.5858L16.7929 7.29289C17.1834 6.90237 17.8166 6.90237 18.2071 7.29289Z"
                        fill="#FDFDFF"
                      />
                    </svg>
                  </span>
                  <span className="checkbox__title">
                    {copy.termsPrefix}{" "}
                    <a
                      className="quote__link"
                      href="/pdf/Third_Party_Liability.pdf"
                      target="_blank"
                      rel="noreferrer"
                    >
                      {copy.termsLink}
                    </a>
                  </span>
                </label>
              </div>

              <div className="quote__btn-group-sentinel" />
              <div className="quote__btn-group quote__btn-group--fixed">
                <div className="coins-info">
                  <picture className="coin-image coins-info__coin">
                    <source
                      srcSet="https://qic.online/web-cdn/qatar/loyalty/images/coin.webp"
                      type="image/webp"
                    />
                    <source
                      srcSet="https://qic.online/web-cdn/qatar/loyalty/images/coin.png"
                      type="image/png"
                    />
                    <img
                      width="28"
                      height="28"
                      src="https://qic.online/web-cdn/qatar/loyalty/images/coin.png"
                      alt=""
                    />
                  </picture>
                  <p className="coins-info__title">
                    {copy.coinsBannerTitle.replace(
                      "{coins}",
                      summary.bonusCoins,
                    )}
                  </p>
                  <p className="coins-info__subtitle">
                    {copy.coinsBannerSubtitle}
                  </p>
                </div>
                <button
                  type="button"
                  className="ds-base-button ds-base-button--large ds-base-button--primary text-medium quote__buy-btn"
                  disabled={!termsAccepted}
                  onClick={handleBuyNow}
                >
                  <span className="ds-base-button__content-inner">
                    {copy.buyNow}
                  </span>
                </button>
                <div className="quote__agree">
                  {copy.paymentTermsPrefix}{" "}
                  <a className="quote__link" href="#" data-test="payterms-link">
                    {copy.paymentTermsLink}
                  </a>
                </div>
              </div>

              <img
                className="quote__payment-choices"
                src="https://static.qic.online/apps/motor-qatar-car/fea7d252/assets/payment-choices-BIIsYEeq.svg"
                alt=""
              />

              <div className="reminder">
                <LockIcon />
                <p className="reminder__text">{copy.sslProtected}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default QuoteStep;
