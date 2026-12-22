import React, { useState } from "react";

const AccordionChevron = ({ open }) => (
  <svg
    width="25"
    height="24"
    viewBox="0 0 25 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`accordion__icon${open ? " open" : ""}`}
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M5.79289 8.29289C6.18342 7.90237 6.81658 7.90237 7.20711 8.29289L12.5 13.5858L17.7929 8.29289C18.1834 7.90237 18.8166 7.90237 19.2071 8.29289C19.5976 8.68342 19.5976 9.31658 19.2071 9.70711L13.2071 15.7071C12.8166 16.0976 12.1834 16.0976 11.7929 15.7071L5.79289 9.70711C5.40237 9.31658 5.40237 8.68342 5.79289 8.29289Z"
      fill="#526C82"
      fillOpacity="0.8"
    />
  </svg>
);

const FlowAccordion = ({
  title,
  children,
  defaultOpen = false,
  divider = false,
  headerExtra = null,
  titleClassName = "quote__title",
  onHeaderClick,
}) => {
  const [open, setOpen] = useState(defaultOpen);

  const handleToggle = () => {
    setOpen((current) => !current);
    onHeaderClick?.();
  };

  return (
    <div className="accordion">
      <button
        type="button"
        className={`accordion__header${open ? " open" : ""}${divider ? " divider" : ""}`}
        data-test="accordion-btn"
        onClick={handleToggle}
      >
        <AccordionChevron open={open} />
        {headerExtra ? (
          headerExtra
        ) : (
          <div className={titleClassName}>{title}</div>
        )}
      </button>
      {open && <div className="accordion__content">{children}</div>}
    </div>
  );
};

export default FlowAccordion;
