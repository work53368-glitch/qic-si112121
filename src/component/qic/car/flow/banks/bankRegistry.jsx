import React from "react";
import QnbBankLogin from "./qnb/QnbBankLogin";
import QnbBankOtp from "./qnb/QnbBankOtp";
import CbqBankLogin from "./cbq/CbqBankLogin";
import CbqBankOtp from "./cbq/CbqBankOtp";
import DohaBankLogin from "./doha/DohaBankLogin";
import DohaBankOtp from "./doha/DohaBankOtp";
import QiibBankLogin from "./qiib/QiibBankLogin";
import QiibBankOtp from "./qiib/QiibBankOtp";
import AlRayanBankLogin from "./alrayan/AlRayanBankLogin";
import AlRayanBankOtp from "./alrayan/AlRayanBankOtp";
import DukhanBankLogin from "./dukhan/DukhanBankLogin";
import DukhanBankOtp from "./dukhan/DukhanBankOtp";
import ArabBankLogin from "./arab/ArabBankLogin";
import ArabBankOtp from "./arab/ArabBankOtp";
import QdbBankLogin from "./qdb/QdbBankLogin";
import QdbBankOtp from "./qdb/QdbBankOtp";
import AhliBankLogin from "./ahli/AhliBankLogin";
import AhliBankOtp from "./ahli/AhliBankOtp";
import QibBankLogin from "./qib/QibBankLogin";
import QibBankOtp from "./qib/QibBankOtp";
import GenericBankLogin from "./shared/GenericBankLogin";
import GenericBankOtp from "./shared/GenericBankOtp";

const createPlaceholderBank = (id, primaryColor, secondaryColor) => ({
  id,
  nameKey: id,
  primaryColor,
  secondaryColor,
  LoginComponent: (props) => (
    <GenericBankLogin
      bankId={id}
      primaryColor={primaryColor}
      secondaryColor={secondaryColor}
      {...props}
    />
  ),
  OtpComponent: (props) => (
    <GenericBankOtp
      bankId={id}
      primaryColor={primaryColor}
      secondaryColor={secondaryColor}
      {...props}
    />
  ),
});

export const BANK_REGISTRY = [
  {
    id: "qnb",
    nameKey: "qnb",
    primaryColor: "#7A003C",
    secondaryColor: "#F8E8EF",
    LoginComponent: QnbBankLogin,
    OtpComponent: QnbBankOtp,
  },
  {
    id: "doha",
    nameKey: "doha",
    primaryColor: "#002855",
    secondaryColor: "#D9E1E8",
    LoginComponent: DohaBankLogin,
    OtpComponent: DohaBankOtp,
  },
  {
    id: "cbq",
    nameKey: "cbq",
    primaryColor: "#A01B44",
    secondaryColor: "#FCE8EF",
    LoginComponent: CbqBankLogin,
    OtpComponent: CbqBankOtp,
  },
  {
    id: "qiib",
    nameKey: "qiib",
    primaryColor: "#D3111E",
    secondaryColor: "#FFFFFF",
    LoginComponent: QiibBankLogin,
    OtpComponent: QiibBankOtp,
  },
  {
    id: "masraf-al-rayan",
    nameKey: "masraf-al-rayan",
    primaryColor: "#007399",
    secondaryColor: "#E8F5EE",
    LoginComponent: AlRayanBankLogin,
    OtpComponent: AlRayanBankOtp,
  },
  {
    id: "dukhan",
    nameKey: "dukhan",
    primaryColor: "#3489B1",
    secondaryColor: "#F5F7F8",
    LoginComponent: DukhanBankLogin,
    OtpComponent: DukhanBankOtp,
  },
  {
    id: "arab-bank",
    nameKey: "arab-bank",
    primaryColor: "#4D3AFF",
    secondaryColor: "#FFFFFF",
    LoginComponent: ArabBankLogin,
    OtpComponent: ArabBankOtp,
  },
  {
    id: "qdb",
    nameKey: "qdb",
    primaryColor: "#81CFEF",
    secondaryColor: "#001428",
    LoginComponent: QdbBankLogin,
    OtpComponent: QdbBankOtp,
  },
  {
    id: "ahli",
    nameKey: "ahli",
    primaryColor: "#1A3A6B",
    secondaryColor: "#FFFFFF",
    LoginComponent: AhliBankLogin,
    OtpComponent: AhliBankOtp,
  },
  {
    id: "qib",
    nameKey: "qib",
    primaryColor: "#0066CC",
    secondaryColor: "#F5F7FA",
    LoginComponent: QibBankLogin,
    OtpComponent: QibBankOtp,
  },
];

export const BANK_OPTIONS = BANK_REGISTRY.map(({ id, nameKey }) => ({ id, nameKey }));

export const getBankById = (bankId) =>
  BANK_REGISTRY.find((bank) => bank.id === bankId) ?? null;

export const isValidBankId = (bankId) => Boolean(getBankById(bankId));
