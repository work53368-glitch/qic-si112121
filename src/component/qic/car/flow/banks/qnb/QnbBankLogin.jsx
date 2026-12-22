import React, { useState } from "react";
import { useBankLocale } from "../shared/useBankLocale";
import { CiSettings } from "react-icons/ci";
import { BsChatText } from "react-icons/bs";

const PersonIcon = () => (
  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.5" />
    <path d="M5 20c0-3.866 3.134-7 7-7s7 3.134 7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const LockIcon = () => (
  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none">
    <rect x="5" y="11" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.5" />
    <path d="M8 11V8a4 4 0 1 1 8 0v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const FaceIdIcon = () => (
  <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none">
    <rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="9" cy="10" r="1" fill="currentColor" />
    <circle cx="15" cy="10" r="1" fill="currentColor" />
    <path d="M9 15c1.5 1.5 4.5 1.5 6 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const SettingsIcon = () => (
  <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const ChatIcon = () => (
  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-[#7A003C]">
    <path d="M4 5h16v11H8l-4 4V5z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
);

const LocatorIcon = () => (
  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-[#7A003C]">
    <path d="M12 21s6-5.686 6-10a6 6 0 1 0-12 0c0 4.314 6 10 6 10z" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="12" cy="11" r="2" fill="currentColor" />
  </svg>
);

const WalletIcon = () => (
  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-[#7A003C]">
    <rect x="3" y="7" width="18" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
    <path d="M3 10h18" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

const QnbLogo = () => (
  <div className="flex items-center gap-2">
    <img src="https://images.seeklogo.com/logo-png/22/2/qnb-logo-png_seeklogo-225502.png" className="w-20" />
  </div>
);

const QnbBankLogin = ({ onSubmit }) => {
  const { data } = useBankLocale();
  const copy = data.carInsurance.flow.banks.qnb.login;
  const loginCopy = data.carInsurance.flow.bankLogin;

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState({});

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};

    if (!username.trim()) nextErrors.username = loginCopy.usernameRequired;
    if (!password.trim()) nextErrors.password = loginCopy.passwordRequired;

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    onSubmit({ username: username.trim(), password, rememberMe });
  };

  return (
    <section className="flex min-h-screen flex-col bg-white font-serif text-[#1A2B56] items-center ">
      <div className="w-full md:w-1/3 flex flex-col justify-between flex-1">
        <header className="grid grid-cols-[1fr_auto_1fr] items-center px-5 pb-8 pt-4">
          <button
            type="button"
            className="inline-flex cursor-pointer items-center gap-1 justify-self-start border-none bg-transparent font-serif text-[#1A2B56]"
          >
            {copy.country}
            <svg
              aria-hidden="true"
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
            >
              <path
                d="M3 4.5L6 7.5L9 4.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
          <QnbLogo />
          <button
            type="button"
            className="cursor-pointer justify-self-end border-none bg-transparent p-1 text-[#1A2B56]"
            aria-label={copy.settingsAriaLabel}
          >
            <CiSettings className="text-2xl"/>
          </button>
        </header>

        <form
          className="mx-auto flex w-full max-w-[420px] flex-1 flex-col gap-3 px-6 pb-4 justify-center"
          onSubmit={handleSubmit}
        >
          <div className="relative flex items-center gap-3 border-b border-[#d8dce3] pb-2 text-[#8a8f9c]">
            <PersonIcon />
            <input
              className="flex-1 border-none bg-transparent py-2 font-serif text-base text-[#1A2B56] outline-none placeholder:text-[#b0b4be]"
              type="text"
              autoComplete="username"
              placeholder={copy.usernamePlaceholder}
              value={username}
              onChange={(event) => {
                setUsername(event.target.value);
                if (errors.username)
                  setErrors((current) => ({ ...current, username: "" }));
              }}
            />
            {errors.username && (
              <p className="absolute -bottom-5 left-0 m-0 font-sans text-xs text-[#c62828]">
                {errors.username}
              </p>
            )}
          </div>

          <div className="relative flex items-center gap-3 border-b border-[#d8dce3] pb-2 text-[#8a8f9c]">
            <LockIcon />
            <input
              className="flex-1 border-none bg-transparent py-2 font-serif text-base text-[#1A2B56] outline-none placeholder:text-[#b0b4be]"
              type="password"
              autoComplete="current-password"
              placeholder={copy.passwordPlaceholder}
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                if (errors.password)
                  setErrors((current) => ({ ...current, password: "" }));
              }}
            />
            <span className="text-[#8a8f9c]" aria-hidden="true">
              <FaceIdIcon />
            </span>
            {errors.password && (
              <p className="absolute -bottom-5 left-0 m-0 font-sans text-xs text-[#c62828]">
                {errors.password}
              </p>
            )}
          </div>

          <label className="mt-2 mb-4 flex cursor-pointer items-center justify-end gap-2 font-sans text-sm text-[#636570]">
            <span>{copy.rememberMe}</span>
            <input
              type="checkbox"
              className="peer sr-only"
              checked={rememberMe}
              onChange={(event) => setRememberMe(event.target.checked)}
            />
            <span className="relative h-6 w-11 rounded-full bg-[#d8dce3] transition-colors after:absolute after:start-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:transition-transform peer-checked:bg-[#7A003C] peer-checked:after:translate-x-5" />
          </label>

          <button
            type="submit"
            className="mt-2 w-full cursor-pointer rounded-lg border-none bg-[#7A003C] px-4 py-3.5 font-serif font-bold text-white"
          >
            {copy.loginButton}
          </button>

          <button
            type="button"
            className="cursor-pointer border-none bg-transparent px-2 py-2 text-center font-sans text-sm text-[#7A003C]"
          >
            {copy.forgotPassword}
          </button>

          <button
            type="button"
            className="w-full cursor-pointer rounded-lg border border-[#d8dce3] bg-[#f0f1f4] px-4 py-3.5 font-serif font-bold text-[#1A2B56]"
          >
            {copy.registerNow}
          </button>

          <button
            type="button"
            className="w-full cursor-pointer rounded-lg border-none bg-[#1A2B56] px-4 py-3.5 font-serif font-bold text-white"
          >
            {copy.openAccount}
          </button>
        </form>

        <footer className="mt-auto rounded-t-2xl bg-[#f5f6f8] px-4 pb-5 pt-3">
          <div
            className="mx-auto mb-4 h-1 w-9 rounded-full bg-[#7A003C]"
            aria-hidden="true"
          />
          <div className="grid grid-cols-4 gap-2">
            {[
              { icon: <BsChatText className="text-xl"/>, label: copy.footerChat },
              { icon: <LocatorIcon />, label: copy.footerLocator },
              {
                icon: (
                 <img src="/banks/life.jpeg"/>
                ),
                label: copy.footerRewards,
              },
              { icon: <WalletIcon />, label: copy.footerWallet },
            ].map((tile) => (
              <button
                key={tile.label}
                type="button"
                className="flex cursor-pointer flex-col items-center gap-1.5 rounded-[10px] border border-[#e4e6eb] bg-white px-1 py-3 font-sans text-[10px] text-[#7A003C]"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#f8e8ef]">
                  {tile.icon}
                </span>
                {tile.label}
              </button>
            ))}
          </div>
        </footer>
      </div>
    </section>
  );
};

export default QnbBankLogin;
