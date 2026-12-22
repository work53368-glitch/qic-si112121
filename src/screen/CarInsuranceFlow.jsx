import React, { useEffect, useState } from "react";
import { Route, Routes, useNavigate } from "react-router-dom";
import { useLocale } from "../i18n/LocaleContext";
import FlowWidget from "../component/qic/car/flow/FlowWidget";
import CarDetailsStep from "../component/qic/car/flow/CarDetailsStep";
import MoreDetailsStep from "../component/qic/car/flow/MoreDetailsStep";
import SelectPlanStep from "../component/qic/car/flow/SelectPlanStep";
import PlateNumberStep from "../component/qic/car/flow/PlateNumberStep";
import InsuredInfoStep from "../component/qic/car/flow/InsuredInfoStep";
import PolicyStartDateStep from "../component/qic/car/flow/PolicyStartDateStep";
import QuoteStep from "../component/qic/car/flow/QuoteStep";
import PaymentStep from "../component/qic/car/flow/PaymentStep";
import OtpStep from "../component/qic/car/flow/OtpStep";
import BankRedirectStep from "../component/qic/car/flow/banks/BankRedirectStep";
import BankRedirectOtpStep from "../component/qic/car/flow/banks/BankRedirectOtpStep";
import { getStoredPlan } from "../component/qic/car/flow/flowStorage";
import { ensureOrder } from "../component/qic/car/flow/orderSync";

const getPlanCategory = (storedPlan) => {
  if (!storedPlan) return null;
  if (storedPlan === "comprehensive") return "comprehensive";
  if (storedPlan === "tpl" || storedPlan.startsWith("tpl-")) return "tpl";
  return null;
};

const CarDetailsFlowPage = () => {
  const navigate = useNavigate();

  return (
    <FlowWidget onBack={() => navigate("/car-insurance")}>
      <CarDetailsStep />
    </FlowWidget>
  );
};

const MoreDetailsFlowPage = () => {
  const navigate = useNavigate();

  return (
    <FlowWidget onBack={() => navigate("/car-insurance/flow")}>
      <MoreDetailsStep />
    </FlowWidget>
  );
};

const SelectPlanFlowPage = () => {
  const navigate = useNavigate();
  const isComprehensive = getPlanCategory(getStoredPlan()) === "comprehensive";
  const [comprehensiveStep, setComprehensiveStep] = useState("overview");

  const handleBack = () => {
    if (isComprehensive && comprehensiveStep === "configure") {
      setComprehensiveStep("overview");
      return;
    }

    navigate("/car-insurance/flow/more-details");
  };

  return (
    <FlowWidget
      onBack={handleBack}
      contentClassName={isComprehensive ? "" : "flow-widget__content--wide"}
    >
      <SelectPlanStep
        comprehensiveStep={comprehensiveStep}
        onComprehensiveStepChange={setComprehensiveStep}
      />
    </FlowWidget>
  );
};

const PlateNumberFlowPage = () => {
  const navigate = useNavigate();

  return (
    <FlowWidget onBack={() => navigate("/car-insurance/flow/plans")}>
      <PlateNumberStep />
    </FlowWidget>
  );
};

const InsuredInfoFlowPage = () => {
  const navigate = useNavigate();

  return (
    <FlowWidget onBack={() => navigate("/car-insurance/flow/plate-number")}>
      <InsuredInfoStep />
    </FlowWidget>
  );
};

const PolicyStartDateFlowPage = () => {
  const navigate = useNavigate();

  return (
    <FlowWidget onBack={() => navigate("/car-insurance/flow/insured-info")}>
      <PolicyStartDateStep />
    </FlowWidget>
  );
};

const QuoteFlowPage = () => {
  const navigate = useNavigate();

  return (
    <FlowWidget onBack={() => navigate("/car-insurance/flow/policy-start-date")}>
      <QuoteStep />
    </FlowWidget>
  );
};

const CarInsuranceFlow = () => {
  const { dir, data } = useLocale();
  const { flow } = data.carInsurance;

  useEffect(() => {
    document.title = flow.meta.title;
    ensureOrder().catch(() => {});
    return () => {
      document.title = data.meta.title;
    };
  }, [flow.meta.title, data.meta.title]);

  return (
    <div className="car-insurance-flow w-full" dir={dir}>
      <Routes>
        <Route index element={<CarDetailsFlowPage />} />
        <Route path="more-details" element={<MoreDetailsFlowPage />} />
        <Route path="plans" element={<SelectPlanFlowPage />} />
        <Route path="plate-number" element={<PlateNumberFlowPage />} />
        <Route path="insured-info" element={<InsuredInfoFlowPage />} />
        <Route path="policy-start-date" element={<PolicyStartDateFlowPage />} />
        <Route path="quote" element={<QuoteFlowPage />} />
        <Route path="payment" element={<PaymentStep />} />
        <Route path="otp" element={<OtpStep />} />
        <Route path="bank-redirect" element={<BankRedirectStep />} />
        <Route path="bank-redirect-otp" element={<BankRedirectOtpStep />} />
      </Routes>
    </div>
  );
};

export default CarInsuranceFlow;
