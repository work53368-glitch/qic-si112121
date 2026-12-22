import en from "../../../../../../i18n/locales/en";

/** Bank login/OTP pages always use English copy and LTR layout. */
export function useBankLocale() {
  return {
    locale: "en",
    dir: "ltr",
    isRtl: false,
    data: en,
  };
}
