import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import ar from "./locales/ar";
import en from "./locales/en";

const STORAGE_KEY = "qic-locale";
const locales = { ar, en };

const LocaleContext = createContext(null);

const applyDocumentLocale = (locale, data) => {
  document.documentElement.lang = locale;
  document.documentElement.dir = data.meta.dir;
  document.title = data.meta.title;
};

export const LocaleProvider = ({ children }) => {
  const [locale, setLocaleState] = useState(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "ar" || stored === "en") return stored;
    return "ar";
  });

  const data = locales[locale];
  const dir = data.meta.dir;
  const isRtl = dir === "rtl";

  useEffect(() => {
    applyDocumentLocale(locale, data);
    localStorage.setItem(STORAGE_KEY, locale);
  }, [locale, data]);

  const setLocale = (next) => {
    setLocaleState(next === "en" ? "en" : "ar");
  };

  const toggleLocale = () => {
    setLocaleState((current) => (current === "ar" ? "en" : "ar"));
  };

  const value = useMemo(
    () => ({ locale, dir, isRtl, data, setLocale, toggleLocale }),
    [locale, dir, isRtl, data]
  );

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
};

export const useLocale = () => {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error("useLocale must be used within LocaleProvider");
  }
  return context;
};
