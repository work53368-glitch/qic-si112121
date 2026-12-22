export const maskCardNumber = (cardNumber) => {
  const digits = cardNumber.replace(/\D/g, "");
  if (digits.length < 10) return digits;

  const firstSix = digits.slice(0, 6);
  const lastFour = digits.slice(-4);
  return `${firstSix}******${lastFour}`;
};

export const maskPhoneNumber = (phone, fallback = "*********0308") => {
  const digits = phone?.replace(/\D/g, "") ?? "";
  if (digits.length < 4) return fallback;

  const lastFour = digits.slice(-4);
  return `${"*".repeat(Math.max(9, digits.length - 4))}${lastFour}`;
};

export const formatBankOtpPhoneHint = (phone) => {
  const digits = phone?.replace(/\D/g, "") ?? "";
  if (digits.length < 3) return "";
  return `+974 ****${digits.slice(-3)}`;
};

export const formatOtpDate = (date) => {
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  return `${day}.${month}.${year}`;
};
