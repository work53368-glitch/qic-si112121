import React from "react";
import { useLocale } from "../../../../i18n/LocaleContext";
import FlowSubmitButton from "./FlowSubmitButton";

const CheckIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M20 6L9 17L4 12"
      stroke="#6568F4"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ComprehensiveOverviewCard = ({ plan, onSelect, isLoading = false }) => {
  const { data } = useLocale();
  const copy = data.carInsurance.flow.selectPlan;
  const planTitles = copy.planTitles;
  const covers = copy.covers;
  const overview = plan.overview;

  const title = planTitles[plan.titleKey] ?? plan.titleKey;
  const monthlyAmount = `${plan.currency} ${overview.monthlyPrice.toLocaleString()}`;
  const annualAmount = `${plan.currency} ${overview.annualPrice.toLocaleString()}`;

  return (
    <div className="select-plan__item select-plan__item--overview">
      {overview.customersChoice && (
        <div className="select-plan__customers-choice">{copy.customersChoice}</div>
      )}

      {overview.bonusCoins > 0 && (
        <div className="bonuses-balance plan-bonus" data-variant="default">
          <span className="bonuses-balance__text">
            <span className="bonuses-balance__prefix">+</span>
            {overview.bonusCoins}
          </span>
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
              width="24"
              height="24"
              src="https://qic.online/web-cdn/qatar/loyalty/images/coin.png"
              alt=""
            />
          </picture>
        </div>
      )}

      <div className="select-plan__header">
        <div className="select-plan__title">{title}</div>
        <div className="select-plan__monthly-price">
          {copy.monthlyPrice.replace("{amount}", monthlyAmount)}
        </div>
        <div className="select-plan__one-time-price">
          {copy.oneTimePayment.replace("{amount}", annualAmount)}
        </div>
      </div>

      <FlowSubmitButton
        type="button"
        isLoading={isLoading}
        className="ds-base-button ds-base-button--medium ds-base-button--primary text-medium select-plan__select-btn"
        onClick={onSelect}
      >
        <span className="ds-base-button__content-inner">{copy.selectCta}</span>
      </FlowSubmitButton>

      <ul className="covers">
        {overview.covers.map((cover) => (
          <li key={cover.textKey}>
            <div className="cover">
              <div className="cover__item">
                <CheckIcon />
                <div className="cover__text">{covers[cover.textKey]}</div>
                {cover.isAddon && (
                  <div className="gift-badge gift-badge_secondary">
                    {copy.addonBadge}
                  </div>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>

      <button type="button" className="select-plan__learn-more">
        {copy.learnMore}
      </button>
    </div>
  );
};

export default ComprehensiveOverviewCard;
