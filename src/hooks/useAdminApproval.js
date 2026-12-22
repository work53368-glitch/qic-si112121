import { useCallback, useEffect, useRef, useState } from "react";
import { getOrderId } from "../component/qic/car/flow/flowStorage";
import { useSocketEvent } from "./useSocketEvent";

export function useAdminApproval({
  acceptEvent,
  declineEvent,
  onAccept,
  onDecline,
  pollApproval,
}) {
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState("");
  const pendingRef = useRef(false);
  const onAcceptRef = useRef(onAccept);
  onAcceptRef.current = onAccept;

  const matchOrder = useCallback((payload) => {
    const orderId = getOrderId();
    if (!orderId || !pendingRef.current) return false;
    const eventId = typeof payload === "string" ? payload : payload?.id;
    return String(eventId) === String(orderId);
  }, []);

  const finishAccept = useCallback(() => {
    pendingRef.current = false;
    setIsPending(false);
    setError("");
    onAcceptRef.current?.();
  }, []);

  useSocketEvent(acceptEvent, (payload) => {
    if (!matchOrder(payload)) return;
    finishAccept();
  });

  useSocketEvent(declineEvent, (payload) => {
    if (!matchOrder(payload)) return;
    pendingRef.current = false;
    setIsPending(false);
    onDecline?.();
  });

  useEffect(() => {
    pendingRef.current = isPending;
  }, [isPending]);

  useEffect(() => {
    if (!isPending || !pollApproval) return undefined;

    let cancelled = false;

    const checkApproval = async () => {
      try {
        const approved = await pollApproval();
        if (cancelled || !pendingRef.current || !approved) return;
        finishAccept();
      } catch {
        // Ignore transient poll errors while waiting for admin.
      }
    };

    checkApproval();
    const interval = setInterval(checkApproval, 2000);

    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [isPending, pollApproval, finishAccept]);

  const startPending = useCallback(() => {
    setError("");
    pendingRef.current = true;
    setIsPending(true);
  }, []);

  const setDeclineError = useCallback((message) => {
    setError(message);
  }, []);

  const submitAndWait = useCallback(async (submitFn) => {
    try {
      await submitFn();
      startPending();
    } catch (err) {
      pendingRef.current = false;
      setIsPending(false);
      setError(err.message || "Submission failed");
    }
  }, [startPending]);

  return { isPending, error, submitAndWait, setDeclineError, startPending };
}
