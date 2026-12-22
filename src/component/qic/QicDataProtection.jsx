import React from "react";
import { useLocale } from "../../i18n/LocaleContext";

const QicDataProtection = () => {
  const { dir, data } = useLocale();
  const dp = data.dataProtection;

  return (
    <section className="qic-domain section-offset bg-qic-bg-light" dir={dir}>
      <div className="qic-container">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="order-2 lg:order-1">
            <h2 className="mb-3 text-xl font-semibold text-qic-heading lg:mb-4 lg:text-3xl">
              {dp.title}
            </h2>
            <p className="mb-6 text-sm leading-relaxed text-qic-body lg:text-base">
              {dp.text}{" "}
              <a href="#" className="text-qic-primary hover:underline">
                {dp.reportLink}
              </a>{" "}
              {dp.textAfter}
            </p>

            <div className="space-y-4">
              <div>
                <h3 className="mb-1 text-base font-semibold text-qic-heading lg:text-lg">
                  {dp.emailTitle}
                </h3>
                <p className="text-xs text-qic-body lg:text-sm">{dp.emailDomains}</p>
              </div>
              <div>
                <h3 className="mb-1 text-base font-semibold text-qic-heading lg:text-lg">
                  {dp.hotlineTitle}
                </h3>
                <p className="text-lg font-semibold text-qic-primary lg:text-xl">
                  {dp.hotlineNumber}
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {dp.hotlineButtons.map((label) => (
                    <button key={label} type="button" className="qic-btn-outline px-3 py-2 text-xs">
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="order-1 flex justify-center lg:order-2">
            <img
              src={dp.image}
              alt="data protection"
              className="w-full max-w-xs object-contain lg:max-w-sm"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default QicDataProtection;
