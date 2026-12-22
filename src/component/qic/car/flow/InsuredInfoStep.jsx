import React, { useEffect, useMemo, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useLocale } from "../../../../i18n/LocaleContext";
import { getFlowGates, setFlowGate } from "./flowStorage";
import { fetchOrderSummary, syncStep } from "./orderSync";
import { GENDER_OPTIONS } from "./insuredInfoOptions";
import FlowDatePickerField from "./FlowDatePickerField";
import FlowInputField from "./FlowInputField";
import FlowSelectDropdown from "./FlowSelectDropdown";
import FlowSubmitButton from "./FlowSubmitButton";
import { ContinueIcon } from "./FlowIcons";
import { startOfDay } from "./policyDateUtils";

const DEFAULT_INSURED_INFO = {
  qid: "",
  qidExpiryDate: "",
  gender: "Male",
  fullName: "",
  email: "",
  chassisNumber: "",
};

const InsuredInfoStep = () => {
  const navigate = useNavigate();
  const { isRtl, data } = useLocale();
  const copy = data.carInsurance.flow.insuredInfo;
  const calendarCopy = data.carInsurance.flow.policyStartDate;
  const gates = getFlowGates();

  const [form, setForm] = useState({ ...DEFAULT_INSURED_INFO });
  const [qidExpiryError, setQidExpiryError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const today = useMemo(() => startOfDay(new Date()), []);

  useEffect(() => {
    fetchOrderSummary().then((summary) => {
      const moreDetails = summary?.carFlowData?.moreDetails;
      const carDetails = summary?.carFlowData?.carDetails;
      setForm((current) => ({
        ...current,
        qid: moreDetails?.qid ?? current.qid,
        chassisNumber: carDetails?.vin ?? current.chassisNumber,
      }));
    });
  }, []);

  if (!gates.hasPlate) {
    return <Navigate to="/car-insurance/flow/plate-number" replace />;
  }

  const genderOptions = GENDER_OPTIONS.map(
    (option) => copy.genderOptions[option] ?? option,
  );

  const genderValue = copy.genderOptions[form.gender] ?? form.gender;

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    if (field === "qidExpiryDate" && value.trim()) {
      setQidExpiryError("");
    }
  };

  const handleGenderChange = (displayValue) => {
    const matchedKey = GENDER_OPTIONS.find(
      (key) => (copy.genderOptions[key] ?? key) === displayValue,
    );
    updateField("gender", matchedKey ?? displayValue);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.qidExpiryDate.trim()) {
      setQidExpiryError(copy.qidExpiryRequired);
      return;
    }

    if (isSubmitting) return;
    setIsSubmitting(true);
    try {
      await syncStep("insuredInfo", form);
      setFlowGate("hasInsuredInfo", true);
      navigate("/car-insurance/flow/policy-start-date");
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
          <div className="rythm-wrap-section-list">
            <section className="rythm-wrap">
              <p className="insured-info__section-name">
                {copy.personalInfoSection}
              </p>

              <FlowInputField
                id="insured-qid-input"
                label={copy.qidLabel}
                name="civilId"
                value={form.qid}
                onChange={() => {}}
                disabled
              />

              <FlowDatePickerField
                id="qid-expiry-input"
                label={copy.qidExpiryLabel}
                value={form.qidExpiryDate}
                onChange={(value) => updateField("qidExpiryDate", value)}
                required
                error={qidExpiryError}
                showHint
                minDate={today}
                calendarCopy={{
                  ...calendarCopy,
                  openCalendarAria: copy.openQidExpiryCalendarAria,
                }}
              />

              <FlowSelectDropdown
                id="gender-select"
                label={copy.genderLabel}
                value={genderValue}
                options={genderOptions}
                onChange={handleGenderChange}
              />

              <FlowInputField
                id="full-name-input"
                label={copy.fullNameLabel}
                name="fullName"
                value={form.fullName}
                onChange={(value) => updateField("fullName", value)}
              />

              <FlowInputField
                id="email-input"
                label={copy.emailLabel}
                name="email"
                value={form.email}
                onChange={(value) => updateField("email", value)}
                inputMode="email"
                isLtr
                type="email"
              />
            </section>

            <section className="rythm-wrap">
              <p className="insured-info__section-name">{copy.carSection}</p>

              <FlowInputField
                id="chassis-input"
                label={copy.chassisLabel}
                name="vin"
                value={form.chassisNumber}
                onChange={(value) =>
                  updateField("chassisNumber", value.toUpperCase())
                }
                maxLength={17}
                showHelp
              />
            </section>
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

            <div className="reminder">
              <p className="reminder__text">{copy.privacyReminder}</p>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
};

export default InsuredInfoStep;
