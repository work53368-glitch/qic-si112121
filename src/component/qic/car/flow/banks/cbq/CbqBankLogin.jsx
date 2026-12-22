import React, { useState } from "react";
import { useBankLocale } from "../shared/useBankLocale";
import { IoClose } from "react-icons/io5";
import { FiEye, FiEyeOff } from "react-icons/fi";

const CBQ_PRIMARY = "#A01B44";

const CbqBankLogin = ({ onSubmit }) => {
  const { data } = useBankLocale();
  const copy = data.carInsurance.flow.banks.cbq.login;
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
    <section className="flex min-h-screen flex-col bg-[#f3f3f3] font-sans">
      <div className="mx-auto flex w-full max-w-lg flex-1 flex-col">
        <div className="rounded-b-2xl bg-[#A01B44] px-4 pb-6 pt-4">
          <div className="relative flex items-center justify-center">
            <button
              type="button"
              className="absolute left-0 cursor-pointer border-none bg-transparent p-1 text-2xl text-white"
              aria-label={copy.closeAriaLabel}
            >
              <IoClose />
            </button>
            <h1 className="m-0 text-base font-medium text-white">{copy.headerTitle}</h1>
          </div>
        </div>

        <div className="flex flex-1 flex-col px-4 pb-8 pt-6">
          <p className="mb-2 text-center text-xs font-medium tracking-wide text-[#555]">
            {copy.stepLabel}
          </p>
          <div className="mx-auto mb-6 flex w-28 gap-1.5">
            <span className="h-1.5 flex-1 rounded-full bg-[#A01B44]" />
            <span className="h-1.5 flex-1 rounded-full bg-[#d9d9d9]" />
          </div>

          <div className="mx-auto w-full max-w-md rounded-xl border border-[#e5e5e5] bg-white p-5 shadow-sm">
            <h2 className="mb-5 text-lg font-bold text-[#222]">{copy.formTitle}</h2>

            <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
              <div>
                <input
                  id="cbq-username"
                  type="text"
                  autoComplete="username"
                  placeholder={copy.usernamePlaceholder}
                  value={username}
                  onChange={(event) => {
                    setUsername(event.target.value);
                    if (errors.username) setErrors((current) => ({ ...current, username: "" }));
                  }}
                  className="w-full rounded-lg border border-[#d0d0d0] px-4 py-3 text-base outline-none placeholder:text-[#888] focus:border-[#A01B44]"
                />
                {errors.username && (
                  <p className="mt-1 text-xs text-[#c62828]">{errors.username}</p>
                )}
                <button
                  type="button"
                  className="mt-1.5 ml-auto block cursor-pointer border-none bg-transparent text-sm italic text-[#A01B44]"
                >
                  {copy.forgotUsername}
                </button>
              </div>

              <div>
                <div className="relative">
                  <input
                    id="cbq-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder={copy.passwordPlaceholder}
                    value={password}
                    onChange={(event) => {
                      setPassword(event.target.value);
                      if (errors.password) setErrors((current) => ({ ...current, password: "" }));
                    }}
                    className="w-full rounded-lg border border-[#d0d0d0] px-4 py-3 pr-20 text-base outline-none placeholder:text-[#888] focus:border-[#A01B44]"
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 flex -translate-y-1/2 cursor-pointer items-center gap-1 border-none bg-transparent text-sm text-[#888]"
                    onClick={() => setShowPassword((current) => !current)}
                  >
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                    {copy.showPassword}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1 text-xs text-[#c62828]">{errors.password}</p>
                )}
                <button
                  type="button"
                  className="mt-1.5 ml-auto block cursor-pointer border-none bg-transparent text-sm italic text-[#A01B44]"
                >
                  {copy.forgotPassword}
                </button>
              </div>

              <button
                type="submit"
                className="mx-auto mt-2 w-44 cursor-pointer rounded-full border-none px-6 py-3 text-base font-semibold text-white"
                style={{ backgroundColor: CBQ_PRIMARY }}
              >
                {copy.loginButton}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CbqBankLogin;
