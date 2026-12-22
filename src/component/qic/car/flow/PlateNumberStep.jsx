import React, { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useLocale } from "../../../../i18n/LocaleContext";
import { ContinueIcon } from "./FlowIcons";
import { getFlowGates, setFlowGate } from "./flowStorage";
import FlowSubmitButton from "./FlowSubmitButton";
import { syncStep } from "./orderSync";

const QatarPlateField = ({ id, label, value, onChange }) => (
  <div className="plate-number-field">
    <div className="plate-number-field__badge" aria-hidden="true">
      <img src="/qatar.svg" className="h-12" />
    </div>
    <div className="ds-base-input plate-number-field__input">
      <div
        className={`ds-base-input__wrapper${
          value ? " ds-base-input__wrapper--filled" : ""
        }`}
      >
        <div className="ds-base-input__inner">
          <label className="ds-base-input__label text-medium" htmlFor={id}>
            {label}
          </label>
          <div className="ds-base-input__inner-value ds-base-input__inner">
            <div className="ds-base-input__inner-value ds-base-input__inner ds-base-input__inner-scroll">
              <input
                id={id}
                className="ds-base-input__field ds-base-input__field--default text-medium plate-number"
                type="text"
                inputMode="numeric"
                name="plateNumber"
                autoComplete="off"
                placeholder=" "
                value={value}
                onChange={(event) =>
                  onChange(event.target.value.replace(/\D/g, ""))
                }
                data-testid="input-qc"
                data-test="plate-number"
                required
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const PlateNumberStep = () => {
  const navigate = useNavigate();
  const { isRtl, data } = useLocale();
  const copy = data.carInsurance.flow.plateNumber;
  const gates = getFlowGates();

  const [plateNumber, setPlateNumber] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!gates.hasPlan) {
    return <Navigate to="/car-insurance/flow/plans" replace />;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    try {
      await syncStep("plateNumber", { plateNumber });
      setFlowGate("hasPlate", true);
      navigate("/car-insurance/flow/insured-info");
    } catch {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="flow-card">
        <header className="flow-card-section">
          <h1 className="flow-card__title">{copy.title}</h1>
        </header>
        <div className="flow-card__content flow-card-section">
          <div className="rythm-wrap">
            <QatarPlateField
              id="plate-number-input"
              label={copy.plateLabel}
              value={plateNumber}
              onChange={setPlateNumber}
            />
          </div>
        </div>
        <div className="flow-card__controls flow-card-section">
          <div className="rythm-wrap">
            <FlowSubmitButton
              isLoading={isSubmitting}
              className="ds-base-button ds-base-button--large ds-base-button--primary text-medium flow-card__continue-btn"
            >
              <span className="ds-base-button__content-inner">
                {copy.continueCta}
              </span>
              <ContinueIcon isRtl={isRtl} />
            </FlowSubmitButton>
          </div>
        </div>
      </div>
    </form>
  );
};

export default PlateNumberStep;
