import { useState } from "react";
import { useLocation } from "react-router-dom";
import PageHero from "../components/PageHero";
import SoakPhoto from "../components/SoakPhoto";
import { ADDRESS, EMAIL, PHONE } from "../data";

// Without an ID, "Send message" opens the visitor's own email app with the
// message filled in. To receive messages straight from the page instead, make a
// free form at https://formspree.io and put its ID here (it looks like "xyzabcde").
const FORMSPREE_ID = "";

const asText = (f) =>
  [`Name: ${f.name}`, ...(f.company ? [`Company: ${f.company}`] : []), `Email: ${f.email}`, "", f.message].join("\r\n");

export default function Contact() {
  const location = useLocation();
  const [status, setStatus] = useState("idle"); // idle | sending | sent | opened | error
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: "", company: "", email: location.state?.email || "", message: location.state?.message || "" });

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!FORMSPREE_ID) {
      const subject = `Website enquiry from ${form.company || form.name}`;
      window.location.href = `${EMAIL.href}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(asText(form))}`;
      setCopied(false);
      setStatus("opened");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(e.target),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(asText(form));
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <PageHero
        short
        title="Talk to us about your process"
        subtitle="Tell us what you're working on and where colour, consistency or finish is falling short. Our team will get back to you."
        media={<SoakPhoto eager src="/images/shade-samples.webp" alt="A card of cotton samples dyed from pale aqua to deep teal" className="absolute inset-0" />}
      >
        <p className="flex flex-wrap justify-between gap-x-2 sm:justify-start sm:gap-x-8 lg:hidden">
          <a href={PHONE.href} className="text-link py-2.5">{PHONE.label}</a>
          <a href={EMAIL.href} className="text-link py-2.5">{EMAIL.label}</a>
        </p>
      </PageHero>

      <section id="enquiry" data-contact className="scroll-mt-(--bar) py-12 sm:py-16 lg:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[7fr_5fr] lg:gap-16">
          <div>
            {status !== "sent" && <h2 className="h-section mb-6">Send us a message</h2>}
            {status === "sent" ? (
              <div role="status" className="rounded bg-mist p-6 sm:p-8">
                <h2 className="h-section mb-3">Message sent</h2>
                <p>Thank you, {form.name}. Our team will reply to {form.email}.</p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
                <Field label="Full name">
                  <input required name="name" autoComplete="name" value={form.name} onChange={change} className="field" />
                </Field>
                <Field label="Company (optional)">
                  <input name="company" autoComplete="organization" value={form.company} onChange={change} className="field" />
                </Field>
                <Field label="Email" wide>
                  <input required type="email" name="email" autoComplete="email" value={form.email} onChange={change} className="field" placeholder="you@company.com" />
                </Field>
                <Field label="How can we help?" wide>
                  <textarea required rows={6} name="message" value={form.message} onChange={change} className="field" placeholder="Your fabric, your process and what you need" />
                </Field>
                <div className="sm:col-span-2">
                  <button type="submit" disabled={status === "sending"} className="btn w-full disabled:opacity-60 sm:w-auto">
                    {status === "sending" ? "Sending" : "Send message"}
                  </button>
                  {!FORMSPREE_ID && <p className="mt-3">This opens your email app with the message ready to send.</p>}
                </div>
                <div role="status" className="sm:col-span-2">
                  {status === "opened" && (
                    <div className="rounded bg-mist p-5">
                      <p className="mb-1 font-semibold text-ink">Your message is ready in your email app. Press send there.</p>
                      <p>
                        If nothing opened, copy the message and email it to{" "}
                        <a href={EMAIL.href} className="text-link">{EMAIL.label}</a>, or call{" "}
                        <a href={PHONE.href} className="text-link whitespace-nowrap">{PHONE.label}</a>.
                      </p>
                      <button type="button" onClick={copy} className="text-link mt-2 py-2">
                        {copied ? "Message copied" : "Copy message"}
                      </button>
                    </div>
                  )}
                  {status === "error" && (
                    <p className="rounded border border-red-700 p-5 text-red-800">
                      The message didn't go through. Try again, email{" "}
                      <a href={EMAIL.href} className="underline">{EMAIL.label}</a> or call{" "}
                      <a href={PHONE.href} className="whitespace-nowrap underline">{PHONE.label}</a>.
                    </p>
                  )}
                </div>
              </form>
            )}
          </div>

          <div>
            <h2 className="h-section mb-5">Reach us directly</h2>
            <dl className="mb-8 border-t border-line">
              <Detail label="Phone"><a href={PHONE.href} className="text-link inline-block py-2">{PHONE.label}</a></Detail>
              <Detail label="Email"><a href={EMAIL.href} className="text-link inline-block py-2">{EMAIL.label}</a></Detail>
              <Detail label="Address"><span className="inline-block py-2">{ADDRESS}</span></Detail>
            </dl>
            <iframe
              title="Map showing Legacy Textile Solutions in Gajjumatta, Lahore"
              src="https://maps.google.com/maps?q=Nadir+Chowk%2C+Ruhi+Nala+Road%2C+Gajjumatta%2C+Lahore%2C+Pakistan&output=embed"
              className="block aspect-[4/3] w-full rounded border-0 bg-mist"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}

function Field({ label, wide, children }) {
  return (
    <label className={`block ${wide ? "sm:col-span-2" : ""}`}>
      <span className="mb-2 block font-semibold text-ink">{label}</span>
      {children}
    </label>
  );
}

function Detail({ label, children }) {
  return (
    <div className="grid grid-cols-[5.5rem_1fr] border-b border-line py-1">
      <dt className="py-2 font-semibold text-ink">{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}
