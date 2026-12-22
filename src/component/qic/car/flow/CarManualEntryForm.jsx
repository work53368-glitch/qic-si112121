import React from "react";
import { useLocale } from "../../../../i18n/LocaleContext";
import { ContinueIcon } from "./FlowIcons";
import { CAR_MAKE_OPTIONS } from "./carMakeOptions";
import FlowInputField from "./FlowInputField";
import FlowSelectDropdown from "./FlowSelectDropdown";
import FlowSubmitButton from "./FlowSubmitButton";

const CarManualEntryForm = ({
  carDetails,
  onChange,
  onContinue,
  isSubmitting = false,
}) => {
  const { isRtl, data } = useLocale();
  const copy = data.carInsurance.flow.carDetails;
  const { fields } = copy;

  const handleSubmit = (event) => {
    event.preventDefault();
    onContinue();
  };

  const updateField = (field, value) => {
    onChange({ ...carDetails, [field]: value });
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="rythm-wrap-section-list">
        <section className="rythm-wrap flow-manual-fields">
          <FlowSelectDropdown
            id="make-select"
            label={fields.make}
            name="makeName"
            value={carDetails.make}
            options={CAR_MAKE_OPTIONS}
            onChange={(value) => updateField("make", value)}
          />
          <FlowInputField
            id="model-input"
            label={fields.model}
            name="modelName"
            value={carDetails.model}
            onChange={(value) => updateField("model", value)}
          />
          <FlowInputField
            id="year-input"
            label={fields.modelYear}
            name="modelYear"
            value={carDetails.modelYear}
            onChange={(value) => updateField("modelYear", value)}
            inputMode="numeric"
            maxLength={4}
          />
          <FlowInputField
            id="seats-input"
            label={fields.seats}
            name="seatsName"
            value={carDetails.seats}
            onChange={(value) => updateField("seats", value)}
            inputMode="numeric"
            maxLength={2}
            showHelp
          />
          <FlowInputField
            id="cylinders-input"
            label={fields.cylinders}
            name="cylindersName"
            value={carDetails.cylinders}
            onChange={(value) => updateField("cylinders", value)}
            inputMode="numeric"
            maxLength={2}
            showHelp
          />
        </section>

        <section className="rythm-wrap">
          <FlowSubmitButton
            isLoading={isSubmitting}
            className="ds-base-button ds-base-button--large ds-base-button--primary text-medium flow-form__continue"
          >
            <span className="ds-base-button__content-inner">
              {copy.continueCta}
            </span>
            <ContinueIcon isRtl={isRtl} />
          </FlowSubmitButton>
        </section>
      </div>
    </form>
  );
};

export default CarManualEntryForm;
