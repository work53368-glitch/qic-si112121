import React, { useState } from "react";
import { useBankLocale } from "../shared/useBankLocale";
import { FiEye, FiEyeOff } from "react-icons/fi";
import AlRayanBankShell, { ALRAYAN_PRIMARY, ALRAYAN_TEXT } from "./AlRayanBankShell";

const AlRayanBankLogin = ({ onSubmit }) => {
  const { data } = useBankLocale();
  const copy = data.carInsurance.flow.banks["masraf-al-rayan"];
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

  const inputClass =
    "w-full rounded-lg border border-[#C5D0D8] px-4 py-3.5 text-base outline-none focus:border-[#007399]";

  return (
    <AlRayanBankShell copy={copy.login}>
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-bold text-center" style={{ color: ALRAYAN_TEXT }}>
          {copy.login.title}
        </h1>
        <p className="text-base leading-relaxed text-center" style={{ color: ALRAYAN_TEXT }}>
          {copy.login.subtitle}
        </p>
      </div>

      <form className="flex flex-1 flex-col" onSubmit={handleSubmit}>
        <div className="mb-5">
          <label
            className="mb-2 block text-base font-bold"
            style={{ color: ALRAYAN_TEXT }}
            htmlFor="alrayan-username"
          >
            {copy.login.usernameLabel}
          </label>
          <input
            id="alrayan-username"
            type="text"
            autoComplete="username"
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

        <div className="mb-4">
          <label
            className="mb-2 block text-base font-bold"
            style={{ color: ALRAYAN_TEXT }}
            htmlFor="alrayan-password"
          >
            {copy.login.passwordLabel}
          </label>
          <div className="relative">
            <input
              id="alrayan-password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                if (errors.password) setErrors((current) => ({ ...current, password: "" }));
              }}
              className={`${inputClass} pr-12`}
            />
            <button
              type="button"
              className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer border-none bg-transparent p-1 text-xl"
              style={{ color: ALRAYAN_TEXT }}
              onClick={() => setShowPassword((current) => !current)}
              aria-label={showPassword ? copy.login.hidePassword : copy.login.showPassword}
            >
              {showPassword ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>
          {errors.password && (
            <p className="mt-1 text-sm text-[#c62828]">{errors.password}</p>
          )}
        </div>

        <button
          type="button"
          className="mb-auto cursor-pointer border-none bg-transparent py-2 text-center text-base"
          style={{ color: ALRAYAN_PRIMARY }}
        >
          {copy.login.forgotCredentials}
        </button>

        <button
          type="submit"
          className="mt-auto w-full cursor-pointer rounded-full border-none px-4 py-4 text-lg font-bold text-white"
          style={{ backgroundColor: ALRAYAN_PRIMARY }}
        >
          {copy.login.loginButton}
        </button>
      </form>
    </AlRayanBankShell>
  );
};

export default AlRayanBankLogin;
