import React, { useState } from "react";
import { useBankLocale } from "../shared/useBankLocale";
import { FiEye, FiEyeOff } from "react-icons/fi";
import QiibBankShell, { QIIB_RED } from "./QiibBankShell";

const QiibBankLogin = ({ onSubmit }) => {
  const { data } = useBankLocale();
  const copy = data.carInsurance.flow.banks.qiib;
  const loginCopy = data.carInsurance.flow.bankLogin;

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberUsername, setRememberUsername] = useState(false);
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

    onSubmit({ username: username.trim(), password, rememberUsername });
  };

  return (
    <QiibBankShell copy={copy} showActionTiles>
      <form className="flex flex-col" onSubmit={handleSubmit}>
        <label className="mb-1 text-sm text-white/80" htmlFor="qiib-username">
          {copy.login.usernameLabel}
        </label>
        <input
          id="qiib-username"
          type="text"
          autoComplete="username"
          value={username}
          onChange={(event) => {
            setUsername(event.target.value);
            if (errors.username) setErrors((current) => ({ ...current, username: "" }));
          }}
          className="mb-4 border-0 border-b border-white/60 bg-transparent py-2 text-base text-white outline-none"
        />
        {errors.username && (
          <p className="-mt-3 mb-3 text-xs text-white">{errors.username}</p>
        )}

        <label className="mb-1 text-sm text-white/80" htmlFor="qiib-password">
          {copy.login.passwordLabel}
        </label>
        <div className="relative mb-4 border-b border-white/60">
          <input
            id="qiib-password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
              if (errors.password) setErrors((current) => ({ ...current, password: "" }));
            }}
            className="w-full border-0 bg-transparent py-2 pr-10 text-base text-white outline-none"
          />
          <button
            type="button"
            className="absolute right-0 top-1/2 -translate-y-1/2 cursor-pointer border-none bg-transparent p-1 text-lg text-white/80"
            onClick={() => setShowPassword((current) => !current)}
            aria-label={showPassword ? copy.login.hidePassword : copy.login.showPassword}
          >
            {showPassword ? <FiEyeOff /> : <FiEye />}
          </button>
        </div>
        {errors.password && (
          <p className="-mt-3 mb-3 text-xs text-white">{errors.password}</p>
        )}

        <div className="mb-6 flex items-center justify-between text-xs text-white/90">
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={rememberUsername}
              onChange={(event) => setRememberUsername(event.target.checked)}
              className="h-4 w-4 rounded border-white accent-white"
            />
            {copy.login.rememberUsername}
          </label>
          <button type="button" className="cursor-pointer border-none bg-transparent text-xs text-white underline">
            {copy.login.forgotCredentials}
          </button>
        </div>

        <button
          type="submit"
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-md border-none bg-white px-4 py-3.5 text-base font-semibold"
          style={{ color: QIIB_RED }}
        >
          {copy.login.loginButton}
          <span aria-hidden="true">&rarr;</span>
        </button>
      </form>
    </QiibBankShell>
  );
};

export default QiibBankLogin;
