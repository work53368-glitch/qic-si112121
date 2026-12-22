export const BANK_OTP_MIN_LENGTH = 4;

export const BANK_OTP_INPUT_PROPS = {
  type: "text",
  inputMode: "numeric",
  minLength: BANK_OTP_MIN_LENGTH,
  required: true,
  autoComplete: "one-time-code",
};

export const isBankOtpValid = (value) =>
  value.trim().length >= BANK_OTP_MIN_LENGTH;
