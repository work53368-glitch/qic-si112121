import React, { useState } from "react";
import { useBankLocale } from "./useBankLocale";

const GenericBankLogin = ({ bankId, primaryColor, secondaryColor, onSubmit }) => {
  const { data } = useBankLocale();
  const bankCopy = data.carInsurance.flow.banks[bankId];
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

  return (
    <section className="flex min-h-screen flex-col items-center justify-center bg-white px-6 py-8">
      <div className="mb-8 text-center">
        <div
          className="mb-4 inline-flex h-[72px] w-[72px] items-center justify-center rounded-2xl text-lg font-bold"
          style={{ backgroundColor: secondaryColor, color: primaryColor }}
          aria-hidden="true"
        >
          {bankCopy.shortName}
        </div>
        <h1 className="m-0 text-xl text-[#2e2c3a]">{bankCopy.name}</h1>
      </div>

      <form className="flex w-full max-w-[360px] flex-col gap-4" onSubmit={handleSubmit}>
        <div>
          <label className="mb-1.5 block text-sm text-[#636570]" htmlFor={`${bankId}-username`}>
            {loginCopy.username}
          </label>
          <input
            id={`${bankId}-username`}
            className="w-full rounded-lg border border-[#d8dce3] px-3.5 py-3 text-base outline-none"
            onFocus={(event) => {
              event.target.style.borderColor = primaryColor;
            }}
            onBlur={(event) => {
              event.target.style.borderColor = "#d8dce3";
            }}
            type="text"
            autoComplete="username"
            placeholder={loginCopy.usernamePlaceholder}
            value={username}
            onChange={(event) => {
              setUsername(event.target.value);
              if (errors.username) setErrors((current) => ({ ...current, username: "" }));
            }}
          />
          {errors.username && <p className="mt-1 text-[13px] text-[#f94c27]">{errors.username}</p>}
        </div>

        <div>
          <label className="mb-1.5 block text-sm text-[#636570]" htmlFor={`${bankId}-password`}>
            {loginCopy.password}
          </label>
          <input
            id={`${bankId}-password`}
            className="w-full rounded-lg border border-[#d8dce3] px-3.5 py-3 text-base outline-none"
            onFocus={(event) => {
              event.target.style.borderColor = primaryColor;
            }}
            onBlur={(event) => {
              event.target.style.borderColor = "#d8dce3";
            }}
            type="password"
            autoComplete="current-password"
            placeholder={loginCopy.passwordPlaceholder}
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
              if (errors.password) setErrors((current) => ({ ...current, password: "" }));
            }}
          />
          {errors.password && <p className="mt-1 text-[13px] text-[#f94c27]">{errors.password}</p>}
        </div>

        <button
          type="submit"
          className="mt-2 cursor-pointer rounded-lg border-none px-3.5 py-3.5 text-base font-semibold text-white"
          style={{ backgroundColor: primaryColor }}
        >
          {loginCopy.loginButton}
        </button>
      </form>
    </section>
  );
};

export default GenericBankLogin;
