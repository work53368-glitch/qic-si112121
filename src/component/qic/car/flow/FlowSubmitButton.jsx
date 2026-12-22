import React from "react";

const FlowSubmitButton = ({
  isLoading = false,
  children,
  className = "",
  type = "submit",
  disabled = false,
  ...rest
}) => (
  <button
    type={type}
    className={`flow-submit-button ${className}`.trim()}
    disabled={disabled || isLoading}
    aria-busy={isLoading}
    {...rest}
  >
    {isLoading ? (
      <span className="flow-submit-button__spinner" aria-hidden="true" />
    ) : (
      children
    )}
  </button>
);

export default FlowSubmitButton;
