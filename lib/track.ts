type TrackWindow = Window & {
  fbq?: (...args: unknown[]) => void;
  gtag?: (...args: unknown[]) => void;
};

/**
 * Reports a lead to Meta and Google. Both functions only exist once the visitor
 * has accepted cookies (see ConsentGate), so this is a no-op before that.
 */
export const trackLead = (method: "form" | "call" | "whatsapp"): void => {
  const w = window as TrackWindow;

  w.fbq?.("track", "Lead", { method });
  w.gtag?.("event", "generate_lead", { method });
};
