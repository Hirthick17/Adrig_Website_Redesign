"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import CTASection from "@/components/ui/CTASection";
import { OFFICE } from "@/content/company";
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

const PHONE_DISPLAY = "+91 XXXX XXX XXX";
const PHONE_LINK = "+910000000000"; // Replace with ADRIG's real phone number.
const WHATSAPP_LINK = "+910000000000"; // Replace with ADRIG's real WhatsApp number.
const EMAIL = "contact@adrig.co.in";

interface ContactSectionProps {
  phone?: string;
  phoneHref?: string;
  whatsappHref?: string;
  email?: string;
  location?: string;
  mapsHref?: string;
}

function ContactChannelsSection({
  phone = PHONE_DISPLAY,
  phoneHref = `tel:${PHONE_LINK}`,
  whatsappHref = `https://wa.me/${WHATSAPP_LINK.replace("+", "")}?text=${encodeURIComponent("Hi, I found ADRIG through your website and I'd like to discuss a project.")}`,
  email = EMAIL,
  location = OFFICE.city,
  mapsHref = OFFICE.mapsUrl,
}: ContactSectionProps) {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => {
        setCopied(false);
      }, 1800);
    } catch {
      // Clipboard may be unavailable in some browser contexts.
    }
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden pb-[var(--ds-section)] pt-32 sm:pt-40"
    >
      {/* -------------------------------------------------------------
          ADRIG GRID BACKGROUND
      ------------------------------------------------------------- */}

      <div className="shell relative z-10">
        {/* =========================================================
            INTRO
        ========================================================= */}
        <div
          className="
            grid gap-6 border-b border-[var(--ds-line)] pb-14 lg:pb-16
          "
        >
          <div>
            <p className="ds-eyebrow">
              Contact ADRIG
            </p>
          </div>

          <div>
            <h1 className="ds-display contact-title max-w-[1050px]">
              Bring us the problem
              <span className="ds-em block">
                everyone keeps working around.
              </span>
            </h1>

            <p className="ds-lead mt-7 max-w-[690px]">
              Tell us what&apos;s slowing the team down. We&apos;ll help you
              figure out what should be automated, rebuilt, or simplified.
            </p>
          </div>
        </div>

        {/* =========================================================
            CONTACT GRID
        ========================================================= */}
        <div
          className="
            mt-8
            grid
            gap-4
            md:grid-cols-2
            xl:grid-cols-12
          "
        >
          {/* =======================================================
              EMAIL — PRIMARY
          ======================================================= */}
          <div
            className="
              group relative
              min-h-[330px]
              overflow-hidden
              rounded-[30px]
              border border-[#C9D9F4]
              bg-[#0E5CEE]
              p-8 text-white
              transition-transform duration-300
              hover:-translate-y-1
              md:p-10
              xl:col-span-5
            "
          >
            <div className="flex items-start justify-between gap-6">
              <div
                className="
                  flex h-12 w-12
                  items-center justify-center
                  rounded-full
                  border border-white/20
                  bg-white/10
                "
              >
                <Mail className="h-5 w-5" />
              </div>

              <span className="text-[13px] text-white/60">
                Best for project enquiries
              </span>
            </div>

            <div className="absolute bottom-9 left-8 right-8 md:left-10 md:right-10">
              <p className="text-[15px] text-white/65">
                Email
              </p>

              <a
                href={`mailto:${email}`}
                className="ds-h3 mt-3 block break-words"
              >
                {email}
              </a>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${email}`}
                  className="
                    inline-flex h-11
                    items-center gap-2
                    rounded-full
                    bg-white
                    px-5
                    text-sm font-medium
                    text-[#0B1220]
                    transition-transform
                    hover:-translate-y-0.5
                  "
                >
                  Start an email
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <button
                  type="button"
                  onClick={copyEmail}
                  className="
                    inline-flex h-11
                    items-center gap-2
                    rounded-full
                    border border-white/20
                    px-5
                    text-sm font-medium
                    text-white
                    transition-colors
                    hover:bg-white/10
                  "
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copy email
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* =======================================================
              WHATSAPP
          ======================================================= */}
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="
              group relative
              min-h-[330px]
              overflow-hidden
              rounded-[30px]
              border border-[#C9D9F4]
              bg-white
              p-8
              transition-all duration-300
              hover:-translate-y-1
              hover:border-[#0E5CEE]
              md:p-10
              xl:col-span-3
            "
          >
            <div className="flex items-start justify-between">
              <div
                className="
                  flex h-12 w-12
                  items-center justify-center
                  rounded-full
                  bg-[#EDF4FF]
                  text-[#0E5CEE]
                "
              >
                <MessageCircle className="h-5 w-5" />
              </div>

              <ArrowUpRight
                className="
                  h-5 w-5 text-slate-300
                  transition-all duration-300
                  group-hover:-translate-y-1
                  group-hover:translate-x-1
                  group-hover:text-[#0E5CEE]
                "
              />
            </div>

            <div className="absolute bottom-9 left-8 right-8 md:left-10 md:right-10">
              <p className="text-[15px] text-slate-400">
                WhatsApp
              </p>

              <h3
                className="ds-h3 mt-3"
              >
                Chat with us.
              </h3>

              <p className="mt-5 max-w-[260px] text-[15px] leading-6 text-slate-500">
                Good for quick questions and starting a conversation.
              </p>
            </div>
          </a>

          {/* =======================================================
              PHONE
          ======================================================= */}
          <a
            href={phoneHref}
            className="
              group relative
              min-h-[330px]
              overflow-hidden
              rounded-[30px]
              border border-[#C9D9F4]
              bg-white
              p-8
              transition-all duration-300
              hover:-translate-y-1
              hover:border-[#0E5CEE]
              md:p-10
              xl:col-span-4
            "
          >
            <div className="flex items-start justify-between">
              <div
                className="
                  flex h-12 w-12
                  items-center justify-center
                  rounded-full
                  bg-[#EDF4FF]
                  text-[#0E5CEE]
                "
              >
                <Phone className="h-5 w-5" />
              </div>

              <ArrowUpRight
                className="
                  h-5 w-5 text-slate-300
                  transition-all duration-300
                  group-hover:-translate-y-1
                  group-hover:translate-x-1
                  group-hover:text-[#0E5CEE]
                "
              />
            </div>

            <div className="absolute bottom-9 left-8 right-8 md:left-10 md:right-10">
              <p className="text-[15px] text-slate-400">
                Phone
              </p>

              <p
                className="ds-h3 mt-3"
              >
                {phone}
              </p>

              <p className="mt-5 text-[15px] leading-6 text-slate-500">
                Prefer talking it through? Give us a call.
              </p>
            </div>
          </a>

          {/* =======================================================
              LOCATION
          ======================================================= */}
          <div
            className="
              group relative
              min-h-[270px]
              overflow-hidden
              rounded-[30px]
              bg-[var(--ds-accent-soft)] p-8 text-[var(--ds-ink)]
              md:min-h-[300px]
              md:p-10
              xl:col-span-12
            "
          >
            {/* schematic map decoration */}
            <div
              aria-hidden="true"
              className="
                absolute
                -right-[120px]
                -top-[180px]
                h-[520px]
                w-[520px]
                rounded-full
                border border-[#1463FF]/15
              "
            />

            <div
              aria-hidden="true"
              className="
                absolute
                -right-[15px]
                -top-[75px]
                h-[330px]
                w-[330px]
                rounded-full
                border border-[#1463FF]/15
              "
            />

            <div className="relative z-10 grid h-full gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-stretch md:gap-10">
              <div className="flex flex-col justify-between gap-10">
              <div>
                <div
                  className="
                    flex h-12 w-12
                    items-center justify-center
                    rounded-full
                    border border-[#1463FF]/15 bg-white text-[var(--ds-accent)]
                  "
                >
                  <MapPin className="h-5 w-5" />
                </div>

                <p className="ds-meta mt-12">
                  Location
                </p>

                <h3
                  className="ds-h2 mt-3"
                >
                  {location}
                </h3>
                <p className="mt-3 text-[15px] text-slate-500">{OFFICE.name}</p>
              </div>

              <a
                href={mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-flex min-h-[44px] w-fit items-center gap-3
                  text-[15px] font-medium text-[var(--ds-accent)]
                "
              >
                Open in Google Maps
                <ArrowUpRight
                  className="
                    h-4 w-4
                    transition-transform
                    group-hover:-translate-y-1
                    group-hover:translate-x-1
                  "
                />
              </a>
              </div>

              <div className="relative min-h-[260px] overflow-hidden rounded-[22px] border border-[#1463FF]/15 bg-white md:min-h-[320px]">
                <iframe
                  title={`Map: ${OFFICE.name}, ${OFFICE.city}`}
                  src={OFFICE.embedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 h-full w-full border-0"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const CONTACT_EMAIL = "contact@adrig.co.in";

function ContactFormSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    // No form backend: hand the message to the visitor's mail client
    // (Outlook on most business machines) as a ready-to-send draft.
    const subject = `Project enquiry from ${name.trim()}`;
    const body = `${message.trim()}\n\n${name.trim()}\n${email.trim()}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus("success");
  }

  const field =
    "mt-2 w-full rounded-[12px] border border-[var(--ds-line)] bg-white px-4 py-3 text-[15px] text-[var(--ds-ink)] outline-none transition-colors placeholder:text-slate-400 focus:border-[var(--ds-accent)] focus:ring-2 focus:ring-[var(--ds-accent-soft)]";

  return (
    <section id="contact-form" className="ds-section scroll-mt-20 pt-0">
      <div className="shell">
        <div className="ds-head">
          <p className="ds-eyebrow">Write to us</p>
          <h2 className="ds-h2">
            Tell us what <span className="ds-em">repeats.</span>
          </h2>
          <p className="ds-lead">
            We&apos;ll tell you honestly whether it is worth automating, and
            what it would take if it is.
          </p>
        </div>

        <div className="ds-card grid overflow-hidden lg:grid-cols-12">
          {/* What happens next */}
          <div className="bg-[var(--ds-accent-soft)] p-6 sm:p-10 lg:col-span-5 lg:p-12">
            <p className="ds-meta">What happens next</p>
            <ol className="mt-8 space-y-8">
              {[
                ["We read it", "A person on the engineering team reads every message."],
                ["We reply", "You get a reply about the problem itself, not a sales script."],
                ["We map it", "If it is a fit, we map the workflow with you before anything is built."],
              ].map(([title, body], i) => (
                <li key={title} className="flex gap-5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-sm font-medium tabular-nums text-[var(--ds-accent)]">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="ds-title">{title}</h3>
                    <p className="ds-body mt-1">{body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="ds-body mt-10">
              Prefer email?{" "}
              <a
                href="mailto:contact@adrig.co.in"
                className="text-[var(--ds-accent)] underline underline-offset-4"
              >
                contact@adrig.co.in
              </a>
            </p>
          </div>

          {/* Form */}
          <div className="p-6 sm:p-10 lg:col-span-7 lg:p-12">
            {status === "success" ? (
              <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--ds-accent-soft)] text-lg text-[var(--ds-accent)]">
                  ✓
                </span>
                <h3 className="ds-h3 mt-4">Your email is ready</h3>
                <p className="ds-body mt-2 max-w-[380px]">
                  Your mail app (such as Outlook) has opened with the message
                  filled in. Press send there and it reaches us at{" "}
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-[var(--ds-accent)] underline underline-offset-4"
                  >
                    {CONTACT_EMAIL}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setName("");
                    setEmail("");
                    setMessage("");
                    setStatus("idle");
                  }}
                  className="ds-btn ds-btn--secondary mt-6"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="cxName" className="ds-title block text-[15px]">
                    Name
                  </label>
                  <input
                    id="cxName"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className={field}
                  />
                </div>
                <div>
                  <label htmlFor="cxMail" className="ds-title block text-[15px]">
                    Work email
                  </label>
                  <input
                    id="cxMail"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className={field}
                  />
                </div>
                <div>
                  <label htmlFor="cxMsg" className="ds-title block text-[15px]">
                    What are you trying to fix?
                  </label>
                  <textarea
                    id="cxMsg"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="The problem, not the spec."
                    className={`${field} resize-none`}
                  />
                </div>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="ds-btn ds-btn--primary w-full justify-center disabled:cursor-wait disabled:opacity-60"
                >
                  {status === "sending" ? "Sending…" : "Send message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

const FAQ = [
  {
    question: "How quickly will you respond?",
    answer:
      "Project, partnership and general enquiries are typically reviewed within one business day.",
  },
  {
    question: "Do I need a complete technical brief?",
    answer:
      "No. A clear description of the business problem, existing workflow and desired outcome is enough to start.",
  },
  {
    question: "Can ADRIG work with our existing technical team?",
    answer:
      "Yes. ADRIG can collaborate with internal engineering teams, vendors and specialist partners.",
  },
  {
    question: "Do you support systems after launch?",
    answer:
      "Ongoing maintenance, iteration and production support can be included depending on the engagement.",
  },
];

export default function ContactPage() {
  return (
    <main className="overflow-x-clip text-slate-950">
      

      {/* Redesigned Contact Channels Grid */}
      <ContactChannelsSection />

      {/* Split-Panel Contact Close */}
      <ContactFormSection />

      <section className="ds-section">
        <div className="shell grid gap-12 lg:grid-cols-[0.65fr_1.35fr] lg:gap-[8vw]">
          <div>
            <p className="ds-eyebrow">
              Before you send
            </p>

            <h2 className="ds-h2 mt-6">
              Questions we get
              <span className="block text-[#1463FF]">
                before the first call.
              </span>
            </h2>
          </div>

          <div className="border-t border-slate-200">
            {FAQ.map((item, index) => (
              <details
                key={item.question}
                className="faq-item group border-b border-slate-200"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-8 py-7">
                  <div className="flex gap-5">
                    <span className="mt-1 font-mono text-[9px] text-[#1463FF]">
                      0{index + 1}
                    </span>
                    <h3 className="text-xl tracking-[-0.035em] sm:text-2xl">
                      {item.question}
                    </h3>
                  </div>
                  <span className="text-xl transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="max-w-[720px] pb-7 pl-10 text-sm leading-7 text-slate-500 sm:text-base">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Bring the messy version."
        description="That's usually where the useful work starts. No polished brief required."
        primary={{ label: "Start the conversation", href: "#contact-form" }}
        secondary={null}
      />

      <style jsx global>{`
        .contact-title {
          animation: contactHeroReveal 650ms cubic-bezier(.16, 1, .3, 1) both;
        }

        @keyframes contactHeroReveal {
          from {
            opacity: 0;
            transform: translateY(16px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .contact-title {
            animation: none !important;
          }
        }
      `}</style>
    </main>
  );
}