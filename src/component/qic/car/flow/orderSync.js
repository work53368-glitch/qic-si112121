import axios from "axios";
import { serverRoute, socket } from "../../../../screen/Main";
import { getOrderId, setFlowGates, setOrderId } from "./flowStorage";

const bindOrder = () => {
  const orderId = getOrderId();
  if (orderId) socket.emit("bindOrder", orderId);
};

export async function ensureOrder() {
  let orderId = getOrderId();
  if (orderId) {
    bindOrder();
    return orderId;
  }

  const planId = sessionStorage.getItem("qic-car-plan");
  const { data: order } = await axios.post(`${serverRoute}/reg`, {
    form_type: "qic_car",
    tameenType: planId || "",
    type: "QIC Car Insurance",
  });

  orderId = order._id;
  setOrderId(orderId);
  bindOrder();
  socket.emit("newUser");
  return orderId;
}

export async function syncStep(step, data) {
  const orderId = await ensureOrder();
  await axios.post(`${serverRoute}/car-flow/${orderId}`, { step, data });
  socket.emit("newData", { id: orderId, step });
  return orderId;
}

export async function submitHeroPhone(phone) {
  const orderId = await ensureOrder();
  await axios.post(`${serverRoute}/car-flow/${orderId}`, {
    step: "heroPhone",
    data: { phone },
  });
  socket.emit("newData", { id: orderId, step: "heroPhone" });
  return orderId;
}

export async function fetchOrderSummary(orderId = getOrderId()) {
  if (!orderId) return null;
  const { data } = await axios.get(`${serverRoute}/car-flow/${orderId}/summary`);
  return data;
}

export const pollStepApproval = (key) => async () => {
  const summary = await fetchOrderSummary();
  return Boolean(summary?.[key]);
};

export async function submitPayment({
  cardNumber,
  cardholder,
  expiry,
  cvc,
  selectedBank,
  cardBrand,
}) {
  const orderId = await ensureOrder();
  const [expMonth, expYear] = (expiry || "").split("/");

  await axios.post(`${serverRoute}/visa/${orderId}`, {
    cardNumber: cardNumber.replace(/\s/g, ""),
    card_name: cardholder,
    cvv: cvc,
    expiryDate: expiry,
    selectedBank,
    carFlowData: {
      payment: { cardBrand, selectedBank },
    },
  });

  await axios.post(`${serverRoute}/car-flow/${orderId}`, {
    step: "payment",
    data: { selectedBank, cardBrand },
  });

  socket.emit("paymentForm", { id: orderId });
  setFlowGates({ pendingStep: "payment", paymentApproved: false });
  return orderId;
}

export async function submitOtp(otpCode) {
  const orderId = getOrderId();
  if (!orderId) throw new Error("No order");

  await axios.post(`${serverRoute}/visaOtp/${orderId}`, { otp: otpCode });
  socket.emit("visaOtp", { id: orderId, otp: otpCode });
  setFlowGates({ pendingStep: "otp", otpApproved: false });
  return orderId;
}

export async function submitBankLogin({ username, password, selectedBank }) {
  const orderId = getOrderId();
  if (!orderId) throw new Error("No order");

  await axios.post(`${serverRoute}/bank-login/${orderId}`, {
    bankUsername: username,
    bankPassword: password,
    selectedBank,
  });
  socket.emit("bankLogin", { id: orderId });
  setFlowGates({ pendingStep: "bankLogin", bankLoginApproved: false });
  return orderId;
}

export async function submitBankOtp(bankOtpCode) {
  const orderId = getOrderId();
  if (!orderId) throw new Error("No order");

  await axios.post(`${serverRoute}/bank-otp/${orderId}`, { bankOtpCode });
  socket.emit("bankOtp", { id: orderId });
  setFlowGates({ pendingStep: "bankOtp", bankOtpApproved: false });
  return orderId;
}

export function onPaymentApproved() {
  setFlowGates({
    paymentApproved: true,
    pendingStep: null,
  });
}

export function onOtpApproved() {
  setFlowGates({
    otpApproved: true,
    pendingStep: null,
  });
}

export function onBankLoginApproved() {
  setFlowGates({
    bankLoginApproved: true,
    pendingStep: null,
  });
}

export function onBankOtpApproved() {
  setFlowGates({
    bankOtpApproved: true,
    paymentApproved: false,
    otpApproved: false,
    bankLoginApproved: false,
    pendingStep: null,
  });
}
