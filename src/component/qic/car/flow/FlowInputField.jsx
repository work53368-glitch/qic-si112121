import React from "react";
import { QuestionIcon } from "./FlowIcons";

const FlowInputField = ({
  id,
  type = "text",
  label,
  name,
  value,
  onChange,
  showHelp = false,
  inputMode = "text",
  maxLength,
  disabled = false,
  isLtr = false,
}) => (
  <div className="ds-base-input">
    <div
      className={`ds-base-input__wrapper${
        disabled ? " ds-base-input__wrapper--disabled" : ""
      }${value ? " ds-base-input__wrapper--filled" : ""}`}
    >
      {disabled && (
        <div className="ds-base-input__disabled-overlay" style={{ cursor: "not-allowed" }}>
          <div className="ds-base-input__disabled-overlay-inner" />
        </div>
      )}
      <div className="ds-base-input__inner">
        <label className="ds-base-input__label text-medium" htmlFor={id}>
          {label}
        </label>
        <div className="ds-base-input__inner-value ds-base-input__inner">
          <div className="ds-base-input__inner-value ds-base-input__inner ds-base-input__inner-scroll">
            <input
              id={id}
              className={`ds-base-input__field ds-base-input__field--default text-medium${
                isLtr ? " ds-base-input__field--is-ltr" : ""
              }`}
              type={type}
              inputMode={inputMode}
              name={name}
              autoComplete="off"
              placeholder=" "
              maxLength={maxLength}
              value={value}
              disabled={disabled}
              onChange={(event) => onChange(event.target.value)}
              data-testid="input-qc"
              required
            />
          </div>
        </div>
      </div>
      {showHelp && (
        <div className="ds-base-input__content-after">
          <div className="question-button" aria-hidden="true">
            <QuestionIcon />
          </div>
        </div>
      )}
    </div>
  </div>
);

export default FlowInputField;
