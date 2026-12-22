import React, { useState } from "react";
import { useBankLocale } from "../shared/useBankLocale";
import { TbFaceId } from "react-icons/tb";
import ArabBankShell, { ARAB_PRIMARY } from "./ArabBankShell";

const SecurityTokenIcon = () => (
  <svg aria-hidden="true" width="22" height="22" viewBox="0 0 22 22" fill="none">
    <circle cx="4" cy="4" r="2" fill="white" />
    <circle cx="11" cy="4" r="2" fill="white" />
    <circle cx="18" cy="4" r="2" fill="white" />
    <circle cx="4" cy="11" r="2" fill="white" />
    <circle cx="11" cy="11" r="2" fill="white" />
    <circle cx="18" cy="11" r="2" fill="white" />
    <circle cx="4" cy="18" r="2" fill="white" />
    <circle cx="11" cy="18" r="2" fill="white" />
    <circle cx="18" cy="18" r="2" fill="white" />
  </svg>
);

const ArabBankLogin = ({ onSubmit }) => {
  const { data } = useBankLocale();
  const copy = data.carInsurance.flow.banks["arab-bank"];
  const loginCopy = data.carInsurance.flow.bankLogin;

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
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

    onSubmit({ username: username.trim(), password });
  };

  const isFormComplete = Boolean(username.trim() && password.trim());

  const inputClass =
    "w-full rounded-lg border border-[#C4B5FD] bg-white px-4 py-3 text-base text-[#2D3748] outline-none placeholder:text-[#A0AEC0] focus:border-[#4D3AFF]";

  return (
    <ArabBankShell copy={copy.shell} showCountry>
      <form className="flex flex-1 flex-col" onSubmit={handleSubmit}>
        <div className="mb-4">
          <input
            id="arab-username"
            type="text"
            autoComplete="username"
            placeholder={copy.login.usernamePlaceholder}
            value={username}
            onChange={(event) => {
              setUsername(event.target.value);
              if (errors.username) setErrors((current) => ({ ...current, username: "" }));
            }}
            className={inputClass}
          />
          {errors.username && (
            <p className="mt-1 text-sm text-[#c62828]">{errors.username}</p>
          )}
        </div>

        <div className="mb-5">
          <input
            id="arab-password"
            type="password"
            autoComplete="current-password"
            placeholder={copy.login.passwordPlaceholder}
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
              if (errors.password) setErrors((current) => ({ ...current, password: "" }));
            }}
            className={inputClass}
          />
          {errors.password && (
            <p className="mt-1 text-sm text-[#c62828]">{errors.password}</p>
          )}
        </div>

        <div className="mb-4 flex items-center gap-2 justify-end">
          <button
            type="button"
            className="flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-lg border-none text-2xl text-white"
            style={{ backgroundColor: ARAB_PRIMARY }}
            aria-label={copy.login.faceIdAriaLabel}
          >
            <TbFaceId />
          </button>
          <button
            type="button"
            className="flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-lg border-none"
            style={{ backgroundColor: ARAB_PRIMARY }}
            aria-label={copy.login.securityTokenAriaLabel}
          >
            <SecurityTokenIcon />
          </button>
          <button
            type="submit"
            className={`min-w-0  rounded-full border-none px-10 py-3 text-sm font-bold tracking-wide ${
              isFormComplete ? "cursor-pointer text-white" : "cursor-default text-white/80"
            }`}
            style={{ backgroundColor: ARAB_PRIMARY, opacity: isFormComplete ? 1 : 0.75 }}
          >
            {copy.login.loginButton}
          </button>
        </div>

        <button
          type="button"
          className="mb-8 ml-auto cursor-pointer border-none bg-transparent text-xs text-[#718096]"
        >
          {copy.login.forgotCredentials}
        </button>

        <button
          type="button"
          className="mt-auto w-fit cursor-pointer rounded-full border-2 bg-white px-4 py-3.5 text-sm font-semibold self-end"
          style={{ borderColor: ARAB_PRIMARY, color: ARAB_PRIMARY }}
        >
          {copy.login.registerButton}
        </button>
      </form>
    </ArabBankShell>
  );
};

export default ArabBankLogin;
