import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, CheckCircle2, Copy, Loader2, MessageCircle } from "lucide-react";

import { countWords, isValidEmail, isValidPhone, submitEnquiry } from "../../../../utils/enquiry.js";
import { whatsappHref } from "../../../../utils/whatsapp.js";
import { NAME_HINT, PHONE_HINT, isValidName, isValidShortText } from "../../../../utils/validation.js";
import { QUESTION_GROUPS, QUESTIONS } from "./incubateData.js";
import "./IncubationForm.css";

/* =============================================================================
   INCUBATION APPLICATION — the questions come from incubateData.js.
   One form, two places, same answers and same backend:
     • /incubate/apply                 the full page (online + hard copy)
     • Contact → "Startup Incubation"   embedded: the online form only
   Sent as an "incubation" enquiry (POST /api/contact/enquiries) — saved as
   PJ-INC-…, with the incubation PDF receipt emailed to the applicant and the
   admin. sourcePage tells admin where it came from. The API needs: name,
   email, phone, stage, at least one support item and a 10–500 word message, so:
     stage   ← the "stage" question
     support ← the "needs" question
     message ← the long text answers
   The success message appears only after the API confirms.
   ============================================================================= */

const MESSAGE_FIELDS = [
  ["startupName", "Startup / project"],
  ["problem", "Problem"],
  ["solution", "Solution"],
  ["users", "Target users"],
  ["teamSkills", "Team roles and skills"],
];
const CORE_FIELDS = new Set(["name", "email", "phone", "city", "organisation", "needs", ...MESSAGE_FIELDS.map(([id]) => id)]);
const MIN_WORDS = 10;
const MAX_WORDS = 480;

const EMPTY = Object.fromEntries(QUESTIONS.map((q) => [q.id, q.type === "checkbox" ? [] : ""]));

const buildMessage = (values) =>
  MESSAGE_FIELDS.filter(([id]) => String(values[id] || "").trim())
    .map(([id, label]) => `${label}: ${values[id].trim()}`)
    .join("\n\n");

function validate(values, agreed) {
  const errors = {};
  QUESTIONS.forEach((q) => {
    const value = values[q.id];
    const empty = Array.isArray(value) ? value.length === 0 : !String(value).trim();
    if (q.required && empty) errors[q.id] = q.type === "checkbox" ? "Please choose at least one." : "Please answer this question.";
  });
  if (!errors.email && !isValidEmail(values.email)) errors.email = "Please enter a valid email address.";
  if (!errors.phone && !isValidPhone(values.phone)) errors.phone = PHONE_HINT;
  if (!errors.name && !isValidName(values.name)) errors.name = NAME_HINT;
  for (const id of ["city", "organisation", "startupName"]) {
    if (!errors[id] && !isValidShortText(values[id], id === "city" ? 80 : 120)) errors[id] = "Please enter a real answer (letters, up to 120 characters).";
  }
  const words = countWords(`${values.problem} ${values.solution}`);
  if (!errors.problem && !errors.solution && words < MIN_WORDS) {
    errors.solution = `Please describe the problem and your solution in at least ${MIN_WORDS} words together.`;
  }
  if (countWords(buildMessage(values)) > MAX_WORDS) errors.solution = "Please keep your answers shorter (about 450 words in total).";
  if (!agreed) errors.agree = "Please confirm you have read this.";
  return errors;
}

export default function IncubationForm({ embedded = false, sourcePage = "incubate-apply" } = {}) {
  const [values, setValues] = useState(EMPTY);
  const [agreed, setAgreed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent
  const [submitError, setSubmitError] = useState("");
  const [referenceId, setReferenceId] = useState("");
  const [activeTab, setActiveTab] = useState("online");
  const requiredQuestions = QUESTIONS.filter((question) => question.required);
  const answeredRequired = requiredQuestions.filter((question) => {
    const answer = values[question.id];
    return Array.isArray(answer) ? answer.length > 0 : Boolean(String(answer || "").trim());
  }).length;
  const completion = Math.round((answeredRequired / requiredQuestions.length) * 100);

  const printHardCopy = () => {
    document.body.classList.add("pjinc-print-mode");
    window.addEventListener("afterprint", () => document.body.classList.remove("pjinc-print-mode"), { once: true });
    window.print();
  };

  const update = (id, value) => {
    setValues((current) => ({ ...current, [id]: value }));
    if (errors[id]) setErrors((current) => ({ ...current, [id]: undefined }));
  };

  const toggle = (id, option) => {
    const list = values[id];
    update(id, list.includes(option) ? list.filter((item) => item !== option) : [...list, option]);
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    if (status === "sending") return;
    const found = validate(values, agreed);
    setErrors(found);
    const first = Object.keys(found).find((key) => found[key]);
    if (first) {
      document.getElementById(`inc-${first}`)?.focus();
      return;
    }

    const specific = Object.fromEntries(
      QUESTIONS.filter((q) => !CORE_FIELDS.has(q.id) && String(values[q.id]).trim()).map((q) => [q.id, values[q.id]]),
    );

    setStatus("sending");
    setSubmitError("");
    try {
      const { referenceId: reference } = await submitEnquiry({
        enquiryType: "incubation",
        sourcePage,
        name: values.name.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        organisation: values.organisation.trim(),
        city: values.city.trim(),
        message: buildMessage(values),
        enquirySpecificFields: {
          ...specific,
          support: values.needs,
          startupName: values.startupName.trim(),
          application: "Incubation",
        },
      });
      setReferenceId(reference);
      setStatus("sent");
      if (embedded) document.getElementById("inc-done")?.scrollIntoView({ behavior: "smooth", block: "center" });
      else window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      setSubmitError(error.message);
      setStatus("idle");
    }
  };

  const errorFor = (id) => errors[id] && (
    <span id={`inc-${id}-error`} className="pjinc-apply__error">{errors[id]}</span>
  );

  const renderField = (q) => {
    const fieldId = `inc-${q.id}`;
    const describedBy = [q.hint ? `${fieldId}-hint` : null, errors[q.id] ? `${fieldId}-error` : null].filter(Boolean).join(" ") || undefined;
    const label = (
      <>
        {q.label}
        {q.required ? <span className="pjinc-apply__req" aria-hidden="true"> *</span> : <span className="pjinc-apply__opt"> (optional)</span>}
      </>
    );

    if (q.type === "radio" || q.type === "checkbox") {
      return (
        <fieldset key={q.id} className="pjinc-apply__field pjinc-apply__field--full" aria-describedby={describedBy}>
          <legend className="pjinc-apply__label">
            {label}
            {q.hint && <> <span id={`${fieldId}-hint`} className="pjinc-apply__hint">{q.hint}</span></>}
          </legend>
          <div className="pjinc-apply__choices">
            {q.options.map((option, i) => {
              const checked = q.type === "checkbox" ? values[q.id].includes(option) : values[q.id] === option;
              return (
                <label key={option} className={`pjinc-apply__choice${checked ? " is-checked" : ""}`}>
                  <input
                    id={i === 0 ? fieldId : undefined}
                    type={q.type}
                    name={q.id}
                    value={option}
                    checked={checked}
                    required={q.required && q.type === "radio"}
                    onChange={() => (q.type === "checkbox" ? toggle(q.id, option) : update(q.id, option))}
                  />
                  <span>{option}</span>
                </label>
              );
            })}
          </div>
          {errorFor(q.id)}
        </fieldset>
      );
    }

    const common = {
      id: fieldId,
      name: q.id,
      value: values[q.id],
      required: q.required,
      "aria-invalid": errors[q.id] ? "true" : undefined,
      "aria-describedby": describedBy,
      onChange: (e) => update(q.id, e.target.value),
    };

    return (
      <div key={q.id} className={`pjinc-apply__field${q.type === "textarea" ? " pjinc-apply__field--full" : ""}`}>
        <label className="pjinc-apply__label" htmlFor={fieldId}>{label}</label>
        {q.hint && <span id={`${fieldId}-hint`} className="pjinc-apply__hint">{q.hint}</span>}
        {q.type === "textarea" ? (
          <textarea {...common} rows={q.rows || 3} />
        ) : q.type === "select" ? (
          <select {...common}>
            <option value="">Choose one</option>
            {q.options.map((option) => <option key={option} value={option}>{option}</option>)}
          </select>
        ) : (
          <input
            {...common}
            type={q.type}
            autoComplete={q.autoComplete}
            inputMode={q.type === "tel" ? "tel" : undefined}
            maxLength={q.type === "tel" ? 16 : q.type === "email" ? 254 : q.id === "name" ? 60 : 120}
          />
        )}
        {errorFor(q.id)}
      </div>
    );
  };

  // Embedded in the Contact page: the online form only, inside its card.
  const Wrapper = embedded ? "div" : "section";
  const wrapperProps = embedded
    ? { className: "pjinc-apply pjinc-apply--embedded" }
    : { id: "incubate-apply", className: "pjinc-apply", "aria-labelledby": "incubate-apply-title" };

  return (
    <Wrapper {...wrapperProps}>
      <div className={embedded ? "pjinc-apply__wrap--embedded" : "pjds-container pjinc-apply__wrap"}>
        {!embedded && (
          <header className="pjinc-apply__head">
            <h1 id="incubate-apply-title" className="pjds-title pjinc-apply__title">
              Startup Incubation Application
            </h1>
          </header>
        )}

        {status !== "sent" && activeTab === "online" && (
          <div className="pjinc-apply__progress" aria-label={`Application ${completion}% complete`}>
            <div className="pjinc-apply__progress-copy">
              <span>Application progress</span>
              <strong>{answeredRequired} of {requiredQuestions.length} required questions</strong>
            </div>
            <div className="pjinc-apply__progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow={completion}>
              <span style={{ width: `${completion}%` }} />
            </div>
          </div>
        )}

        {status !== "sent" && !embedded && (
          <div className="pjinc-apply__tabs" role="tablist" aria-label="Application format">
            <button type="button" role="tab" aria-selected={activeTab === "online"} className={activeTab === "online" ? "is-active" : ""} onClick={() => setActiveTab("online")}>Online Form</button>
            <button type="button" role="tab" aria-selected={activeTab === "hardcopy"} className={activeTab === "hardcopy" ? "is-active" : ""} onClick={() => setActiveTab("hardcopy")}>Hard Copy</button>
          </div>
        )}

        {status === "sent" ? (
          <div id="inc-done" className="pjinc-apply__done" role="status">
            <CheckCircle2 size={40} aria-hidden="true" />
            <h3>Application received</h3>
            <p>Thank you. The ProJenius team will review your application and contact you.</p>
            {referenceId && (
              <div className="pjinc-apply__ref">
                <span className="pjinc-apply__ref-label">Your application ID</span>
                <div className="pjinc-apply__ref-row">
                  <strong className="pjinc-apply__ref-id">{referenceId}</strong>
                  <button
                    type="button"
                    className="pjinc-apply__ref-copy"
                    onClick={() => {
                      navigator.clipboard?.writeText(referenceId).then(() => {
                        setCopied(true);
                        window.setTimeout(() => setCopied(false), 2000);
                      }).catch(() => {});
                    }}
                    aria-label="Copy application ID"
                  >
                    {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                    {copied ? "Copied" : "Copy"}
                  </button>
                </div>
                <span className="pjinc-apply__ref-note">
                  Keep this ID and mention it when you contact us about your application. We have also sent it to your email.
                </span>
              </div>
            )}
            <Link className="pjds-btn pjds-btn--primary" to="/startup-and-innovation#startup-incubate">
              Back to Incubate at ProJenius <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        ) : activeTab === "online" ? (
          <form className="pjinc-apply__form pjinc-apply__online" onSubmit={onSubmit} noValidate>
            {QUESTION_GROUPS.map((group, index) => (
              <fieldset key={group.title} className="pjinc-apply__group">
                <legend className="pjinc-apply__group-title">
                  <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  {group.title}
                </legend>
                <div className="pjinc-apply__grid">{group.questions.map(renderField)}</div>
              </fieldset>
            ))}

            <div className="pjinc-apply__agree">
              <label className="pjinc-apply__agree-label">
                <input
                  id="inc-agree"
                  type="checkbox"
                  checked={agreed}
                  aria-describedby={errors.agree ? "inc-agree-error" : undefined}
                  onChange={(e) => {
                    setAgreed(e.target.checked);
                    if (errors.agree) setErrors((c) => ({ ...c, agree: undefined }));
                  }}
                />
                <span>
                  I understand that incubation is free. Training, reserved workspace seats, lab access and any other
                  optional services I choose are charged separately, and any charges will be discussed with me before I commit.
                </span>
              </label>
              {errorFor("agree")}
            </div>

            {submitError && <p className="pjinc-apply__submit-error" role="alert">{submitError}</p>}

            <div className="pjinc-apply__actions">
              <button type="submit" className="pjinc-apply__submit" disabled={status === "sending"}>
                {status === "sending" ? (
                  <><Loader2 size={18} className="pjinc-apply__spin" aria-hidden="true" /> Sending…</>
                ) : (
                  <>Submit Application <ArrowRight size={18} aria-hidden="true" /></>
                )}
              </button>
              <a
                className="pjinc-apply__wa"
                href={whatsappHref("Hi ProJenius, I have a question about incubating at ProJenius.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={18} aria-hidden="true" /> Ask on WhatsApp
                <span className="pjds-sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </form>
        ) : (
          <div className="pjinc-apply__hardcopy" role="tabpanel" aria-label="Printable hard copy application">
            <div className="pjinc-apply__print-actions">
              <p>Print this form and complete it by hand. Contact the ProJenius team for submission instructions.</p>
              <button type="button" className="pjinc-apply__submit" onClick={printHardCopy}>Print Application</button>
            </div>
            <header className="pjinc-apply__paper-head">
              <p>PROJENIUS INNOVATION TECHNOLOGY</p>
              <h2>Incubation Application Form</h2>
              <span>Incubation is free. Training, reserved seats and other selected services are paid separately.</span>
            </header>
            {QUESTION_GROUPS.map((group, groupIndex) => (
              <section key={group.title} className="pjinc-apply__paper-group">
                <h3><span>{String(groupIndex + 1).padStart(2, "0")}</span>{group.title}</h3>
                {group.questions.map((q, questionIndex) => (
                  <div key={q.id} className={`pjinc-apply__paper-field${q.type === "textarea" ? " is-long" : ""}`}>
                    <p>{questionIndex + 1}. {q.label}{q.required ? " *" : ""}</p>
                    {q.options ? (
                      <div className="pjinc-apply__paper-options">
                        {q.options.map((option) => <span key={option}>□ {option}</span>)}
                      </div>
                    ) : (
                      <div className="pjinc-apply__paper-lines"><i /><i />{q.type === "textarea" && <i />}</div>
                    )}
                  </div>
                ))}
              </section>
            ))}
            <p className="pjinc-apply__paper-consent">I confirm that the information above is accurate. I understand that incubation is free and that any selected paid services will be discussed separately.</p>
            <div className="pjinc-apply__paper-sign"><span>Applicant signature</span><span>Date</span></div>
          </div>
        )}
      </div>
    </Wrapper>
  );
}
