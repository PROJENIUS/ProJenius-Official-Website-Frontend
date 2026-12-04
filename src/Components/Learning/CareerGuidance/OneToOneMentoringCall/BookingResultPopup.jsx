import { useEffect, useRef } from "react";
import { Check, Clock, Mail } from "lucide-react";
import "./BookingResultPopup.css";

/* =============================================================================
   BOOKING RESULT POPUP — shown the moment a career-guidance payment ends:
   success, failed, closed, still being confirmed, or slot taken.
   ============================================================================= */

const COPY = {
  success: { title: "Payment successful", lead: (name) => `Thank you${name ? `, ${name}` : ""}. Your 1:1 career guidance call is confirmed.` },
  failed: { title: "Payment failed", lead: () => "No money has been taken for this attempt. You can try again." },
  closed: { title: "Payment not completed", lead: () => "The payment window was closed before the payment finished. No money has been taken." },
  pending: { title: "Payment being confirmed", lead: () => "Please do not pay again. We are confirming this payment with the bank and will email you as soon as it is done." },
  slot_taken: { title: "Slot no longer available", lead: () => "This time was booked by someone else while you were paying. Our team will call you to choose a new time or refund you in full." },
};

const HELP_PHONE = "+91 89254 50473";
const whatsappHref = (text) => `https://wa.me/918925450473?text=${encodeURIComponent(text)}`;

function emailNote(result) {
  if (result.emailStatus === "sent") {
    return <>A confirmation email has been sent to <strong>{result.email}</strong> with your Google Meet link, payment receipt and invoice.</>;
  }
  return <>Your confirmation email to <strong>{result.email}</strong> is on its way. If it has not arrived within 15 minutes, please check your Spam folder or WhatsApp us with your booking reference.</>;
}

export default function BookingResultPopup({ result, receiptHref, onClose, onRetry }) {
  const closeRef = useRef(null);
  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = previous; };
  }, [onClose]);

  const ok = result.type === "success";
  const copy = COPY[result.type] || COPY.pending;
  const rows = [
    ["Booking reference", result.reference],
    result.slot && ["Call time", result.slot],
    result.amount && [ok ? "Amount paid" : "Amount", result.amount],
    result.paymentId && ["Payment ID", result.paymentId],
    ok && ["Status", "Confirmed"],
  ].filter(Boolean);

  return (
    <div className="asf-result" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={`asf-result__box asf-result__box--${result.type}`} role="dialog" aria-modal="true" aria-labelledby="asf-result-title" aria-describedby="asf-result-lead">
        <span className="asf-result__icon" aria-hidden="true">
          {ok ? <Check size={30} /> : result.type === "pending" ? <Clock size={28} /> : <span className="asf-result__x">!</span>}
        </span>
        <h2 id="asf-result-title">{copy.title}</h2>
        <p id="asf-result-lead" className="asf-result__lead">{copy.lead(result.name)}</p>

        {!ok && result.reason && <p className="asf-result__reason"><strong>Reason:</strong> {result.reason}</p>}

        <dl className="asf-result__rows">
          {rows.map(([label, value]) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>

        {ok && result.email && (
          <p className={`asf-result__mail ${result.emailStatus === "sent" ? "is-sent" : ""}`}>
            <Mail size={16} aria-hidden="true" />
            <span>{emailNote(result)}</span>
          </p>
        )}

        <div className="asf-result__actions">
          {ok && result.meetLink && <a className="asf-result__primary" href={result.meetLink} target="_blank" rel="noopener noreferrer">Open Google Meet<span className="pjds-sr-only"> (opens in a new tab)</span></a>}
          {ok && receiptHref && <a className="asf-result__secondary" href={receiptHref}>Download receipt</a>}
          {(result.type === "failed" || result.type === "closed") && <button type="button" className="asf-result__primary" onClick={onRetry}>Try again</button>}
          <button type="button" ref={closeRef} className="asf-result__secondary" onClick={onClose}>{ok ? "Done" : "Close"}</button>
        </div>

        {ok ? (
          <p className="asf-result__help">Please join the call on time using the Meet link. Need to reschedule? WhatsApp us at <a href={whatsappHref(`Hello ProJenius, I need to reschedule my career guidance call. Reference: ${result.reference}`)} target="_blank" rel="noopener noreferrer">{HELP_PHONE}</a>.</p>
        ) : (
          <p className="asf-result__help">
            Need help? Call <a href={`tel:${HELP_PHONE.replace(/\s/g, "")}`}>{HELP_PHONE}</a> or{" "}
            <a href={whatsappHref(`Hello ProJenius, I need help with my career guidance payment. Reference: ${result.reference}`)} target="_blank" rel="noopener noreferrer">WhatsApp us</a> with your booking reference.
          </p>
        )}
      </div>
    </div>
  );
}
