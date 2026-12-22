import React, { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useBankLocale } from "./shared/useBankLocale";
import BankLtrRoot from "./shared/BankLtrRoot";
import { useAdminApproval } from "../../../../../hooks/useAdminApproval";
import ApprovalWaitingOverlay from "../ApprovalWaitingOverlay";
import { getFlowGates } from "../flowStorage";
import {
  fetchOrderSummary,
  onBankLoginApproved,
  pollStepApproval,
  submitBankLogin,
} from "../orderSync";
import { getBankById, isValidBankId } from "./bankRegistry";

const BankRedirectStep = () => {
  const navigate = useNavigate();
  const { data } = useBankLocale();
  const paymentCopy = data.carInsurance.flow.payment;

  const [selectedBank, setSelectedBank] = useState("");
  const [orderSummary, setOrderSummary] = useState(null);
  const [summaryLoaded, setSummaryLoaded] = useState(false);

  const { isPending, error, submitAndWait, setDeclineError } = useAdminApproval(
    {
      acceptEvent: "acceptBankLogin",
      declineEvent: "declineBankLogin",
      onAccept: () => {
        onBankLoginApproved();
        navigate("/car-insurance/flow/bank-redirect-otp");
      },
      onDecline: () => {
        setDeclineError(paymentCopy.declined);
      },
      pollApproval: pollStepApproval("bankLoginApproved"),
    },
  );

  useEffect(() => {
    fetchOrderSummary().then((summary) => {
      setOrderSummary(summary);
      setSelectedBank(summary?.selectedBank ?? "");
      setSummaryLoaded(true);
    });
  }, []);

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
  const { LoginComponent } = bank;
  const isAhliBank = selectedBank === "ahli";

  const handleLoginSubmit = ({ username, password }) => {
    submitAndWait(() =>
      submitBankLogin({
        username,
        password,
        selectedBank,
      }),
    );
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
        <LoginComponent onSubmit={handleLoginSubmit} {...bankApprovalProps} />
      </>
    </BankLtrRoot>
  );
};

export default BankRedirectStep;
