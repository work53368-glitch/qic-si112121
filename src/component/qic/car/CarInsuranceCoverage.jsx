import React, { useState } from "react";
import { useLocale } from "../../../i18n/LocaleContext";

const CompareArrow = ({ className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="32"
    height="32"
    viewBox="0 0 32 32"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M15.6893 5.93934C16.2751 5.35355 17.2249 5.35355 17.8107 5.93934L26.8107 14.9393C27.3964 15.5251 27.3964 16.4749 26.8107 17.0607L17.8107 26.0607C17.2249 26.6464 16.2751 26.6464 15.6893 26.0607C15.1036 25.4749 15.1036 24.5251 15.6893 23.9393L22.1287 17.5H6.25C5.42157 17.5 4.75 16.8284 4.75 16C4.75 15.1716 5.42157 14.5 6.25 14.5H22.1287L15.6893 8.06066C15.1036 7.47487 15.1036 6.52513 15.6893 5.93934Z"
      fill="#2D2D36"
    />
  </svg>
);

const CoveragePanel = ({ items, visible, isRtl, addOnBadge }) => (
  <div className="covered__content" style={{ display: visible ? undefined : "none" }}>
    {items.map((item) => (
      <div
        key={item.title}
        className={[
          "covered__content-item",
          isRtl ? "covered__content-item--rtl" : "",
        ].join(" ")}
      >
        <div className="covered__content-text">
          <h4>
            {item.title}
            {item.isAddOn && <span>{addOnBadge}</span>}
          </h4>
          <p>{item.description}</p>
        </div>
      </div>
    ))}
  </div>
);

const CarInsuranceCoverage = () => {
  const { dir, isRtl, data } = useLocale();
  const { coverage } = data.carInsurance;
  const [activeTab, setActiveTab] = useState(isRtl ? "tpl" : "comprehensive");

  return (
    <section className="covered section-offset bg-white" dir={dir}>
      <div className="qic-container">
        <h2 className="title title--h3">{coverage.title}</h2>

        <div className="covered__tabs" role="tablist">
          <h3
            role="tab"
            aria-selected={activeTab === "comprehensive"}
            tabIndex={0}
            className={[
              "covered__tabs-item",
              activeTab === "comprehensive" ? "covered__tabs-item--active" : "",
            ].join(" ")}
            onClick={() => setActiveTab("comprehensive")}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setActiveTab("comprehensive");
              }
            }}
          >
            {coverage.tabs.comprehensive}
          </h3>
          <h3
            role="tab"
            aria-selected={activeTab === "tpl"}
            tabIndex={0}
            className={[
              "covered__tabs-item",
              activeTab === "tpl" ? "covered__tabs-item--active" : "",
            ].join(" ")}
            onClick={() => setActiveTab("tpl")}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setActiveTab("tpl");
              }
            }}
          >
            {coverage.tabs.tpl}
          </h3>
        </div>

        <CoveragePanel
          items={coverage.comprehensive}
          visible={activeTab === "comprehensive"}
          isRtl={isRtl}
          addOnBadge={coverage.addOnBadge}
        />
        <CoveragePanel
          items={coverage.tpl}
          visible={activeTab === "tpl"}
          isRtl={isRtl}
          addOnBadge={coverage.addOnBadge}
        />

        <button type="button" className="dc-link-button">
          <span>{coverage.compareLink}</span>
          <CompareArrow className={isRtl ? "scale-x-[-1]" : ""} />
        </button>
      </div>
    </section>
  );
};

export default CarInsuranceCoverage;
