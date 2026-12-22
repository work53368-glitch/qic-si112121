import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLocale } from "../../../../i18n/LocaleContext";
import { setFlowGate } from "./flowStorage";
import { syncStep } from "./orderSync";
import { mockVinLookup } from "./vinLookup";
import VinQuickAutofillForm from "./VinQuickAutofillForm";
import CarManualEntryForm from "./CarManualEntryForm";

const EMPTY_CAR_DETAILS = {
  make: "",
  model: "",
  modelYear: "",
  seats: "",
  cylinders: "",
};

const CarDetailsStep = () => {
  const navigate = useNavigate();
  const { data } = useLocale();
  const { carDetails: copy } = data.carInsurance.flow;

  const [activeTab, setActiveTab] = useState("quick");
  const [vin, setVin] = useState("");
  const [carDetails, setCarDetails] = useState({ ...EMPTY_CAR_DETAILS });
  const [vinError, setVinError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleVinContinue = () => {
    const trimmed = vin.trim();

    if (!trimmed) {
      setVinError(copy.vinRequiredError);
      return;
    }

    if (trimmed.length > 17) {
      setVinError(copy.vinLengthError);
      return;
    }

    try {
      const lookup = mockVinLookup(trimmed);
      setCarDetails(lookup);
      setVin(trimmed.toUpperCase());
      setVinError("");
      setActiveTab("manual");
    } catch (error) {
      setVinError(error.message || copy.vinRequiredError);
    }
  };

  const handleManualContinue = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    try {
      await syncStep("carDetails", {
        ...carDetails,
        vin: vin.trim().toUpperCase(),
      });
      setFlowGate("hasCarDetails", true);
      navigate("/car-insurance/flow/more-details");
    } catch {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flow-card">
      <header className="flow-card-section">
        <h1 className="flow-card__title">{copy.title}</h1>
      </header>
      <div className="flow-card__content flow-card-section">
        <div className="rythm-wrap-section-list">
          <div className="ds-base-tabs ds-base-tabs--medium ds-base-tabs--solid tabs flow-card__block">
            <button
              type="button"
              className={`ds-tab ds-tab--solid ds-tab--medium${
                activeTab === "quick" ? " ds-tab--active" : ""
              }`}
            >
              <div className="ds-tab__content">
                <span className="ds-tab__label text-medium">
                  {copy.tabs.quickAutofill}
                </span>
              </div>
            </button>
            <button
              type="button"
              className={`ds-tab ds-tab--solid ds-tab--medium${
                activeTab === "manual" ? " ds-tab--active" : ""
              }`}
            >
              <div className="ds-tab__content">
                <span className="ds-tab__label text-medium">
                  {copy.tabs.manualEntry}
                </span>
              </div>
            </button>
          </div>

          {activeTab === "quick" ? (
            <VinQuickAutofillForm
              vin={vin}
              onVinChange={setVin}
              onContinue={handleVinContinue}
              error={vinError}
            />
          ) : (
            <CarManualEntryForm
              carDetails={carDetails}
              onChange={setCarDetails}
              onContinue={handleManualContinue}
              isSubmitting={isSubmitting}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default CarDetailsStep;
