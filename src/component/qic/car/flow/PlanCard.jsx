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

const PlanCard = ({ plan, onSelect, isLoading = false }) => {
  const { data } = useLocale();

  const copy = data.carInsurance.flow.selectPlan;
  const planTitles = copy.planTitles;
  const covers = copy.covers;

  const title = planTitles[plan.titleKey] ?? plan.titleKey;
  const formattedPrice = `${plan.currency} ${plan.price.toLocaleString()}`;

  return (
    <div className="select-plan__item">
      {plan.bonusCoins > 0 && (
        <div className="bonuses-balance plan-bonus" data-variant="default">
          <span className="bonuses-balance__text">
            <span className="bonuses-balance__prefix">+</span>
            {plan.bonusCoins}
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
        <div className="price">
          <div className="price__primary-wrapper">
            <div className="price__primary">{formattedPrice}</div>
          </div>
        </div>
        {plan.fixedPrice && (
          <div className="select-plan__fixed-price">{copy.fixedPrice}</div>
        )}
      </div>

      <FlowSubmitButton
        type="button"
        isLoading={isLoading}
        className="ds-base-button ds-base-button--medium ds-base-button--primary text-medium select-plan__select-btn"
        onClick={() => onSelect(plan.id)}
      >
        <span className="ds-base-button__content-inner">{copy.selectCta}</span>
      </FlowSubmitButton>

      <ul className="covers">
        {plan.covers.map((cover) => (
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
    </div>
  );
};

export default PlanCard;
