import React, { useEffect, useId, useRef, useState } from "react";
import { CheckIcon, QuestionIcon, SelectArrowIcon } from "./FlowIcons";

const FlowSelectDropdown = ({ id, label, name, value, options, onChange, showHelp = false }) => {
  const listboxId = useId();
  const rootRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const [highlightIndex, setHighlightIndex] = useState(() =>
    Math.max(0, options.indexOf(value))
  );

  useEffect(() => {
    if (!isOpen) return undefined;

    const handlePointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        return;
      }

      if (!isOpen) return;

      if (event.key === "ArrowDown") {
        event.preventDefault();
        setHighlightIndex((current) => Math.min(current + 1, options.length - 1));
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setHighlightIndex((current) => Math.max(current - 1, 0));
      } else if (event.key === "Enter") {
        event.preventDefault();
        const selected = options[highlightIndex];
        if (selected) {
          onChange(selected);
          setIsOpen(false);
        }
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [highlightIndex, isOpen, onChange, options]);

  useEffect(() => {
    const index = options.indexOf(value);
    if (index >= 0) setHighlightIndex(index);
  }, [options, value]);

  const toggleOpen = () => {
    setIsOpen((open) => {
      const next = !open;
      if (next) {
        const index = options.indexOf(value);
        setHighlightIndex(index >= 0 ? index : 0);
      }
      return next;
    });
  };

  const handleSelect = (option) => {
    onChange(option);
    setIsOpen(false);
  };

  return (
    <div
      ref={rootRef}
      className={`ds-base-dropdown${isOpen ? " ds-base-dropdown--open" : ""}`}
    >
      <div className="ds-base-select ds-base-select--desktop">
        <div className="ds-base-input">
          <div
            className={`ds-base-input__wrapper${
              value ? " ds-base-input__wrapper--filled" : ""
            }`}
          >
            <button
              type="button"
              id={id}
              className="flow-dropdown__trigger"
              aria-haspopup="listbox"
              aria-expanded={isOpen}
              aria-controls={listboxId}
              onClick={toggleOpen}
            >
              <div className="ds-base-input__inner">
                <span className="ds-base-input__label text-medium">{label}</span>
                <div className="ds-base-input__inner-value ds-base-input__inner">
                  <div className="ds-base-input__inner-value ds-base-input__inner ds-base-input__inner-scroll">
                    <span
                      className="ds-base-input__field ds-base-input__field--default text-medium ds-base-select__input"
                      data-test="InputQC"
                    >
                      {value}
                    </span>
                  </div>
                </div>
              </div>
            </button>
            {name ? <input type="hidden" name={name} value={value} readOnly /> : null}
            <div className="ds-base-input__content-after">
              {showHelp && (
                <div className="question-button" aria-hidden="true">
                  <QuestionIcon />
                </div>
              )}
              <span
                className={`ds-base-select--icon-button${
                  isOpen ? " ds-base-select--icon-button--open" : ""
                }`}
                aria-hidden="true"
              >
                <SelectArrowIcon />
              </span>
            </div>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="ds-base-dropdown__panel">
          <div
            id={listboxId}
            className="ds-base-dropdown__inner"
            role="listbox"
            aria-label={label}
          >
            {options.map((option, index) => {
              const isSelected = option === value;
              const isHighlighted = index === highlightIndex;

              return (
                <button
                  key={`${option}-${index}`}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  className={[
                    "ds-dropdown-option",
                    "text-small-medium",
                    "ds-base-dropdown__option",
                    isSelected ? "ds-dropdown-option--selected" : "",
                    isHighlighted ? "ds-dropdown-option--highlighted" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  data-test={`DropdownOptionQC-${index}`}
                  onMouseEnter={() => setHighlightIndex(index)}
                  onClick={() => handleSelect(option)}
                >
                  <span className="ds-dropdown-option__inner">
                    {option}
                    <div className="ds-dropdown-option__after-text">
                      {isSelected ? (
                        <CheckIcon />
                      ) : (
                        <div className="ds-dropdown-option__icon-placeholder" />
                      )}
                    </div>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default FlowSelectDropdown;
