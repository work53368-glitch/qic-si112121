import React from "react";
import { useLocale } from "../../../i18n/LocaleContext";

const QR_IMAGE =
  "data:image/png;base64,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";

const CarInsuranceQdApp = () => {
  const { dir, data } = useLocale();
  const { qdApp } = data.carInsurance;

  return (
    <section className="qd-app section-offset section-scroll" dir={dir}>
      <div className="qic-container" style={{ background: "linear-gradient(107deg,#6568f4,#c5ceff) 100%" }}>
        <div className="qd-app__card">
          <div className="qd-app__wrapper">
            <div className="qd-app__visual">
              <img
                src={qdApp.phoneImage}
                loading="lazy"
                className="qd-app__phone"
                alt=""
              />
              <img
                src={qdApp.tabletImage}
                loading="lazy"
                className="qd-app__phone qd-app__phone--tablet"
                alt=""
              />
            </div>

            <div className="qd-app__content">
              <h2>{qdApp.title}</h2>
              <p className="qd-app__description">{qdApp.description}</p>

              <div className="qd-app__download">
                <img src={QR_IMAGE} className="qd-app__qr" alt={qdApp.qrAlt} />

                <div className="qd-app__download-content">
                  <a
                    href={qdApp.desktopLink}
                    rel="nofollow noreferrer"
                    className="qd-app__learn-more only-desktop"
                    target="_blank"
                  >
                    <button
                      type="button"
                      className="ds-base-button ds-base-button--small ds-base-button--outline text-small-medium"
                    >
                      {qdApp.desktopCta}
                    </button>
                  </a>
                </div>
              </div>

              <a
                href={qdApp.mobileLink}
                rel="nofollow noreferrer"
                className="qd-app__learn-more--mobile"
                target="_blank"
              >
                <button type="button" className="qd-app__mobile-cta">
                  {qdApp.mobileCta}
                </button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CarInsuranceQdApp;
