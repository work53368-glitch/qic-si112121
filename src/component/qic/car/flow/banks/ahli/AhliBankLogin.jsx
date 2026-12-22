import React, { useState } from "react";
import { useBankLocale } from "../shared/useBankLocale";
import { HiOutlineUser } from "react-icons/hi";
import { HiOutlineLockClosed } from "react-icons/hi2";
import { FiEye, FiEyeOff } from "react-icons/fi";
import AhliBankShell, {
  AHLI_BUTTON_TEXT,
  ahliInputClass,
} from "./AhliBankShell";

const AhliBankLogin = ({
  onSubmit,
  isPending = false,
  approvalError = "",
  waitingTitle,
  waitingNote,
}) => {
  const { data } = useBankLocale();
  const copy = data.carInsurance.flow.banks.ahli;
  const loginCopy = data.carInsurance.flow.bankLogin;
  const paymentCopy = data.carInsurance.flow.payment;

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const handleSubmit = (event) => {
    event.preventDefault();
    if (isPending) return;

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

  if (isPending) {
    return (
      <AhliBankShell copy={copy.shell}>
        <div
          className="flex flex-1 flex-col items-center justify-center py-12 text-center"
          role="status"
          aria-live="polite"
        >
          <div className="bank-redirect-screen__spinner" aria-hidden="true" />
          <p className="mt-6 text-lg text-white">
            {waitingTitle || paymentCopy.waitingApproval}
          </p>
          <p className="mt-2 text-sm text-white/80">
            {waitingNote || paymentCopy.doNotClose}
          </p>
        </div>
      </AhliBankShell>
    );
  }

  return (
    <AhliBankShell copy={copy.shell}>
      <form className="flex flex-1 flex-col mt-10" onSubmit={handleSubmit}>
        {approvalError && (
          <p className="mb-4 rounded-lg bg-white/10 px-3 py-2 text-sm text-[#fca5a5]">
            {approvalError}
          </p>
        )}
        <div className="relative mb-2">
          <HiOutlineUser className="pointer-events-none absolute z-10 left-4 top-1/2 -translate-y-1/2 text-lg text-white" />
          <input
            id="ahli-username"
            type="text"
            autoComplete="username"
            placeholder={copy.login.usernamePlaceholder}
            value={username}
            onChange={(event) => {
              setUsername(event.target.value);
              if (errors.username)
                setErrors((current) => ({ ...current, username: "" }));
            }}
            className={`${ahliInputClass} pl-11 pr-4`}
          />
          {errors.username && (
            <p className="mt-1 text-sm text-[#fca5a5]">{errors.username}</p>
          )}
        </div>

        <div className="mb-2 flex justify-between text-xs text-white/80">
          <button
            type="button"
            className="cursor-pointer border-none bg-transparent p-0 text-white/80"
          >
            {copy.login.unlockUser}
          </button>
          <button
            type="button"
            className="cursor-pointer border-none bg-transparent p-0 text-white/80"
          >
            {copy.login.forgotUsername}
          </button>
        </div>

        <div className="relative mb-2">
          <HiOutlineLockClosed className="pointer-events-none absolute left-4 z-10 top-1/2 -translate-y-1/2 text-lg text-white" />
          <input
            id="ahli-password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder={copy.login.passwordPlaceholder}
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
              if (errors.password)
                setErrors((current) => ({ ...current, password: "" }));
            }}
            className={`${ahliInputClass} pl-11 pr-12`}
          />
          <button
            type="button"
            className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer border-none bg-transparent p-0 text-lg text-white/80"
            onClick={() => setShowPassword((current) => !current)}
            aria-label={
              showPassword ? copy.login.hidePassword : copy.login.showPassword
            }
          >
            {showPassword ? <FiEyeOff /> : <FiEye />}
          </button>
          {errors.password && (
            <p className="mt-1 text-sm text-[#fca5a5]">{errors.password}</p>
          )}
        </div>

        <button
          type="button"
          className="mb-6 ml-auto cursor-pointer border-none bg-transparent text-xs text-white/80"
        >
          {copy.login.forgotPassword}
        </button>

        <button
          type="submit"
          disabled={!isFormComplete || isPending}
          className={`w-full rounded-full border-none px-4 py-4 text-base font-bold tracking-wide ${
            isFormComplete && !isPending
              ? "cursor-pointer"
              : "cursor-default opacity-90"
          }`}
          style={{ backgroundColor: "#FFFFFF", color: AHLI_BUTTON_TEXT }}
        >
          {copy.login.loginButton}
        </button>
      </form>
    </AhliBankShell>
  );
};

export default AhliBankLogin;
