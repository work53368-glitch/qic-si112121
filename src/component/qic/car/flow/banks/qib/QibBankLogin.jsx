import React, { useState } from "react";
import { useBankLocale } from "../shared/useBankLocale";
import { FiEye, FiEyeOff } from "react-icons/fi";
import QibBankShell, { QIB_BUTTON_BG, QIB_PRIMARY, qibInputClass } from "./QibBankShell";

const QibBankLogin = ({ onSubmit }) => {
  const { data } = useBankLocale();
  const copy = data.carInsurance.flow.banks.qib;
  const loginCopy = data.carInsurance.flow.bankLogin;

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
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

  return (
    <QibBankShell copy={copy.login} showSubtitle>
      <form className="flex flex-1 flex-col" onSubmit={handleSubmit}>
        <div className="mb-4">
          <input
            id="qib-username"
            type="text"
            autoComplete="username"
            placeholder={copy.login.usernamePlaceholder}
            value={username}
            onChange={(event) => {
              setUsername(event.target.value);
              if (errors.username) setErrors((current) => ({ ...current, username: "" }));
            }}
            className={qibInputClass}
          />
          {errors.username && (
            <p className="mt-1 text-right text-sm text-[#c62828]">{errors.username}</p>
          )}
        </div>

        <div className="relative mb-8">
          <input
            id="qib-password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder={copy.login.passwordPlaceholder}
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
              if (errors.password) setErrors((current) => ({ ...current, password: "" }));
            }}
            className={`${qibInputClass} pl-12`}
          />
          <button
            type="button"
            className="absolute left-4 top-1/2 -translate-y-1/2 cursor-pointer border-none bg-transparent p-0 text-lg text-[#718096]"
            onClick={() => setShowPassword((current) => !current)}
            aria-label={showPassword ? copy.login.hidePassword : copy.login.showPassword}
          >
            {showPassword ? <FiEyeOff /> : <FiEye />}
          </button>
          {errors.password && (
            <p className="mt-1 text-right text-sm text-[#c62828]">{errors.password}</p>
          )}
        </div>

        <button
          type="submit"
          className="mb-auto w-full rounded-2xl border-none px-4 py-4 text-lg font-semibold text-white"
          style={{
            backgroundColor: isFormComplete ? QIB_PRIMARY : QIB_BUTTON_BG,
          }}
        >
          {copy.login.loginButton}
        </button>

        <button
          type="button"
          className="mt-8 cursor-pointer border-none bg-transparent text-center text-base font-medium"
          style={{ color: QIB_PRIMARY }}
        >
          {copy.login.helpLink}
        </button>
      </form>
    </QibBankShell>
  );
};

export default QibBankLogin;
