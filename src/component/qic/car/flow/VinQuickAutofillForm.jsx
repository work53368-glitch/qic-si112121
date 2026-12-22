import React from "react";
import { useLocale } from "../../../../i18n/LocaleContext";
import { ContinueIcon, QuestionIcon } from "./FlowIcons";

const VinQuickAutofillForm = ({ vin, onVinChange, onContinue, error }) => {
  const { isRtl, data } = useLocale();
  const { carDetails } = data.carInsurance.flow;

  const handleSubmit = (event) => {
    event.preventDefault();
    onContinue();
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="rythm-wrap-section-list">
        <section className="rythm-wrap">
          <p className="vin-form__description">{carDetails.vinDescription}</p>
          <div className="ds-base-input">
            <div className="ds-base-input__wrapper">
              <div className="ds-base-input__inner">
                <label className="ds-base-input__label text-medium" htmlFor="vin-input">
                  {carDetails.vinLabel}
                </label>
                <div className="ds-base-input__inner-value ds-base-input__inner">
                  <div className="ds-base-input__inner-value ds-base-input__inner ds-base-input__inner-scroll">
                    <input
                      id="vin-input"
                      className="ds-base-input__field ds-base-input__field--default text-medium"
                      type="text"
                      inputMode="text"
                      name="vin"
                      autoComplete="off"
                      placeholder=" "
                      maxLength={17}
                      value={vin}
                      onChange={(event) => onVinChange(event.target.value.toUpperCase())}
                      data-test="vin-input"
                    />
                  </div>
                </div>
              </div>
              <div className="ds-base-input__content-after">
                <div className="question-button" aria-hidden="true">
                  <QuestionIcon />
                </div>
              </div>
            </div>
          </div>
          {error && <p className="flow-form__error">{error}</p>}
        </section>

        <section className="rythm-wrap">
          <button
            type="submit"
            className="ds-base-button ds-base-button--large ds-base-button--primary text-medium flow-form__continue"
          >
            <span className="ds-base-button__content-inner">{carDetails.continueCta}</span>
            <ContinueIcon isRtl={isRtl} />
          </button>
        </section>
      </div>
    </form>
  );
};

export default VinQuickAutofillForm;
