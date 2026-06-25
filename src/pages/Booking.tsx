import { useState, type FormEvent } from "react";
import { links } from "../config/site";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import SocialLinks from "../components/SocialLinks";
import { ArrowUpRight } from "../components/icons";

export default function Booking() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const type = String(data.get("type") || "");
    const message = String(data.get("message") || "");

    const subject = encodeURIComponent(`[Booking] ${type} — ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nType: ${type}\n\n${message}`
    );
    // Opens the visitor's email client, pre-filled. No backend required.
    window.location.href = `mailto:${links.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <div className="container-x pt-36 pb-10">
      <SectionHeading
        eyebrow="Booking & Contact"
        title="Let’s make it happen."
        description="Shows, collaborations, remixes or sound design commissions — send the details and I’ll get back to you."
      />

      <div className="mt-14 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        {/* Form */}
        <Reveal>
          <form onSubmit={handleSubmit} className="glass space-y-5 p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Name">
                <input
                  name="name"
                  required
                  placeholder="Your name"
                  className="input"
                />
              </Field>
              <Field label="Email">
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="you@email.com"
                  className="input"
                />
              </Field>
            </div>

            <Field label="What's this about?">
              <select name="type" className="input" defaultValue="Booking a show">
                <option>Booking a show</option>
                <option>Collaboration</option>
                <option>Remix</option>
                <option>Game sound design</option>
                <option>Film sound design</option>
                <option>SFX design</option>
                <option>Other</option>
              </select>
            </Field>

            <Field label="Message">
              <textarea
                name="message"
                required
                rows={5}
                placeholder="Tell me about the project, dates, budget…"
                className="input resize-none"
              />
            </Field>

            <button type="submit" className="btn-primary w-full">
              {sent ? "Opening your email…" : "Send message"}
              <ArrowUpRight className="h-4 w-4" />
            </button>

            {sent && (
              <p className="text-center text-sm text-accent-glow">
                Your email app should have opened with the message ready to send.
              </p>
            )}
          </form>
        </Reveal>

        {/* Contact aside */}
        <Reveal delay={0.08}>
          <div className="flex h-full flex-col gap-6">
            <div className="glass p-8">
              <div className="eyebrow mb-3">Direct</div>
              <a
                href={`mailto:${links.email}`}
                className="font-display text-xl font-semibold transition-colors hover:text-accent-glow"
              >
                {links.email}
              </a>
              <p className="mt-2 text-sm text-ash">
                Prefer email? Reach out directly anytime.
              </p>
            </div>

            <div className="glass p-8">
              <div className="eyebrow mb-4">Follow</div>
              <SocialLinks size="sm" />
            </div>

            <div className="glass flex-1 p-8">
              <div className="eyebrow mb-3">Response time</div>
              <p className="text-sm text-ash">
                I usually reply within 1–2 days. For time-sensitive bookings,
                mention the date in your message.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-medium uppercase tracking-[0.2em] text-ash">
        {label}
      </span>
      {children}
    </label>
  );
}
