import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import { useLocale } from "../../../i18n/LocaleContext";
import { PLAN_STORAGE_KEY } from "./flow/flowStorage";

const FLOW_PATH = "/car-insurance/flow";

const CloseIcon = () => (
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
      d="M5.29289 5.29289C5.68342 4.90237 6.31658 4.90237 6.70711 5.29289L12 10.5858L17.2929 5.29289C17.6834 4.90237 18.3166 4.90237 18.7071 5.29289C19.0976 5.68342 19.0976 6.31658 18.7071 6.70711L13.4142 12L18.7071 17.2929C19.0976 17.6834 19.0976 18.3166 18.7071 18.7071C18.3166 19.0976 17.6834 19.0976 17.2929 18.7071L12 13.4142L6.70711 18.7071C6.31658 19.0976 5.68342 19.0976 5.29289 18.7071C4.90237 18.3166 4.90237 17.6834 5.29289 17.2929L10.5858 12L5.29289 6.70711C4.90237 6.31658 4.90237 5.68342 5.29289 5.29289Z"
      fill="#858899"
    />
  </svg>
);

const ArrowIcon = ({ isRtl }) => (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    className={isRtl ? "scale-x-[-1]" : ""}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M13.2929 5.29289C13.6834 4.90237 14.3166 4.90237 14.7071 5.29289L20.7071 11.2929C21.0976 11.6834 21.0976 12.3166 20.7071 12.7071L14.7071 18.7071C14.3166 19.0976 13.6834 19.0976 13.2929 18.7071C12.9024 18.3166 12.9024 17.6834 13.2929 17.2929L17.5858 13H4C3.44772 13 3 12.5523 3 12C3 11.4477 3.44772 11 4 11H17.5858L13.2929 6.70711C12.9024 6.31658 12.9024 5.68342 13.2929 5.29289Z"
      fill="#1C1C1C"
    />
  </svg>
);

const WorkshopsIcon = () => (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    className="car-plans__badge-icon"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M4.09202 11.218C4.24842 11.1383 4.47263 11.0734 4.91104 11.0376C5.36113 11.0008 5.94343 11 6.80001 11H17.2C18.0566 11 18.6389 11.0008 19.089 11.0376C19.5274 11.0734 19.7516 11.1383 19.908 11.218C20.2843 11.4097 20.5903 11.7157 20.782 12.092C20.8617 12.2484 20.9266 12.4726 20.9625 12.911C20.9992 13.3611 21 13.9434 21 14.8V17.5C21 18.0126 20.9952 18.1228 20.9808 18.1951C20.9019 18.5918 20.5918 18.9019 20.1951 18.9808C20.1228 18.9952 20.0126 19 19.5 19H19C18.4477 19 18 18.5523 18 18C18 17.1716 17.3284 16.5 16.5 16.5H7.50001C6.67158 16.5 6.00001 17.1716 6.00001 18C6.00001 18.5523 5.55229 19 5.00001 19H4.50001C3.98742 19 3.87716 18.9952 3.80491 18.9808C3.40822 18.9019 3.09813 18.5918 3.01922 18.1951C3.00485 18.1228 3.00001 18.0126 3.00001 17.5V14.8C3.00001 13.9434 3.00078 13.3611 3.03756 12.911C3.07338 12.4726 3.1383 12.2484 3.21799 12.092C3.40974 11.7157 3.7157 11.4097 4.09202 11.218Z"
      fill="#6568F4"
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M8.16137 2.99986L8.30643 3H15.6936L15.8386 2.99986C16.5221 2.99884 17.122 2.99794 17.6565 3.20816C18.1239 3.39198 18.5376 3.6902 18.8598 4.07547C19.2283 4.51608 19.4171 5.08546 19.6323 5.73418L19.678 5.87184L20.5841 8.58993L21.5528 8.10557C22.0468 7.85858 22.6474 8.05881 22.8944 8.55279C23.1414 9.04676 22.9412 9.64744 22.4472 9.89443L21.8498 10.1931C22.1355 10.4831 22.3769 10.8168 22.564 11.184C22.8113 11.6694 22.9099 12.1861 22.9558 12.7482C23 13.2894 23 13.9537 23 14.7587V17.5L23.0001 17.5839C23.0004 17.9646 23.0006 18.2924 22.9424 18.5853C22.7056 19.7753 21.7753 20.7056 20.5853 20.9424C20.2924 21.0006 19.9646 21.0003 19.5839 21L19.5 21H19C17.5135 21 16.2795 19.9189 16.0415 18.5H7.95853C7.72049 19.9189 6.4865 21 5.00001 21H4.50001L4.41613 21C4.03543 21.0003 3.70759 21.0006 3.41473 20.9424C2.22466 20.7056 1.29437 19.7753 1.05765 18.5853C0.999397 18.2924 0.999658 17.9646 0.999961 17.5839L1.00001 17.5L1 14.7587C0.999992 13.9537 0.999982 13.2894 1.0442 12.7482C1.09012 12.1861 1.18869 11.6694 1.43598 11.184C1.62307 10.8168 1.86454 10.4831 2.15019 10.1931L1.55279 9.89443C1.05881 9.64744 0.858589 9.04676 1.10558 8.55279C1.35257 8.05881 1.95324 7.85858 2.44722 8.10557L3.41594 8.58993L4.32197 5.87184L4.3677 5.73418C4.58287 5.08546 4.77171 4.51608 5.14018 4.07547C5.46237 3.6902 5.87612 3.39198 6.3435 3.20816C6.87802 2.99794 7.4779 2.99884 8.16137 2.99986Z"
      fill="#6568F4"
    />
  </svg>
);

const PartsIcon = () => (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    className="car-plans__badge-icon"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M3.33945 17.0002C3.04888 16.4969 2.80702 15.9789 2.61243 15.4515C2.44781 15.0054 2.68009 14.5306 3.03006 14.2087C3.62617 13.6604 3.99971 12.8739 3.99971 12.0002C3.99971 11.1269 3.62651 10.3407 3.0309 9.79241C2.68149 9.47078 2.4496 8.99676 2.61316 8.55091C3.00407 7.48538 3.57654 6.483 4.31693 5.59479C4.6211 5.22988 5.14786 5.19404 5.60115 5.33621C6.3743 5.57871 7.24267 5.50908 7.99971 5.072C8.75675 4.63492 9.25123 3.91772 9.4278 3.12691C9.53132 2.66326 9.82574 2.22499 10.2939 2.14402C11.4333 1.94694 12.5876 1.95234 13.7058 2.14656C14.1737 2.22783 14.4683 2.66568 14.5721 3.1291C14.7491 3.91904 15.2433 4.63532 15.9997 5.072C16.7564 5.50887 17.6243 5.57864 18.3972 5.33656C18.851 5.19442 19.3783 5.23063 19.6823 5.59626C20.0417 6.02845 20.3694 6.49692 20.66 7.00021C20.9505 7.50349 21.1924 8.02153 21.387 8.54887C21.5516 8.99497 21.3193 9.46972 20.9693 9.79163C20.3732 10.3399 19.9997 11.1265 19.9997 12.0002C19.9997 12.8736 20.3729 13.6598 20.9685 14.208C21.3179 14.5296 21.5498 15.0036 21.3863 15.4495C20.9954 16.515 20.4229 17.5174 19.6825 18.4057C19.3783 18.7705 18.8516 18.8064 18.3983 18.6642C17.6251 18.4217 16.7568 18.4913 15.9997 18.9284C15.2426 19.3655 14.7482 20.0827 14.5716 20.8736C14.4681 21.3372 14.1737 21.7754 13.7056 21.8564C12.5662 22.0535 11.4119 22.0481 10.2936 21.8539C9.82571 21.7726 9.53114 21.3348 9.42732 20.8713C9.25033 20.0814 8.75606 19.3651 7.99971 18.9284C7.24302 18.4915 6.37512 18.4217 5.60225 18.6638C5.14846 18.8059 4.62115 18.7697 4.31711 18.4041C3.95772 17.9719 3.63002 17.5035 3.33945 17.0002ZM11.9999 15C13.6568 15 14.9999 13.6569 14.9999 12C14.9999 10.3431 13.6568 9 11.9999 9C10.3431 9 8.99994 10.3431 8.99994 12C8.99994 13.6569 10.3431 15 11.9999 15Z"
      fill="#6568F4"
    />
  </svg>
);

const RepairsIcon = () => (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    className="car-plans__badge-icon"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M1.00002 12C1.00002 5.92487 5.92489 1 12 1C18.0752 1 23 5.92487 23 12C23 18.0751 18.0752 23 12 23C5.92489 23 1.00002 18.0751 1.00002 12ZM17.2071 8.29289C17.5977 8.68342 17.5977 9.31658 17.2071 9.70711L11.2071 15.7071C11.0196 15.8946 10.7652 16 10.5 16C10.2348 16 9.98045 15.8946 9.79292 15.7071L6.79292 12.7071C6.40239 12.3166 6.40239 11.6834 6.79292 11.2929C7.18344 10.9024 7.81661 10.9024 8.20713 11.2929L10.5 13.5858L15.7929 8.29289C16.1834 7.90237 16.8166 7.90237 17.2071 8.29289Z"
      fill="#6568F4"
    />
  </svg>
);

const badgeIcons = {
  workshops: WorkshopsIcon,
  parts: PartsIcon,
  repairs: RepairsIcon,
};

const PlanDescription = ({ text }) => {
  const lines = text.split("\n");

  return (
    <div className="car-plans__item-desc text-small-regular">
      {lines.map((line, index) => (
        <React.Fragment key={line}>
          {index > 0 && <br />}
          {line}
        </React.Fragment>
      ))}
    </div>
  );
};

const PlanCard = ({
  plan,
  variant,
  showBadges,
  badges,
  chooseCta,
  onChoose,
}) => (
  <div className={`car-plans__item car-plans__item--${variant}`}>
    <div className="car-plans__item-main">
      <div className="car-plans__item-content">
        <div className="car-plans__item-label">
          <span
            className={`ds-base-badge ds-base-badge--medium ds-base-badge--rounded ${
              variant === "comprehensive"
                ? "ds-base-badge--success"
                : "ds-base-badge--neutral"
            }`}
          >
            <span className="text-small-medium ds-base-badge__text">
              {plan.label}
            </span>
          </span>
        </div>

        <div className="car-plans__item-title">
          <div className="heading-6">{plan.title}</div>
          <PlanDescription text={plan.description} />
        </div>

        {showBadges && badges?.length > 0 && (
          <div className="car-plans__item-badges">
            {badges.map((badge) => {
              const BadgeIcon = badgeIcons[badge.id];

              return (
                <span
                  key={badge.id}
                  className="ds-base-badge ds-base-badge--neutral ds-base-badge--medium ds-base-badge--rounded"
                >
                  <span className="text-small-medium ds-base-badge__text">
                    {BadgeIcon && <BadgeIcon />}
                    {badge.label}
                  </span>
                </span>
              );
            })}
          </div>
        )}
      </div>

      <picture className="car-plans__item-image">
        <source srcSet={plan.imageWebp} type="image/webp" />
        <img src={plan.imagePng} alt="" loading="lazy" />
      </picture>
    </div>

    <button
      type="button"
      className="ds-base-button ds-base-button--small ds-base-button--primary text-small-medium car-plans__item-button rounded-lg!"
      onClick={() => onChoose(plan.id)}
    >
      {chooseCta}
    </button>
  </div>
);

const CarInsurancePlansModal = ({ isOpen, onClose, onSelectPlan }) => {
  const navigate = useNavigate();
  const { dir, isRtl, data } = useLocale();
  const { plansPopup } = data.carInsurance;

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleEscape = (event) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleChoose = (planId) => {
    sessionStorage.setItem(PLAN_STORAGE_KEY, planId);
    onSelectPlan?.(planId);
    onClose();
    navigate(FLOW_PATH);
  };

  const handleEnterDetails = () => {
    onClose();
    navigate(FLOW_PATH);
  };

  const handleBackdropClick = () => {
    onClose();
  };

  return createPortal(
    <div
      className="ds-modal ds-modal--center car-plans-popup ds-modal--visible"
      dir={dir}
      role="dialog"
      aria-modal="true"
      aria-labelledby="car-plans-popup-title"
    >
      <div
        className="ds-modal__backdrop"
        onClick={handleBackdropClick}
        aria-hidden="true"
      />
      <div className="ds-modal__inner">
        <div className="ds-modal__root">
          <div className="ds-modal__handle" aria-hidden="true" />

          <div className="ds-modal__header">
            <div
              id="car-plans-popup-title"
              className="ds-modal__header-title heading-4"
            >
              {plansPopup.title}
            </div>
            <div className="ds-modal__header-subtitle">
              {plansPopup.subtitle}
            </div>
          </div>

          <div className="ds-modal__content">
            <div className="car-plans__list">
              <PlanCard
                plan={plansPopup.comprehensive}
                variant="comprehensive"
                showBadges
                badges={plansPopup.badges}
                chooseCta={plansPopup.chooseCta}
                onChoose={handleChoose}
              />
              <PlanCard
                plan={plansPopup.tpl}
                variant="tpl"
                chooseCta={plansPopup.chooseCta}
                onChoose={handleChoose}
              />
            </div>
          </div>

          <button
            type="button"
            className="ds-modal__close-btn"
            aria-label={plansPopup.closeCta}
            onClick={onClose}
          >
            <CloseIcon />
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
};

export default CarInsurancePlansModal;
export { PLAN_STORAGE_KEY };
