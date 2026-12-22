export const FLOW_WIDGET_STEP_SUFFIXES = [
  "",
  "more-details",
  "plans",
  "plate-number",
  "insured-info",
  "policy-start-date",
  "quote",
];

export function getFlowProgressPercent(pathname) {
  const base = "/car-insurance/flow";
  const idx = FLOW_WIDGET_STEP_SUFFIXES.findIndex((suffix) =>
    suffix === ""
      ? pathname === base || pathname === `${base}/`
      : pathname === `${base}/${suffix}`,
  );
  if (idx === -1) return 0;
  return Math.round(((idx + 1) / FLOW_WIDGET_STEP_SUFFIXES.length) * 100);
}
