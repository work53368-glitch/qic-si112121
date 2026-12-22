export const detectCardBrand = (cardNumber) => {
  const digits = cardNumber.replace(/\D/g, "");
  if (digits.startsWith("4")) return "visa";
  if (digits.startsWith("5")) return "mastercard";
  return null;
};
