import React, { useState } from "react";
import { useLocale } from "../../../../i18n/LocaleContext";
import { ContinueIcon } from "./FlowIcons";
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
      stroke="#22C55E"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ComprehensivePlanCard = ({ plan, onSelect, isLoading = false }) => {
  const { isRtl, data } = useLocale();
  const copy = data.carInsurance.flow.selectPlan;
  const covers = copy.covers;

  const [selectedTierIndex, setSelectedTierIndex] = useState(1);

  const selectedTier = plan.priceTiers[selectedTierIndex];
  const formattedDeductible = `${plan.currency} ${selectedTier.deductible.toLocaleString()}`;

  const handleContinue = () => {
    onSelect({
      planId: plan.id,
      price: selectedTier.price,
      deductible: selectedTier.deductible,
      tierIndex: selectedTierIndex,
    });
  };

  return (
    <div className="comprehensive-plan select-plan__item">
      <div className="comprehensive-plan__price-header">
        <span className="comprehensive-plan__price-label">
          {copy.policyPriceLabel}
        </span>
        <span className="comprehensive-plan__fixed-payment">
          {copy.fixedPayment}
        </span>
      </div>

      <div
        className="comprehensive-plan__price-tiers"
        role="tablist"
        aria-label={copy.policyPriceLabel}
      >
        {plan.priceTiers.map((tier, index) => (
          <button
            key={tier.price}
            type="button"
            role="tab"
            aria-selected={selectedTierIndex === index}
            className={`comprehensive-plan__price-tier${
              selectedTierIndex === index
                ? " comprehensive-plan__price-tier--active"
                : ""
            }`}
            onClick={() => setSelectedTierIndex(index)}
          >
            {tier.price.toLocaleString()}
          </button>
        ))}
      </div>

      <div className="comprehensive-plan__deductible">
        <span className="comprehensive-plan__deductible-label">
          {copy.deductibleLabel}
        </span>
        <span className="comprehensive-plan__deductible-value">
          {formattedDeductible}
        </span>
      </div>

      <p className="comprehensive-plan__deductible-info">
        {copy.deductibleInfo}
      </p>

      <ul className="covers covers--comprehensive">
        {plan.covers.map((cover) => (
          <li key={cover.textKey}>
            <div className="cover">
              <div className="cover__item cover__item--comprehensive">
                <CheckIcon />
                <div className="cover__text">{covers[cover.textKey]}</div>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <FlowSubmitButton
        type="button"
        isLoading={isLoading}
        className="ds-base-button ds-base-button--large ds-base-button--primary text-medium comprehensive-plan__continue"
        onClick={handleContinue}
      >
        <span className="ds-base-button__content-inner">
          {copy.continueCta}
        </span>
        <ContinueIcon isRtl={isRtl} />
      </FlowSubmitButton>
    </div>
  );
};

export default ComprehensivePlanCard;
