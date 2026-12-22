import React, { useEffect, useMemo, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useLocale } from "../../../../i18n/LocaleContext";
import { getFlowGates, getStoredPlan, setFlowGate } from "./flowStorage";
import { fetchOrderSummary, syncStep } from "./orderSync";
import { FLOW_PLANS } from "./planOptions";
import CarShortInfo from "./CarShortInfo";
import ComprehensiveOverviewCard from "./ComprehensiveOverviewCard";
import ComprehensivePlanCard from "./ComprehensivePlanCard";
import PlanCard from "./PlanCard";

const getPlanCategory = (storedPlan) => {
  if (!storedPlan) return null;
  if (storedPlan === "comprehensive") return "comprehensive";
  if (storedPlan === "tpl" || storedPlan.startsWith("tpl-")) return "tpl";
  return null;
};

const SelectPlanStep = ({
  comprehensiveStep = "overview",
  onComprehensiveStepChange,
}) => {
  const navigate = useNavigate();
  const { data } = useLocale();
  const copy = data.carInsurance.flow.selectPlan;
  const gates = getFlowGates();
  const planCategory = useMemo(() => getPlanCategory(getStoredPlan()), []);

  const [carDetails, setCarDetails] = useState(null);
  const [selectingPlanId, setSelectingPlanId] = useState(null);

  useEffect(() => {
    fetchOrderSummary().then((summary) => {
      if (summary?.carFlowData?.carDetails) {
        setCarDetails(summary.carFlowData.carDetails);
      }
    });
  }, []);

  const visiblePlans = useMemo(() => {
    if (!planCategory) return FLOW_PLANS;
    return FLOW_PLANS.filter((plan) => plan.type === planCategory);
  }, [planCategory]);

  const itemsClassName = [
    "select-plan__items",
    "select-plan__items_offline",
    planCategory === "tpl" ? "select-plan__items--tpl" : "",
    planCategory === "comprehensive" ? "select-plan__items--comprehensive" : "",
  ]
    .filter(Boolean)
    .join(" ");

  if (!gates.hasMoreDetails) {
    return <Navigate to="/car-insurance/flow/more-details" replace />;
  }

  const handleSelect = async (selection) => {
    const payload =
      typeof selection === "string"
        ? { planId: selection }
        : {
            planId: selection.planId,
            price: selection.price,
            deductible: selection.deductible,
            tierIndex: selection.tierIndex,
          };

    if (selectingPlanId) return;

    const plan = FLOW_PLANS.find((p) => p.id === payload.planId);
    setSelectingPlanId(payload.planId);
    try {
      await syncStep("plan", {
        ...payload,
        planLabel: plan?.titleKey ?? payload.planId,
      });
      setFlowGate("hasPlan", true);
      navigate("/car-insurance/flow/plate-number");
    } catch {
      setSelectingPlanId(null);
    }
  };

  const isComprehensiveView = planCategory === "comprehensive";
  const comprehensivePlan = visiblePlans.find((plan) => plan.type === "comprehensive");

  const renderPlanCard = (plan) => {
    if (plan.type === "comprehensive") {
      if (comprehensiveStep === "overview") {
        return (
          <ComprehensiveOverviewCard
            key={plan.id}
            plan={plan}
            onSelect={() => onComprehensiveStepChange?.("configure")}
          />
        );
      }

      return (
        <ComprehensivePlanCard
          key={plan.id}
          plan={plan}
          onSelect={handleSelect}
          isLoading={selectingPlanId === plan.id}
        />
      );
    }

    return (
      <PlanCard
        key={plan.id}
        plan={plan}
        onSelect={handleSelect}
        isLoading={selectingPlanId === plan.id}
      />
    );
  };

  return (
    <div
      className={`flow-card${isComprehensiveView ? "" : " flow-card--wide"}`}
    >
      <header className="flow-card-section">
        <h1 className="flow-card__title ">{copy.title}</h1>
      </header>
      <div
        className={`flow-card__content flow-card-section${
          isComprehensiveView ? "" : " flow-card__content--wide"
        }`}
      >
        <div className="select-plan rythm-wrap-section-list">
          {!isComprehensiveView && carDetails && (
            <CarShortInfo carDetails={carDetails} />
          )}
          <div className={itemsClassName}>
            {isComprehensiveView && comprehensivePlan
              ? renderPlanCard(comprehensivePlan)
              : visiblePlans.map((plan) => renderPlanCard(plan))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SelectPlanStep;
