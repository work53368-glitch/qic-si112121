import React, { useMemo } from "react";
import {
  buildCalendarCells,
  isAfterDay,
  isBeforeDay,
  isSameDay,
  startOfDay,
} from "./policyDateUtils";

const PrevMonthIcon = () => (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M15.7071 5.29289C16.0976 5.68342 16.0976 6.31658 15.7071 6.70711L10.4142 12L15.7071 17.2929C16.0976 17.6834 16.0976 18.3166 15.7071 18.7071C15.3166 19.0976 14.6834 19.0976 14.2929 18.7071L8.29289 12.7071C7.90237 12.3166 7.90237 11.6834 8.29289 11.2929L14.2929 5.29289C14.6834 4.90237 15.3166 4.90237 15.7071 5.29289Z"
      fill="#1C1C1C"
    />
  </svg>
);

const NextMonthIcon = () => (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M8.2929 5.29289C8.68342 4.90237 9.31658 4.90237 9.70711 5.29289L15.7071 11.2929C16.0976 11.6834 16.0976 12.3166 15.7071 12.7071L9.70711 18.7071C9.31658 19.0976 8.68342 19.0976 8.29289 18.7071C7.90237 18.3166 7.90237 17.6834 8.29289 17.2929L13.5858 12L8.2929 6.70711C7.90237 6.31658 7.90237 5.68342 8.2929 5.29289Z"
      fill="#1C1C1C"
    />
  </svg>
);

const toDayKey = (date) =>
  `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;

const isMonthAtOrBefore = (viewMonth, boundary) =>
  viewMonth.getFullYear() < boundary.getFullYear() ||
  (viewMonth.getFullYear() === boundary.getFullYear() &&
    viewMonth.getMonth() <= boundary.getMonth());

const isMonthAtOrAfter = (viewMonth, boundary) =>
  viewMonth.getFullYear() > boundary.getFullYear() ||
  (viewMonth.getFullYear() === boundary.getFullYear() &&
    viewMonth.getMonth() >= boundary.getMonth());

const PolicyCalendar = ({
  selectedDate,
  viewMonth,
  onSelect,
  onMonthChange,
  weekdays,
  months,
  prevMonthAria,
  nextMonthAria,
  minDate,
  maxDate = null,
}) => {
  const today = useMemo(() => startOfDay(new Date()), []);
  const effectiveMinDate = useMemo(() => {
    if (minDate) return startOfDay(minDate);
    if (maxDate) return startOfDay(new Date(1900, 0, 1));
    return today;
  }, [minDate, maxDate, today]);

  const effectiveMaxDate = useMemo(
    () => (maxDate ? startOfDay(maxDate) : null),
    [maxDate],
  );

  const minYear = effectiveMinDate.getFullYear();
  const maxYear = effectiveMaxDate
    ? effectiveMaxDate.getFullYear()
    : today.getFullYear() + 10;

  const yearOptions = useMemo(() => {
    const years = [];
    for (let year = minYear; year <= maxYear; year += 1) {
      years.push(year);
    }
    return years;
  }, [minYear, maxYear]);

  const cells = useMemo(
    () => buildCalendarCells(viewMonth.getFullYear(), viewMonth.getMonth()),
    [viewMonth],
  );

  const minMonthBoundary = useMemo(
    () => new Date(effectiveMinDate.getFullYear(), effectiveMinDate.getMonth(), 1),
    [effectiveMinDate],
  );

  const maxMonthBoundary = useMemo(
    () =>
      effectiveMaxDate
        ? new Date(effectiveMaxDate.getFullYear(), effectiveMaxDate.getMonth(), 1)
        : null,
    [effectiveMaxDate],
  );

  const canGoPrev = !isMonthAtOrBefore(viewMonth, minMonthBoundary);

  const canGoNext =
    !maxMonthBoundary || !isMonthAtOrAfter(viewMonth, maxMonthBoundary);

  const handlePrevMonth = () => {
    if (!canGoPrev) return;
    onMonthChange(new Date(viewMonth.getFullYear(), viewMonth.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    if (!canGoNext) return;
    onMonthChange(new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, 1));
  };

  const handleMonthSelect = (event) => {
    const month = Number(event.target.value);
    onMonthChange(new Date(viewMonth.getFullYear(), month, 1));
  };

  const handleYearSelect = (event) => {
    const year = Number(event.target.value);
    onMonthChange(new Date(year, viewMonth.getMonth(), 1));
  };

  const isDayDisabled = (date) => {
    if (isBeforeDay(date, effectiveMinDate)) return true;
    if (effectiveMaxDate && isAfterDay(date, effectiveMaxDate)) return true;
    return false;
  };

  return (
    <div className="ds-base-calendar calendar policy-calendar" dir="ltr" data-test="calendar">
      <div className="policy-calendar__menu">
        <div className="policy-calendar__header">
          <button
            type="button"
            className={`policy-calendar__nav${canGoPrev ? "" : " policy-calendar__nav--disabled"}`}
            onClick={handlePrevMonth}
            disabled={!canGoPrev}
            aria-label={prevMonthAria}
          >
            <PrevMonthIcon />
          </button>

          <div className="policy-calendar__month-year">
            <select
              className="policy-calendar__month-year-pill policy-calendar__month-year-select"
              value={viewMonth.getMonth()}
              onChange={handleMonthSelect}
              aria-label="Month"
            >
              {months.map((monthLabel, index) => (
                <option key={monthLabel} value={index}>
                  {monthLabel}
                </option>
              ))}
            </select>
            <select
              className="policy-calendar__month-year-pill policy-calendar__month-year-select"
              value={viewMonth.getFullYear()}
              onChange={handleYearSelect}
              aria-label="Year"
            >
              {yearOptions.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            className={`policy-calendar__nav${canGoNext ? "" : " policy-calendar__nav--disabled"}`}
            onClick={handleNextMonth}
            disabled={!canGoNext}
            aria-label={nextMonthAria}
          >
            <NextMonthIcon />
          </button>
        </div>

        <div className="policy-calendar__weekdays">
          {weekdays.map((weekday) => (
            <div key={weekday} className="policy-calendar__weekday">
              {weekday}
            </div>
          ))}
        </div>

        <div className="policy-calendar__grid">
          {cells.map((date, index) => {
            if (!date) {
              return (
                <div
                  key={`empty-${index}`}
                  className="policy-calendar__day policy-calendar__day--empty"
                />
              );
            }

            const isDisabled = isDayDisabled(date);
            const isSelected = isSameDay(date, selectedDate);

            return (
              <button
                key={toDayKey(date)}
                type="button"
                className={`policy-calendar__day${
                  isDisabled ? " policy-calendar__day--disabled" : ""
                }${isSelected ? " policy-calendar__day--selected" : ""}`}
                disabled={isDisabled}
                onClick={() => onSelect(date)}
                aria-pressed={isSelected}
              >
                <span className="ds-base-calendar-menu-day text-regular">{date.getDate()}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default PolicyCalendar;
