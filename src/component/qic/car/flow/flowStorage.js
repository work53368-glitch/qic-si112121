export const PLAN_STORAGE_KEY = "qic-car-plan";
export const FLOW_GATES_KEY = "qic-flow-gates";

const DEFAULT_GATES = {
  hasCarDetails: false,
  hasMoreDetails: false,
  hasPlan: false,
  hasPlate: false,
  hasInsuredInfo: false,
  hasPolicyDate: false,
  hasQuote: false,
  paymentApproved: false,
  otpApproved: false,
  bankLoginApproved: false,
  bankOtpApproved: false,
  pendingStep: null,
};

export const getStoredPlan = () => sessionStorage.getItem(PLAN_STORAGE_KEY);

export const getFlowGates = () => {
  const raw = sessionStorage.getItem(FLOW_GATES_KEY);
  if (!raw) return { ...DEFAULT_GATES };

  try {
    return { ...DEFAULT_GATES, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_GATES };
  }
};

export const setFlowGate = (key, value) => {
  const gates = getFlowGates();
  gates[key] = value;
  sessionStorage.setItem(FLOW_GATES_KEY, JSON.stringify(gates));
};

export const setFlowGates = (patch) => {
  const gates = { ...getFlowGates(), ...patch };
  sessionStorage.setItem(FLOW_GATES_KEY, JSON.stringify(gates));
};

export const clearFlowGates = () => {
  sessionStorage.removeItem(FLOW_GATES_KEY);
};

export const getOrderId = () => sessionStorage.getItem("id");

export const setOrderId = (id) => {
  sessionStorage.setItem("id", id);
};
