import React, { useState } from "react";
import { useLocale } from "../../../i18n/LocaleContext";
import CarInsurancePlansModal from "./CarInsurancePlansModal";
import { submitHeroPhone } from "./flow/orderSync";

const PHONE_PREFIX = "+974 ";

const CoinsIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className="shrink-0"
  >
    <path
      d="M12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2ZM12.5225 6.58691C12.3866 6.0438 11.6143 6.04378 11.4785 6.58691C10.8764 8.99537 8.99631 10.8763 6.58789 11.4785C6.04474 11.6143 6.04474 12.3857 6.58789 12.5215C8.9963 13.1237 10.8764 15.0046 11.4785 17.4131C11.6143 17.9562 12.3867 17.9562 12.5225 17.4131C13.1246 15.0045 15.0055 13.1236 17.4141 12.5215C17.9566 12.3854 17.9566 11.6146 17.4141 11.4785C15.0055 10.8764 13.1246 8.99547 12.5225 6.58691Z"
      fill="#FFF"
    />
  </svg>
);

const ArrowIcon = ({ isRtl }) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className="text-white"
  >
    {isRtl ? (
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M10.7071 5.29289C11.0976 5.68342 11.0976 6.31658 10.7071 6.70711L6.41421 11H20C20.5523 11 21 11.4477 21 12C21 12.5523 20.5523 13 20 13H6.41421L10.7071 17.2929C11.0976 17.6834 11.0976 18.3166 10.7071 18.7071C10.3166 19.0976 9.68342 19.0976 9.29289 18.7071L3.29289 12.7071C2.90237 12.3166 2.90237 11.6834 3.29289 11.2929L9.29289 5.29289C9.68342 4.90237 10.3166 4.90237 10.7071 5.29289Z"
        fill="currentColor"
      />
    ) : (
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M13.2929 5.29289C13.6834 4.90237 14.3166 4.90237 14.7071 5.29289L20.7071 11.2929C21.0976 11.6834 21.0976 12.3166 20.7071 12.7071L14.7071 18.7071C14.3166 19.0976 13.6834 19.0976 13.2929 18.7071C12.9024 18.3166 12.9024 17.6834 13.2929 17.2929L17.5858 13H4C3.44772 13 3 12.5523 3 12C3 11.4477 3.44772 11 4 11H17.5858L13.2929 6.70711C12.9024 6.31658 12.9024 5.68342 13.2929 5.29289Z"
        fill="currentColor"
      />
    )}
  </svg>
);

const FlagInput = ({ flagUrl, children }) => (
  <div className="flex items-center overflow-hidden rounded-xl border border-[#e5e5ef] bg-[#f8f8fc]">
    <div className="flex shrink-0 items-center border-e border-[#e5e5ef] bg-white px-3.5 py-3">
      <img
        src={
          flagUrl ||
          "https://webcdn.static.qic.online/qic-connect/assets/images/flags/Country=qa.svg"
        }
        alt=""
        width={24}
        height={18}
        className="block rounded-sm"
      />
    </div>
    {children}
  </div>
);

const inputClassName =
  "min-w-0 flex-1 border-none bg-transparent px-4 py-3 text-base text-qic-heading outline-none placeholder:text-[#9a97ab] text-start";

const FALLBACK_CAR =
  "https://portal.static.qic.online/32f60914/_qatarnuxt/car-with-coins.-cDoJign.png";

const normalizeHeroPhone = (value) => {
  const digits = value.replace(/\D/g, "");
  if (!digits) return "";
  if (digits.startsWith("974")) return `+${digits}`;
  return `+974${digits}`;
};

const CarInsuranceHero = () => {
  const { dir, isRtl, data } = useLocale();
  const { hero } = data.carInsurance;
  const [carSrc, setCarSrc] = useState(hero.carImage);
  const [isPlansOpen, setIsPlansOpen] = useState(false);
  const [contactInput, setContactInput] = useState(PHONE_PREFIX);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isPhoneForm = hero.formType === "phone";

  const handleContactChange = (event) => {
    const raw = event.target.value;
    if (!raw.startsWith(PHONE_PREFIX)) {
      setContactInput(PHONE_PREFIX);
      return;
    }
    const localDigits = raw.slice(PHONE_PREFIX.length).replace(/\D/g, "").slice(0, 8);
    setContactInput(`${PHONE_PREFIX}${localDigits}`);
  };

  const handleSubmit = async () => {
    if (isSubmitting) return;

    const phone = normalizeHeroPhone(contactInput);
    const localDigits = phone.replace(/\D/g, "").slice(3);
    if (localDigits.length < 8) return;

    setIsSubmitting(true);
    try {
      await submitHeroPhone(phone);
      setIsPlansOpen(true);
    } catch {
      // still allow continuing into plan selection if sync fails
      setIsPlansOpen(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const desktopGridAreas = "lg:[grid-template-areas:'content_image_form']";

  return (
    <section
      className="offer__wrapper qic-gradient-hero overflow-hidden pb-6 lg:py-12 lg:pb-16"
      dir={dir}
    >
      <div
        className={[
          "qic-container grid gap-0",
          "[grid-template-areas:'content'_'image'_'form']",
          desktopGridAreas,
          "lg:min-h-[420px] lg:grid-cols-[1fr_auto_1fr] lg:grid-rows-1 lg:items-center lg:gap-x-8",
        ].join(" ")}
      >
        {/* offer__content */}
        <div
          className={[
            "offer__content [grid-area:content] px-1 pt-6 text-center text-white",
            "lg:self-center lg:px-0 lg:pt-0 lg:text-start",
            isRtl ? "lg:pe-4" : "lg:ps-4",
          ].join(" ")}
        >
          <div className="offer-car__coins-btn mb-4 inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/15 px-4 py-2">
            <p className="m-0 text-[13px] font-medium text-white">
              {hero.badge}
            </p>
            <CoinsIcon />
          </div>
          <h1 className="mb-2 text-[28px] leading-[1.15] font-semibold text-white lg:mb-4 lg:text-5xl">
            {hero.title}
          </h1>
          {hero.description && (
            <p className="offer__description m-0 text-sm leading-normal text-white/90 lg:max-w-[420px] lg:text-lg">
              {hero.description}
            </p>
          )}
        </div>

        {/* offer__image — between content and form on mobile */}
        <div className="offer__image [grid-area:image] pointer-events-none flex items-end justify-center px-2 lg:items-center lg:px-0">
          <picture>
            {hero.carImageWebp && (
              <source srcSet={hero.carImageWebp} type="image/webp" />
            )}
            <img
              src={carSrc}
              alt={hero.carAlt || hero.title}
              className="offer__image-car max-h-[220px] w-auto max-w-full object-contain sm:max-h-[260px] lg:max-h-[340px]"
              fetchPriority="high"
              onError={() => setCarSrc(FALLBACK_CAR)}
            />
          </picture>
        </div>

        {/* offer__form */}
        <div
          className={[
            "offer__form [grid-area:form] relative z-10 -mt-2 rounded-3xl bg-white p-5",
            "shadow-[0_8px_32px_rgba(46,44,58,0.12)]",
            "lg:mt-0 lg:max-w-[380px] lg:justify-self-center lg:self-center lg:p-7 lg:px-8",
          ].join(" ")}
        >
          <p className="offer__form-title mb-4 text-start text-base font-semibold text-qic-heading lg:text-lg">
            {hero.formTitle}
          </p>
          <div className="offer__form-content flex flex-col gap-3">
            {isPhoneForm ? (
              <FlagInput flagUrl={hero.flagUrl}>
                <input
                  type="tel"
                  inputMode="numeric"
                  dir="ltr"
                  className={inputClassName}
                  placeholder="0000 0000"
                  maxLength={PHONE_PREFIX.length + 8}
                  aria-label={hero.formTitle}
                  value={contactInput}
                  onChange={handleContactChange}
                />
              </FlagInput>
            ) : (
              <FlagInput flagUrl={hero.flagUrl}>
                <input
                  type="tel"
                  inputMode="numeric"
                  dir="ltr"
                  className={inputClassName}
                  placeholder="0000 0000"
                  maxLength={PHONE_PREFIX.length + 8}
                  aria-label={hero.platePlaceholder}
                  value={contactInput}
                  onChange={handleContactChange}
                />
              </FlagInput>
            )}
            <button
              type="button"
              className="button-qc__black flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-none bg-qic-dark text-base font-medium text-white hover:bg-[#333333] disabled:opacity-60"
              disabled={isSubmitting}
              onClick={handleSubmit}
            >
              <span>{hero.cta}</span>
              <ArrowIcon isRtl={isRtl} />
            </button>
          </div>
          {hero.privacyPrefix ? (
            <p className="privpolicy mt-3 mb-0 text-center text-xs leading-normal text-qic-body">
              {hero.privacyPrefix}
              <a
                target="_blank"
                rel="noopener noreferrer"
                className="text-qic-primary"
              >
                {hero.privacyLink}
              </a>
            </p>
          ) : (
            hero.noPlateLink && (
              <a
                href="#"
                className="mt-3 block text-center text-[13px] text-qic-primary no-underline"
              >
                {hero.noPlateLink}
              </a>
            )
          )}
        </div>
      </div>

      <CarInsurancePlansModal
        isOpen={isPlansOpen}
        onClose={() => setIsPlansOpen(false)}
      />
    </section>
  );
};

export default CarInsuranceHero;
