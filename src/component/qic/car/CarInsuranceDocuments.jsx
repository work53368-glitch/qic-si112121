import React from "react";
import { useLocale } from "../../../i18n/LocaleContext";

const CarInsuranceDocuments = () => {
  const { dir, data } = useLocale();
  const { documents } = data.carInsurance;

  return (
    <section className="documents section-offset bg-qic-bg-light" dir={dir}>
      <div className="qic-container">
        <div className="documents__wrapper">
          <div className="documents__content text-start!">
            <h2>{documents.title}</h2>
            <p>{documents.subtitle}</p>
          </div>
          <img
            src={documents.image}
            alt={documents.imageAlt}
            className="documents__image"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
};

export default CarInsuranceDocuments;
