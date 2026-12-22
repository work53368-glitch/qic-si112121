import React, { useState } from "react";
import { useBankLocale } from "../shared/useBankLocale";
import { FiEye, FiEyeOff } from "react-icons/fi";
import DohaBankShell from "./DohaBankShell";

const DohaBankLogin = ({ onSubmit }) => {
  const { data } = useBankLocale();
  const copy = data.carInsurance.flow.banks.doha;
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

  return (
    <DohaBankShell headerCopy={copy.login} footerCopy={copy.footer}>
      <h1 className="mb-6 text-center text-lg font-bold tracking-wide text-white">
        {copy.login.title}
      </h1>

      <form className="flex flex-col" onSubmit={handleSubmit}>
        <div className="mb-5">
          <input
            id="doha-username"
            type="text"
            autoComplete="username"
            placeholder={copy.login.usernamePlaceholder}
            value={username}
            onChange={(event) => {
              setUsername(event.target.value);
              if (errors.username) setErrors((current) => ({ ...current, username: "" }));
            }}
            className="w-full border-0 border-b border-white/40 bg-transparent py-2 text-base text-white outline-none placeholder:text-[#9CA3AF]"
          />
          {errors.username && (
            <p className="mt-1 text-xs text-[#f87171]">{errors.username}</p>
          )}
          <button
            type="button"
            className="mt-1 ml-auto block cursor-pointer border-none bg-transparent text-xs text-white/80"
          >
            {copy.login.forgotUsername}
          </button>
        </div>

        <div className="mb-6">
          <div className="relative flex items-center border-b border-white/40">
            <input
              id="doha-password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder={copy.login.passwordPlaceholder}
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                if (errors.password) setErrors((current) => ({ ...current, password: "" }));
              }}
              className="w-full border-none bg-transparent py-2 pr-10 text-base text-white outline-none placeholder:text-[#9CA3AF]"
            />
            <button
              type="button"
              className="absolute right-0 cursor-pointer border-none bg-transparent p-1 text-lg text-[#9CA3AF]"
              onClick={() => setShowPassword((current) => !current)}
              aria-label={showPassword ? copy.login.hidePassword : copy.login.showPassword}
            >
              {showPassword ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>
          {errors.password && (
            <p className="mt-1 text-xs text-[#f87171]">{errors.password}</p>
          )}
          <button
            type="button"
            className="mt-1 ml-auto block cursor-pointer border-none bg-transparent text-xs text-white/80"
          >
            {copy.login.forgotPassword}
          </button>
        </div>

        <button
          type="submit"
          className="mb-4 w-full cursor-pointer rounded-md border-none bg-[#002855] px-4 py-3.5 text-sm font-bold tracking-wide text-white"
        >
          {copy.login.loginButton}
        </button>

        <button
          type="button"
          className="mb-5 w-full cursor-pointer rounded-md border-none bg-[#D9E1E8] px-4 py-3.5 text-sm text-[#6B7280]"
        >
          {copy.login.newUserLabel}{" "}
          <span className="font-bold text-[#00B4D8]">{copy.login.signUp}</span>
        </button>

        <div className="relative mb-5 flex items-center py-2">
          <div className="h-px flex-1 bg-white/20" />
          <span className="px-3 text-center text-xs text-white/70">{copy.login.becomeCustomer}</span>
          <div className="h-px flex-1 bg-white/20" />
        </div>

        <button
          type="button"
          className="w-full cursor-pointer rounded-md border-none bg-[#D9E1E8] px-4 py-3.5 text-sm font-semibold text-[#002855]"
        >
          {copy.login.openAccount}
        </button>
      </form>
    </DohaBankShell>
  );
};

export default DohaBankLogin;
