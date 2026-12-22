import React, { useState } from "react";
import { useBankLocale } from "../shared/useBankLocale";
import { FiEye, FiEyeOff } from "react-icons/fi";
import DukhanBankShell, { DUKHAN_PRIMARY } from "./DukhanBankShell";

const DukhanBankLogin = ({ onSubmit }) => {
  const { data } = useBankLocale();
  const copy = data.carInsurance.flow.banks.dukhan;
  const loginCopy = data.carInsurance.flow.bankLogin;

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [saveLogin, setSaveLogin] = useState(false);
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

    onSubmit({ username: username.trim(), password, saveLogin });
  };

  const isFormComplete = Boolean(username.trim() && password.trim());

  const inputClass =
    "w-full rounded-xl border border-[#E2E8F0] bg-white px-4 py-3.5 text-base text-[#4A5568] outline-none placeholder:text-[#A0AEC0] focus:border-[#3489B1]";

  return (
    <DukhanBankShell copy={copy.login}>
      <form className="flex flex-1 flex-col" onSubmit={handleSubmit}>
        <div className="relative mb-4">
          <input
            id="dukhan-username"
            type="text"
            autoComplete="username"
            placeholder={copy.login.usernamePlaceholder}
            value={username}
            onChange={(event) => {
              setUsername(event.target.value);
              if (errors.username) setErrors((current) => ({ ...current, username: "" }));
            }}
            className={`${inputClass} pr-28`}
          />
          <label className="absolute right-3 top-1/2 flex -translate-y-1/2 cursor-pointer flex-col items-end gap-0.5">
            <span className="text-[10px] text-[#A0AEC0]">{copy.login.saveLogin}</span>
            <input
              type="checkbox"
              checked={saveLogin}
              onChange={(event) => setSaveLogin(event.target.checked)}
              className="peer sr-only"
            />
            <span className="relative h-5 w-9 rounded-full bg-[#CBD5E0] after:absolute after:start-0.5 after:top-0.5 after:h-4 after:w-4 after:rounded-full after:bg-white after:transition peer-checked:bg-[#3489B1] peer-checked:after:translate-x-4" />
          </label>
          {errors.username && (
            <p className="mt-1 text-sm text-[#c62828]">{errors.username}</p>
          )}
        </div>

        <div className="relative mb-2">
          <input
            id="dukhan-password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder={copy.login.passwordPlaceholder}
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
              if (errors.password) setErrors((current) => ({ ...current, password: "" }));
            }}
            className={`${inputClass} pr-12`}
          />
          <button
            type="button"
            className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer border-none bg-transparent p-1 text-lg text-[#4A5568]"
            onClick={() => setShowPassword((current) => !current)}
            aria-label={showPassword ? copy.login.hidePassword : copy.login.showPassword}
          >
            {showPassword ? <FiEyeOff /> : <FiEye />}
          </button>
          {errors.password && (
            <p className="mt-1 text-sm text-[#c62828]">{errors.password}</p>
          )}
        </div>

        <button
          type="button"
          className="mb-8 ml-auto cursor-pointer border-none bg-transparent text-sm font-semibold"
          style={{ color: DUKHAN_PRIMARY }}
        >
          {copy.login.forgotCredentials}
        </button>

        <button
          type="submit"
          className={`mb-4 w-full rounded-full border-none px-4 py-4 text-lg font-semibold ${
            isFormComplete
              ? "cursor-pointer bg-[#3B96C7] text-white"
              : "cursor-default bg-[#B8D4E8] text-[#5A7A8F]"
          }`}
        >
          {copy.login.loginButton}
        </button>

        <button
          type="button"
          className="mt-auto w-full cursor-pointer rounded-full border-2 bg-white px-4 py-4 text-lg font-semibold"
          style={{ borderColor: DUKHAN_PRIMARY, color: DUKHAN_PRIMARY }}
        >
          {copy.login.registerButton}
        </button>
      </form>
    </DukhanBankShell>
  );
};

export default DukhanBankLogin;
