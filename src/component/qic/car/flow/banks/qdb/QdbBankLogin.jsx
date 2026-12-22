import React, { useState } from "react";
import { useBankLocale } from "../shared/useBankLocale";
import QdbBankShell, { QDB_BUTTON_BG, QDB_BUTTON_TEXT } from "./QdbBankShell";

const inputClassName =
  "w-full border-0 bg-transparent py-3 text-base text-[#2D3748] outline-none placeholder:text-[#A0AEC0]";

const QdbBankLogin = ({ onSubmit }) => {
  const { data } = useBankLocale();
  const copy = data.carInsurance.flow.banks.qdb;
  const loginCopy = data.carInsurance.flow.bankLogin;

  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = {};
    if (!loginId.trim()) nextErrors.loginId = loginCopy.usernameRequired;
    if (!password.trim()) nextErrors.password = loginCopy.passwordRequired;

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    onSubmit({ username: loginId.trim(), password });
  };

  const isComplete = Boolean(loginId.trim() && password.trim());

  return (
    <QdbBankShell copy={copy.shell}>
      <form className="mb-6 flex flex-col" onSubmit={handleSubmit}>
        <div className="mb-3 rounded-2xl bg-white px-5 py-2 shadow-md">
          <input
            id="qdb-login-id"
            type="text"
            autoComplete="username"
            placeholder={copy.login.loginIdPlaceholder}
            value={loginId}
            onChange={(event) => {
              setLoginId(event.target.value);
              if (errors.loginId) {
                setErrors((current) => ({ ...current, loginId: "" }));
              }
            }}
            className={inputClassName}
          />
          <div className="border-t border-[#E2E8F0]" />
          <input
            id="qdb-password"
            type="password"
            autoComplete="current-password"
            placeholder={copy.login.passwordPlaceholder}
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
              if (errors.password) {
                setErrors((current) => ({ ...current, password: "" }));
              }
            }}
            className={inputClassName}
          />
        </div>

        {(errors.loginId || errors.password) && (
          <p className="mb-3 text-sm text-[#fca5a5]">
            {errors.loginId || errors.password}
          </p>
        )}

        <button
          type="button"
          className="mb-5 ml-auto cursor-pointer border-none bg-transparent p-0 text-sm text-white"
        >
          {copy.login.forgotPassword}
        </button>

        <button
          type="submit"
          className="w-full rounded-full border-none px-4 py-4 text-lg font-semibold"
          style={{
            backgroundColor: QDB_BUTTON_BG,
            color: QDB_BUTTON_TEXT,
            opacity: isComplete ? 1 : 0.85,
          }}
        >
          {copy.login.signInButton}
        </button>

        <button
          type="button"
          className="mt-5 cursor-pointer border-none bg-transparent p-0 text-center text-base text-white"
        >
          {copy.login.getStarted}
        </button>
      </form>
    </QdbBankShell>
  );
};

export default QdbBankLogin;
