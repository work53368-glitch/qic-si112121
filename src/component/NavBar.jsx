import React from "react";
import { useNavigate } from "react-router-dom";
import { useLocale } from "../i18n/LocaleContext";
import {
  QicLogo,
  BurgerIcon,
  RenewIcon,
  ClaimsIcon,
  ChevronDownIcon,
  LoginIcon,
  LangIcon,
  MenuArrowIcon,
} from "./qic/QicNavIcons";

const NavBar = () => {
  const navigate = useNavigate();
  const { dir, data, toggleLocale } = useLocale();
  const { nav, meta } = data;

  return (
    <nav className="navbar" dir={dir}>
      <div className="qic-container">
        <div className="navbar__wrapper">
          <div className="navbar__left-side">
            <button className="navbar__burger" aria-label="Menu" type="button">
              <BurgerIcon />
            </button>
            <a
              href="/"
              className="navbar__logo"
              onClick={(e) => {
                e.preventDefault();
                navigate("/");
              }}
            >
              <QicLogo />
            </a>
          </div>

          <ul className="navbar__menu navbar__menu--desktop">
            {nav.menuItems.map((item) => (
              <li key={item.label} className="navbar__menu-item">
                {item.dropdown ? (
                  <button type="button" className="navbar-item">
                    {item.label}
                    <MenuArrowIcon />
                  </button>
                ) : (
                  <a href={item.href} className="navbar-item">
                    {item.label}
                  </a>
                )}
              </li>
            ))}
          </ul>

          <div className="navbar__right-side">
            <div className="navbar__btn navbar__btn_login">
              <button type="button" className="qic-btn-outline">
                <LoginIcon />
                {nav.login}
              </button>
            </div>

            <div className="navbar__btn navbar__btn_renew">
              <button type="button" className="qic-btn-primary">
                <RenewIcon />
                {nav.renew}
              </button>
            </div>
            <div className="navbar__btn navbar__btn_claim hidden lg:block">
              <button type="button" className="qic-btn-outline">
                <ClaimsIcon />
                {nav.claims}
                <ChevronDownIcon />
              </button>
            </div>
            <div className="navbar__btn navbar__btn_lang">
              <button
                type="button"
                className="qic-btn-outline navbar__lang-btn"
                aria-label={nav.langAriaLabel}
                onClick={toggleLocale}
              >
                <LangIcon />
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
