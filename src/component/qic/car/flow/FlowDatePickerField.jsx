import React, { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { CalendarIcon, QuestionIcon } from "./FlowIcons";
import PolicyCalendar from "./PolicyCalendar";
import {
  formatPolicyDate,
  parsePolicyDate,
  startOfDay,
} from "./policyDateUtils";

const FlowDatePickerField = ({
  id,
  label,
  value,
  onChange,
  required = false,
  error = "",
  showHint = false,
  disabled = false,
  calendarCopy,
  minDate,
  maxDate,
}) => {
  const today = useMemo(() => startOfDay(new Date()), []);

  const parsedValue = useMemo(() => parsePolicyDate(value), [value]);

  const initialDate = parsedValue ?? today;
  const [isOpen, setIsOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(initialDate);
  const [viewMonth, setViewMonth] = useState(
    () => new Date(initialDate.getFullYear(), initialDate.getMonth(), 1),
  );

  useEffect(() => {
    if (parsedValue) {
      setSelectedDate(parsedValue);
      setViewMonth(new Date(parsedValue.getFullYear(), parsedValue.getMonth(), 1));
    }
  }, [parsedValue]);

  useEffect(() => {
    if (!isOpen || disabled) return undefined;

    const handleEscape = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, disabled]);

  const openPicker = () => {
    if (disabled) return;
    const baseDate = parsedValue ?? today;
    setSelectedDate(baseDate);
    setViewMonth(new Date(baseDate.getFullYear(), baseDate.getMonth(), 1));
    setIsOpen(true);
  };

  const handleSelectDate = (date) => {
    setSelectedDate(date);
    setViewMonth(new Date(date.getFullYear(), date.getMonth(), 1));
    onChange(formatPolicyDate(date));
    setIsOpen(false);
  };

  return (
    <div
      className={`flow-date-picker ds-base-calendar${error ? " flow-date-picker--error" : ""}`}
      dir="ltr"
    >
      <div className="ds-base-input">
        <div
          className={`ds-base-input__wrapper${
            disabled ? " ds-base-input__wrapper--disabled" : ""
          }${value ? " ds-base-input__wrapper--filled" : ""}${
            error ? " ds-base-input__wrapper--error" : ""
          }`}
        >
          {disabled && (
            <div
              className="ds-base-input__disabled-overlay"
              style={{ cursor: "not-allowed" }}
            >
              <div className="ds-base-input__disabled-overlay-inner" />
            </div>
          )}
          <div className="ds-base-input__inner">
            <label className="ds-base-input__label text-medium" htmlFor={id}>
              {label}
              {required && <span className="flow-date-picker__required"> *</span>}
            </label>
            <div className="ds-base-input__inner-value ds-base-input__inner">
              <div className="ds-base-input__inner-value ds-base-input__inner ds-base-input__inner-scroll">
                <input
                  id={id}
                  className="ds-base-input__field ds-base-input__field--default text-medium ds-base-input__field--is-ltr"
                  type="text"
                  name={id}
                  autoComplete="off"
                  placeholder=" "
                  value={value}
                  readOnly
                  disabled={disabled}
                  required={required}
                  onClick={openPicker}
                  onKeyDown={(event) => {
                    if (disabled) return;
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      openPicker();
                    }
                  }}
                  aria-invalid={Boolean(error)}
                  aria-expanded={isOpen}
                  aria-haspopup="dialog"
                />
              </div>
            </div>
          </div>
          <div className="ds-base-input__content-after">
            {showHint && (
              <div className="question-button insured-info__date-hint" aria-hidden="true">
                <QuestionIcon />
              </div>
            )}
            <button
              type="button"
              className="flow-date-picker__calendar-btn"
              onClick={openPicker}
              disabled={disabled}
              aria-label={calendarCopy.openCalendarAria}
            >
              <CalendarIcon />
            </button>
          </div>
        </div>
      </div>

      {error && <p className="flow-date-picker__error">{error}</p>}

      {isOpen &&
        !disabled &&
        createPortal(
          <>
            <button
              type="button"
              className="flow-date-picker__backdrop"
              aria-label="Close calendar"
              onClick={() => setIsOpen(false)}
            />
            <div
              className="flow-date-picker__popover"
              role="dialog"
              aria-label={label}
              aria-modal="true"
            >
              <PolicyCalendar
                selectedDate={selectedDate}
                viewMonth={viewMonth}
                onSelect={handleSelectDate}
                onMonthChange={setViewMonth}
                weekdays={calendarCopy.weekdays}
                months={calendarCopy.months}
                prevMonthAria={calendarCopy.prevMonthAria}
                nextMonthAria={calendarCopy.nextMonthAria}
                minDate={minDate}
                maxDate={maxDate}
              />
            </div>
          </>,
          document.body,
        )}
    </div>
  );
};

export default FlowDatePickerField;
