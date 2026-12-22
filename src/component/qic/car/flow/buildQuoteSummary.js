import { FLOW_PLANS } from "./planOptions";
import { TPL_INCLUSIVE_COVER_KEYS } from "./quoteAddons";
import {
  addYearsMinusOneDay,
  parseISODate,
} from "./policyDateUtils";

const MONTHS_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export const formatQuoteDisplayDate = (date) => {
  const day = date.getDate();
  const month = MONTHS_SHORT[date.getMonth()];
  const year = date.getFullYear();
  return `${day} ${month} ${year}`;
};

const findPlan = (planId) => FLOW_PLANS.find((plan) => plan.id === planId);

export const buildQuoteSummaryFromOrder = (copy, orderSummary) => {
  if (!orderSummary?.carFlowData) return null;

  const fd = orderSummary.carFlowData;
  const planId = fd.plan?.planId || orderSummary.planId;
  const plan = findPlan(planId);
  const policyStartIso = fd.policyStartDate?.startDate;

  if (!plan || !policyStartIso) return null;

  const carDetails = fd.carDetails ?? {};
  const moreDetails = fd.moreDetails ?? {};
  const insuredInfo = fd.insuredInfo ?? {};
  const plateNumber = fd.plateNumber?.plateNumber ?? "";
  const vin = carDetails.vin ?? fd.carDetails?.vin ?? "";
  const planSelection = fd.plan ?? {};

  const startDate = parseISODate(policyStartIso);
  const endDate = addYearsMinusOneDay(startDate);
  const isComprehensive = plan.type === "comprehensive";

  const basePrice = isComprehensive
    ? (planSelection.price ?? plan.priceTiers[0].price)
    : plan.price;

  const make = carDetails.make ?? "";
  const model = carDetails.model ?? "";
  const year = carDetails.modelYear ?? "";
  const carTitle =
    make && model && year
      ? `${make} - ${model} ${year}`
      : [make, model, year].filter(Boolean).join(" ") || copy.fallbackCarTitle;

  const planLabel = isComprehensive
    ? copy.planLabels.comprehensive
    : copy.planLabels.thirdPartyLiability;

  const checkoutProductName = isComprehensive
    ? copy.checkoutProductNames.comprehensive
    : copy.checkoutProductNames.carThirdPartyLiability;

  const inclusiveCoverKeys = isComprehensive
    ? plan.covers.map((cover) => cover.textKey)
    : TPL_INCLUSIVE_COVER_KEYS;

  const genderLabel =
    copy.genderOptions?.[insuredInfo.gender] ?? insuredInfo.gender ?? "";

  const carInfoRows = [
    { label: copy.fields.plateNumber, value: plateNumber },
    { label: copy.fields.plateType, value: copy.defaults.plateType },
    {
      label: copy.fields.chassisNumber,
      value: insuredInfo.chassisNumber || vin,
    },
    {
      label: copy.fields.vehicleShape,
      value: moreDetails.vehicleType || copy.defaults.vehicleShape,
    },
    { label: copy.fields.vehicleUsage, value: copy.defaults.vehicleUsage },
    { label: copy.fields.seats, value: carDetails.seats },
    { label: copy.fields.cylinders, value: carDetails.cylinders },
    {
      label: copy.fields.vehicleType,
      value: moreDetails.vehicleType || copy.defaults.vehicleShape,
    },
    {
      label: copy.fields.firstRegistrationYear,
      value: moreDetails.firstRegistrationYear,
    },
  ].filter((row) => row.value);

  const policyholderRows = [
    { label: copy.fields.fullName, value: insuredInfo.fullName },
    { label: copy.fields.gender, value: genderLabel },
    { label: copy.fields.dateOfBirth, value: moreDetails.dateOfBirth },
    { label: copy.fields.qidNumber, value: insuredInfo.qid },
    { label: copy.fields.mobileNumber, value: insuredInfo.mobileNumber },
    { label: copy.fields.email, value: insuredInfo.email },
  ].filter((row) => row.value);

  return {
    planId,
    isComprehensive,
    basePrice,
    bonusCoins: plan.bonusCoins ?? 20,
    currency: plan.currency ?? "QAR",
    carTitle,
    planLabel,
    checkoutProductName,
    insurancePeriod: `${formatQuoteDisplayDate(startDate)} - ${formatQuoteDisplayDate(endDate)}`,
    carInfoRows,
    policyholderRows,
    inclusiveCoverKeys,
  };
};
