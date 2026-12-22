import React, { useMemo, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useLocale } from "../../../../i18n/LocaleContext";
import { ContinueIcon } from "./FlowIcons";
import PolicyCalendar from "./PolicyCalendar";
import FlowSubmitButton from "./FlowSubmitButton";
import { getFlowGates, setFlowGate } from "./flowStorage";
import { syncStep } from "./orderSync";
import {
  addYearsMinusOneDay,
  formatPolicyDate,
  startOfDay,
  toISODate,
} from "./policyDateUtils";

const PolicyStartDateStep = () => {
  const navigate = useNavigate();
  const { isRtl, data } = useLocale();
  const copy = data.carInsurance.flow.policyStartDate;
  const gates = getFlowGates();

  const today = useMemo(() => startOfDay(new Date()), []);

  const [selectedDate, setSelectedDate] = useState(today);
  const [viewMonth, setViewMonth] = useState(
    () => new Date(today.getFullYear(), today.getMonth(), 1),
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!gates.hasInsuredInfo) {
    return <Navigate to="/car-insurance/flow/insured-info" replace />;
  }

  const validityEndDate = addYearsMinusOneDay(selectedDate);
  const validityText = copy.validityUntil.replace(
    "{date}",
    formatPolicyDate(validityEndDate),
  );

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    try {
      await syncStep("policyStartDate", { startDate: toISODate(selectedDate) });
      setFlowGate("hasPolicyDate", true);
      navigate("/car-insurance/flow/quote");
    } catch {
      setIsSubmitting(false);
    }
  };

  const handleSelectDate = (date) => {
    setSelectedDate(date);
    setViewMonth(new Date(date.getFullYear(), date.getMonth(), 1));
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="flow-card">
        <header className="flow-card-section">
          <h1 className="flow-card__title">{copy.title}</h1>
        </header>
        <div className="flow-card__content flow-card-section">
          <PolicyCalendar
            selectedDate={selectedDate}
            viewMonth={viewMonth}
            onSelect={handleSelectDate}
            onMonthChange={setViewMonth}
            weekdays={copy.weekdays}
            months={copy.months}
            prevMonthAria={copy.prevMonthAria}
            nextMonthAria={copy.nextMonthAria}
            minDate={today}
          />
        </div>
        <div className="flow-card__controls flow-card-section">
          <div className="description-wrapper">
            <p className="description-wrapper__text">{validityText}</p>
          </div>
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
    </form>
  );
};

export default PolicyStartDateStep;
