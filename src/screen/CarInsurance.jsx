import React, { useEffect } from "react";
import { useLocale } from "../i18n/LocaleContext";
import CarInsuranceHero from "../component/qic/car/CarInsuranceHero";
import CarInsuranceAppPromo from "../component/qic/car/CarInsuranceAppPromo";
import CarInsuranceCoverage from "../component/qic/car/CarInsuranceCoverage";
import CarInsuranceDocuments from "../component/qic/car/CarInsuranceDocuments";
import CarInsuranceCalculator from "../component/qic/car/CarInsuranceCalculator";
import CarInsurancePriceCheck from "../component/qic/car/CarInsurancePriceCheck";
import CarInsuranceQdApp from "../component/qic/car/CarInsuranceQdApp";

const CarInsurance = () => {
  const { dir, data } = useLocale();
  const { carInsurance } = data;

  useEffect(() => {
    document.title = carInsurance.meta.title;
    return () => {
      document.title = data.meta.title;
    };
  }, [carInsurance.meta.title, data.meta.title]);

  return (
    <div className="car-insurance w-full" dir={dir}>
      <CarInsuranceHero />
      <CarInsuranceAppPromo />
      <CarInsuranceCoverage />
      <CarInsuranceDocuments />
      <CarInsuranceCalculator />
      <CarInsurancePriceCheck />
      <CarInsuranceQdApp />
    </div>
  );
};

export default CarInsurance;
