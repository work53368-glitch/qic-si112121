import React, { useEffect, useMemo, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useLocale } from "../../../../i18n/LocaleContext";
import { getFlowGates, setFlowGate } from "./flowStorage";
import { fetchOrderSummary, syncStep } from "./orderSync";
import {
  REGISTRATION_YEAR_OPTIONS,
  VEHICLE_TYPE_OPTIONS,
} from "./moreDetailsOptions";
import DetailsCarSummary from "./DetailsCarSummary";
import FlowDatePickerField from "./FlowDatePickerField";
import FlowInputField from "./FlowInputField";
import FlowSelectDropdown from "./FlowSelectDropdown";
import FlowSubmitButton from "./FlowSubmitButton";
import { ContinueIcon } from "./FlowIcons";
import { startOfDay } from "./policyDateUtils";

const DEFAULT_MORE_DETAILS = {
  vehicleType: "Saloon",
  firstRegistrationYear: "2026",
  qid: "",
  dateOfBirth: "",
};

const MoreDetailsStep = () => {
  const navigate = useNavigate();
  const { isRtl, data } = useLocale();
  const copy = data.carInsurance.flow.moreDetails;
  const calendarCopy = data.carInsurance.flow.policyStartDate;
  const gates = getFlowGates();

  const [carDetails, setCarDetails] = useState(null);
  const [vin, setVin] = useState("");
  const [form, setForm] = useState({ ...DEFAULT_MORE_DETAILS });
  const [dobError, setDobError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const today = useMemo(() => startOfDay(new Date()), []);

  useEffect(() => {
    fetchOrderSummary().then((summary) => {
      const details = summary?.carFlowData?.carDetails;
      if (details) {
        setCarDetails(details);
        setVin(details.vin ?? "");
        if (
          details.modelYear &&
          REGISTRATION_YEAR_OPTIONS.includes(String(details.modelYear))
        ) {
          setForm((current) => ({
            ...current,
            firstRegistrationYear: String(details.modelYear),
          }));
        }
      }
    });
  }, []);

  if (!gates.hasCarDetails) {
    return <Navigate to="/car-insurance/flow" replace />;
  }

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    if (field === "dateOfBirth" && value.trim()) {
      setDobError("");
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    if (!form.dateOfBirth.trim()) {
      setDobError(copy.dateOfBirthRequired);
      return;
    }

    setIsSubmitting(true);
    try {
      await syncStep("moreDetails", form);
      setFlowGate("hasMoreDetails", true);
      navigate("/car-insurance/flow/plans");
    } catch {
      setIsSubmitting(false);
    }
  };

  const isDobDisabled = !form.qid.trim();

  return (
    <div className="flow-card">
      <header className="flow-card-section">
        <h1 className="flow-card__title">{copy.title}</h1>
      </header>
      <div className="flow-card__content flow-card-section">
        <form onSubmit={handleSubmit}>
          <div className="more-details rythm-wrap-section-list">
            {carDetails && (
              <DetailsCarSummary carDetails={carDetails} vin={vin} />
            )}

            <div className="rythm-wrap">
              <FlowSelectDropdown
                id="vehicle-type-select"
                label={copy.vehicleType}
                value={form.vehicleType}
                options={VEHICLE_TYPE_OPTIONS}
                onChange={(value) => updateField("vehicleType", value)}
              />
            </div>

            <div className="rythm-wrap">
              <FlowSelectDropdown
                id="registration-year-select"
                label={copy.firstRegistrationYear}
                value={form.firstRegistrationYear}
                options={REGISTRATION_YEAR_OPTIONS}
                onChange={(value) =>
                  updateField("firstRegistrationYear", value)
                }
                showHelp
              />
            </div>

            <div className="rythm-wrap">
              <FlowInputField
                id="qid-input"
                label={copy.qidLabel}
                name="qid"
                value={form.qid}
                onChange={(value) =>
                  updateField("qid", value.replace(/\D/g, ""))
                }
                inputMode="numeric"
                maxLength={11}
                showHelp
                required
              />
            </div>

            <div className="rythm-wrap">
              <FlowDatePickerField
                id="dob-input"
                label={copy.dateOfBirthLabel}
                value={form.dateOfBirth}
                onChange={(value) => updateField("dateOfBirth", value)}
                disabled={isDobDisabled}
                maxDate={today}
                required
                error={dobError}
                calendarCopy={{
                  ...calendarCopy,
                  openCalendarAria: copy.openDateOfBirthCalendarAria,
                }}
              />
            </div>

            <FlowSubmitButton
              isLoading={isSubmitting}
              className="ds-base-button ds-base-button--large ds-base-button--primary text-medium more-details__button"
            >
              <span className="ds-base-button__content-inner">
                {copy.continueCta}
              </span>
              <ContinueIcon isRtl={isRtl} />
            </FlowSubmitButton>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MoreDetailsStep;
