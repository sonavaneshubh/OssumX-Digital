import { useState } from "react";
import { ArrowRight, ChevronDown, Send } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { inquiryServiceOptions, inquirySubmissionSchema } from "@/lib/inquiries.schema";
import { submitInquiry } from "@/lib/submit-inquiry";

type Notice = { tone: "error" | "success" | "info"; text: string } | null;

export function Contact() {
  const [serviceRequired, setServiceRequired] = useState("");
  const [notice, setNotice] = useState<Notice>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleInquirySubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setNotice(null);

    const formData = new FormData(form);
    const valueFor = (name: string) => {
      const value = formData.get(name);
      return typeof value === "string" ? value : "";
    };

    const parsed = inquirySubmissionSchema.safeParse({
      name: valueFor("name"),
      email: valueFor("email"),
      company: valueFor("company"),
      serviceRequired: valueFor("serviceRequired"),
      projectDetails: valueFor("projectDetails"),
      website: valueFor("website"),
    });

    if (!parsed.success) {
      setNotice({
        tone: "error",
        text: "Please check your details and add a little more about the project.",
      });
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitInquiry({ data: parsed.data });
      if (result.ok) {
        setNotice({
          tone: "success",
          text: `Thank you — your inquiry has been received. Reference: ${result.reference}`,
        });
        form.reset();
        setServiceRequired("");
      } else {
        setNotice({ tone: "error", text: result.error });
      }
    } catch {
      setNotice({
        tone: "error",
        text: "We could not record your inquiry right now. Please try again shortly.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="contact-section section-wrap" id="contact" aria-labelledby="contact-title">
      <div className="contact-panel">
        <div className="contact-copy reveal">
          <p className="eyebrow eyebrow-light">
            START A CONVERSATION <span>04 / 04</span>
          </p>
          <h2 id="contact-title">
            Have an idea? <span>Let’s build it.</span>
          </h2>
          <p>Tell us what you’re imagining. Let’s explore how we can bring it to life.</p>
          <div className="contact-orbit-art" aria-hidden="true">
            <div className="contact-orbit-ring" />
            <div className="contact-orbit-ring contact-orbit-ring-two" />
            <div className="contact-send-icon">
              <Send size={39} strokeWidth={1.35} />
            </div>
            <span className="contact-spark contact-spark-one">✳</span>
            <span className="contact-spark contact-spark-two">✦</span>
          </div>
          <div className="contact-note">
            <span /> THOUGHTFUL BY DESIGN. BUILT TO MOVE.
          </div>
        </div>

        <div className="contact-form-wrap reveal">
          <div className="form-heading">
            <span>PROJECT INQUIRY</span>
            <span className="form-status">SECURE INTAKE</span>
          </div>
          <form className="inquiry-form" onSubmit={handleInquirySubmit} noValidate>
            <div className="form-row">
              <label className="form-field">
                <span>
                  Name <span className="required-mark">*</span>
                </span>
                <input
                  name="name"
                  type="text"
                  placeholder="Your name"
                  autoComplete="name"
                  minLength={1}
                  maxLength={100}
                  required
                />
              </label>
              <label className="form-field">
                <span>
                  Email <span className="required-mark">*</span>
                </span>
                <input
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  maxLength={254}
                  required
                />
              </label>
            </div>
            <label className="form-field">
              <span>
                Company <span className="optional-mark">OPTIONAL</span>
              </span>
              <input
                name="company"
                type="text"
                placeholder="Your company"
                autoComplete="organization"
                maxLength={150}
              />
            </label>
            <div className="form-field select-field">
              <span id="service-label">
                Service required <span className="required-mark">*</span>
              </span>
              <Select value={serviceRequired} onValueChange={setServiceRequired}>
                <SelectTrigger
                  aria-labelledby="service-label"
                  aria-required="true"
                  className="inquiry-select"
                >
                  <SelectValue placeholder="Choose a service" />
                  <ChevronDown size={16} aria-hidden="true" />
                </SelectTrigger>
                <SelectContent>
                  {inquiryServiceOptions.map((option) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <input name="serviceRequired" type="hidden" value={serviceRequired} />
            </div>
            <label className="form-field">
              <span>
                Project details <span className="required-mark">*</span>
              </span>
              <textarea
                name="projectDetails"
                placeholder="A few details about what you have in mind..."
                rows={4}
                minLength={10}
                maxLength={3000}
                required
              />
              <span className="field-hint">
                Share the idea, goals or requirements. Up to 3,000 characters.
              </span>
            </label>
            <div className="honeypot-field" aria-hidden="true">
              <label htmlFor="inquiry-website">Leave this field empty</label>
              <input
                id="inquiry-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>
            <button className="button button-submit" type="submit" disabled={submitting}>
              {submitting ? "Sending inquiry…" : "Send inquiry"}
              <ArrowRight size={17} aria-hidden="true" />
            </button>
            <p
              className={`form-notice${notice ? ` is-${notice.tone}` : ""}`}
              role="status"
              aria-live="polite"
            >
              {notice?.text ?? ""}
            </p>
            <p className="form-note">Your details are validated and recorded for follow-up.</p>
          </form>
        </div>
      </div>
    </section>
  );
}
