import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useLocale } from "../../../../i18n/LocaleContext";
import { QicLogo } from "../../QicNavIcons";
import FlowProgressBar from "./FlowProgressBar";
import { getFlowProgressPercent } from "./flowProgress";
import { BackIcon, HelpIcon } from "./FlowIcons";

const FlowWidget = ({
  onBack,
  children,
  contentClassName = "",
}) => {
  const { pathname } = useLocation();
  const { isRtl, data } = useLocale();
  const { flow } = data.carInsurance;
  const percent = getFlowProgressPercent(pathname);

  return (
    <div className="flow-widget">
      <div className="flow-widget__top">
        <div className="flow-widget__header">
          <div className="flow-widget__header-top">
            <button
              type="button"
              className="flow-widget__header-return"
              onClick={onBack}
              aria-label={flow.backAriaLabel}
            >
              <BackIcon isRtl={isRtl} />
            </button>
            <Link to="/car-insurance" className="flow__logo">
              <QicLogo />
            </Link>
          </div>
          <FlowProgressBar percent={percent} />
        </div>
        <div className={`flow-widget__content${contentClassName ? ` ${contentClassName}` : ""}`}>
          {children}
        </div>
      </div>
      <div className="flow-widget__bottom">
        <button type="button" className="footer-widget__help-popup__btn">
          <HelpIcon />
          {flow.helpCta}
        </button>
      </div>
    </div>
  );
};

export default FlowWidget;
