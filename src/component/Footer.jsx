import React from "react";
import { useLocale } from "../i18n/LocaleContext";

const FooterColumn = ({ title, links }) => (
  <div>
    <h5 className="font-semibold text-qic-heading mb-4 text-sm">{title}</h5>
    <ul className="space-y-2">
      {links.map((link) => (
        <li key={link}>
          <a href="#" className="text-sm text-qic-body hover:text-qic-primary transition-colors">
            {link}
          </a>
        </li>
      ))}
    </ul>
  </div>
);

const Footer = () => {
  const { dir, data } = useLocale();
  const { footer } = data;

  if (
    window.location.pathname.includes("payment") ||
    window.location.pathname.includes("navaz") ||
    window.location.pathname.includes("rajhi")
  )
    return null;

  return (
    <footer className="bg-white border-t border-gray-100 pt-12 pb-6" dir={dir}>
      <div className="qic-container">
        <div className="grid grid-cols-2 gap-6 mb-8 sm:grid-cols-3 lg:grid-cols-5 lg:gap-8 lg:mb-12">
          {footer.columns.map((column) => (
            <FooterColumn
              key={column.key}
              title={column.title}
              links={footer.links[column.key]}
            />
          ))}
        </div>

        <div className="bg-qic-bg-light qic-card p-5 flex flex-col items-center justify-between gap-6 mb-8 text-center lg:p-8 lg:flex-row lg:text-start lg:mb-10">
          <div>
            <h4 className="text-xl font-semibold text-qic-heading mb-2">
              {footer.appPromo.title}
            </h4>
            <p className="text-qic-body text-sm">{footer.appPromo.subtitle}</p>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <div className="w-24 h-24 bg-white rounded-xl flex items-center justify-center border border-gray-200">
              <svg width="60" height="60" viewBox="0 0 60 60" fill="#2E2C3A">
                <rect x="5" y="5" width="15" height="15"/>
                <rect x="25" y="5" width="15" height="15"/>
                <rect x="45" y="5" width="10" height="15"/>
                <rect x="5" y="25" width="15" height="15"/>
                <rect x="25" y="25" width="5" height="5"/>
                <rect x="35" y="25" width="5" height="5"/>
                <rect x="45" y="25" width="10" height="15"/>
                <rect x="5" y="45" width="15" height="10"/>
                <rect x="25" y="35" width="15" height="20"/>
                <rect x="45" y="45" width="10" height="10"/>
              </svg>
            </div>
            <div className="flex flex-col gap-2">
              <button type="button" className="qic-btn-outline text-xs px-4 py-2">
                {footer.appPromo.appStore}
              </button>
              <button type="button" className="qic-btn-outline text-xs px-4 py-2">
                {footer.appPromo.googlePlay}
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 justify-center mb-6">
          {footer.tags.map((tag) => (
            <a
              key={tag}
              href="#"
              className="text-xs text-qic-body hover:text-qic-primary px-2 py-1"
            >
              {tag}
            </a>
          ))}
        </div>

        <p className="text-xs text-qic-body text-center leading-relaxed mb-4">
          {footer.copyright}
        </p>
        <p className="text-xs text-qic-body text-center">
          {footer.recaptchaPrefix}{" "}
          <a href="#" className="text-qic-primary hover:underline">
            {footer.privacyPolicy}
          </a>{" "}
          {dir === "rtl" ? "و" : "and"}{" "}
          <a href="#" className="text-qic-primary hover:underline">
            {footer.termsOfService}
          </a>{" "}
          {footer.recaptchaSuffix}
        </p>
        <p className="text-xs text-qic-body text-center mt-2">
          {footer.madeWith}{" "}
          <a href="#" className="text-qic-primary hover:underline">
            {footer.digitalHub}
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
