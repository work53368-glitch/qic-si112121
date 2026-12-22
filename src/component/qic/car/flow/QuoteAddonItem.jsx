import React from "react";
import FlowAccordion from "./FlowAccordion";

const QuoteAddonItem = ({ title, description, price, currency, checked, onToggle }) => {
  const handleToggleChange = (event) => {
    event.stopPropagation();
    onToggle(event.target.checked);
  };

  const headerExtra = (
    <div className="quote-addon__header">
      <div className="quote-addon__title">{title}</div>
      <div className="quote-addon__selector">
        <div className="quote-addon__price">
          +{currency} {price}
        </div>
        <label
          className="ds-base-toggle ds-base-toggle--medium"
          onClick={(event) => event.stopPropagation()}
        >
          <input
            type="checkbox"
            className="ds-base-toggle__input"
            checked={checked}
            onChange={handleToggleChange}
          />
          <span className="ds-base-toggle__slider" />
        </label>
      </div>
    </div>
  );

  return (
    <div className="quote-addon__wrapper">
      <FlowAccordion defaultOpen={false} headerExtra={headerExtra}>
        <div className="quote__content">{description}</div>
      </FlowAccordion>
    </div>
  );
};

export default QuoteAddonItem;
