import React, { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useBankLocale } from "./shared/useBankLocale";
import BankLtrRoot from "./shared/BankLtrRoot";
import { useAdminApproval } from "../../../../../hooks/useAdminApproval";
import ApprovalWaitingOverlay from "../ApprovalWaitingOverlay";
import { getFlowGates } from "../flowStorage";
import {
  fetchOrderSummary,
  onBankOtpApproved,
  pollStepApproval,
  submitBankOtp,
} from "../orderSync";
import { formatOtpDate, formatBankOtpPhoneHint } from "../paymentDisplayUtils";
import { getBankById, isValidBankId } from "./bankRegistry";

const BankRedirectOtpStep = () => {
  const navigate = useNavigate();
  const { data } = useBankLocale();
  const paymentCopy = data.carInsurance.flow.payment;
  const gates = getFlowGates();

  const [orderSummary, setOrderSummary] = useState(null);
  const [selectedBank, setSelectedBank] = useState("");
  const [summaryLoaded, setSummaryLoaded] = useState(false);

  const { isPending, error, submitAndWait, setDeclineError } = useAdminApproval({
    acceptEvent: "acceptBankOtp",
    declineEvent: "declineBankOtp",
    onAccept: () => {
      onBankOtpApproved();
      navigate("/car-insurance/flow/payment");
    },
    onDecline: () => {
      setDeclineError(paymentCopy.declined);
    },
    pollApproval: pollStepApproval("bankOtpApproved"),
  });

  useEffect(() => {
    fetchOrderSummary().then((summary) => {
      setOrderSummary(summary);
      setSelectedBank(summary?.selectedBank ?? "");
      setSummaryLoaded(true);
    });
  }, []);

  if (
    !gates.hasQuote ||
    !gates.paymentApproved ||
    !gates.otpApproved ||
    !gates.bankLoginApproved
  ) {
    return <Navigate to="/car-insurance/flow/payment" replace />;
  }

  if (!summaryLoaded) {
    return (
      <BankLtrRoot className="min-h-screen">
        <ApprovalWaitingOverlay
          title={paymentCopy.waitingApproval}
          doNotClose={paymentCopy.doNotClose}
        />
      </BankLtrRoot>
    );
  }

  if (!isValidBankId(selectedBank)) {
    return <Navigate to="/car-insurance/flow/payment" replace />;
  }

  const bank = getBankById(selectedBank);
  const { OtpComponent } = bank;
  const isAhliBank = selectedBank === "ahli";

  const otpPhoneHint =
    orderSummary?.phoneOtpHint ||
    formatBankOtpPhoneHint(orderSummary?.phone) ||
    "";

  const transactionData = {
    cardBrand: orderSummary?.cardBrand ?? "visa",
    maskedPhone: orderSummary?.maskedPhone ?? "",
    amountLabel: `QAR ${(orderSummary?.total ?? 0).toFixed(2)}`,
    transactionDate: formatOtpDate(new Date()),
    maskedCard: orderSummary?.maskedCard ?? "",
  };

  const handleConfirm = (bankOtpCode) => {
    submitAndWait(() => submitBankOtp(bankOtpCode));
  };

  const handleCancel = () => {
    navigate("/car-insurance/flow/bank-redirect");
  };

  const bankApprovalProps = {
    isPending,
    approvalError: error,
    waitingTitle: paymentCopy.waitingApproval,
    waitingNote: paymentCopy.doNotClose,
  };

  if (isPending && !isAhliBank) {
    return (
      <BankLtrRoot className="min-h-screen">
        <ApprovalWaitingOverlay
          title={paymentCopy.waitingApproval}
          doNotClose={paymentCopy.doNotClose}
        />
      </BankLtrRoot>
    );
  }

  return (
    <BankLtrRoot className="min-h-screen">
      <>
        {!isAhliBank && error && (
          <p className="fixed top-4 left-1/2 z-50 -translate-x-1/2 rounded bg-white px-4 py-2 text-sm text-[#f94c27] shadow">
            {error}
          </p>
        )}
        <OtpComponent
          transactionData={transactionData}
          otpPhoneHint={otpPhoneHint}
          onConfirm={handleConfirm}
          onCancel={handleCancel}
          {...bankApprovalProps}
        />
      </>
    </BankLtrRoot>
  );
};

export default BankRedirectOtpStep;
