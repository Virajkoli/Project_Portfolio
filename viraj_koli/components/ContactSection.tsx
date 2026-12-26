"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MapPin,
} from "lucide-react";
import { HyperText } from "@/components/ui/hyper-text";
import { CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL, PROFILE_LOCATION, contactLimits, contactMailto, contactGmailDraft, type ContactMessage } from "@/lib/contact";

const emptyMessage: ContactMessage = { name: "", email: "", subject: "", message: "" };
const fieldStyle = "w-full rounded-lg border border-zinc-800 bg-black/40 px-3.5 py-3 text-sm text-white placeholder:text-zinc-500 outline-none transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15";

export default function ContactSection() {
  const [message, setMessage] = useState<ContactMessage>(emptyMessage);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle");

  function updateField(key: keyof ContactMessage, value: string) {
    setMessage((previous) => ({ ...previous, [key]: value }));
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }
  }

  function submitMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Navigate directly in the current tab: no popup blocker or mail service setup.
    window.location.assign(contactGmailDraft(message));
  }

  return (
    <section id="contact" className="px-4 pt-20 pb-10 sm:pt-24 sm:pb-14">
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-12 text-center sm:mb-16">
          <Mail className="mx-auto mb-4 h-8 w-8 text-zinc-400" aria-hidden="true" />
          <HyperText className="mb-4 text-4xl font-bold sm:text-5xl" duration={1000}>Get In Touch</HyperText>
          <p className="text-lg text-zinc-400">Connect with me about AI, enterprise technology and software engineering.</p>
        </div>

        <div className="grid items-stretch gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <aside className="relative min-w-0 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 sm:p-8">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(59,130,246,0.12),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(139,92,246,0.08),transparent_50%)]" />
            <div className="relative flex h-full flex-col">
              <div className="mb-8">
                <h3 className="max-w-md text-3xl font-bold tracking-tight text-white sm:text-4xl">Let&apos;s build something <span className="bg-linear-to-r from-blue-400 via-sky-300 to-violet-400 bg-clip-text text-transparent">meaningful.</span></h3>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">Whether you&apos;re interested in agentic AI, SAP integrations, full-stack development or sharing ideas, I&apos;d love to hear from you.</p>
              </div>

              <div className="space-y-3">
                <div className="rounded-xl border border-zinc-800 bg-black/35 p-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-blue-500/20 bg-blue-500/10 text-blue-300"><Mail className="h-5 w-5" aria-hidden="true" /></div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-zinc-400">Email me directly</p>
                      <a className="mt-1 block break-all text-sm font-medium text-white transition-colors hover:text-blue-300 sm:text-base" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                    </div>
                    <button type="button" onClick={copyEmail} aria-label="Copy email address" title="Copy email address" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-800 text-zinc-400 transition-colors hover:border-zinc-600 hover:text-white focus-visible:outline-2 focus-visible:outline-blue-400">
                      {copyStatus === "copied" ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                    </button>
                  </div>
                  {copyStatus !== "idle" && <p role="status" className="mt-2 text-xs text-zinc-400">{copyStatus === "copied" ? "Email address copied." : "Copy unavailable. Select the email address to copy it."}</p>}
                </div>
                <div className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-black/35 p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-violet-500/20 bg-violet-500/10 text-violet-300"><MapPin className="h-5 w-5" aria-hidden="true" /></div>
                  <div>
                    <p className="text-xs text-zinc-400">Based in</p>
                    <p className="mt-1 text-sm font-medium text-white sm:text-base">{PROFILE_LOCATION}</p>
                  </div>
                </div>
              </div>

              <div className="mt-auto pt-8">
                <h4 className="mb-3 text-sm font-semibold text-zinc-300">Professional profiles</h4>
                <div className="grid gap-3 sm:grid-cols-2">
                  <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 rounded-xl border border-zinc-800 bg-black/30 p-3 text-sm font-medium text-zinc-200 transition-colors hover:border-blue-500/40 hover:text-white"><Linkedin className="h-5 w-5 shrink-0 text-blue-400" /> LinkedIn <ArrowUpRight className="ml-auto h-4 w-4 text-zinc-500 transition-colors group-hover:text-blue-300" /></a>
                  <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 rounded-xl border border-zinc-800 bg-black/30 p-3 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-600 hover:text-white"><Github className="h-5 w-5 shrink-0" /> GitHub <ArrowUpRight className="ml-auto h-4 w-4 text-zinc-500 transition-colors group-hover:text-white" /></a>
                </div>
              </div>
            </div>
          </aside>

          <div className="min-w-0 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 sm:p-8">
            <h3 className="text-xl font-semibold text-white sm:text-2xl">Write to me</h3>
            <p className="mb-6 mt-2 text-sm leading-relaxed text-zinc-400">Fill in your message and open a ready-to-send Gmail draft.</p>
            <form className="space-y-5" onSubmit={submitMessage}>
              <fieldset className="space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-zinc-300">Name</label>
                    <input id="contact-name" name="name" autoComplete="name" required maxLength={contactLimits.name} placeholder="Your name" value={message.name} onChange={(e) => updateField("name", e.target.value)} className={fieldStyle} />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-zinc-300">Email address</label>
                    <input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={contactLimits.email} placeholder="you@example.com" value={message.email} onChange={(e) => updateField("email", e.target.value)} className={fieldStyle} />
                  </div>
                </div>
                <div>
                  <label htmlFor="contact-subject" className="mb-2 block text-sm font-medium text-zinc-300">Subject</label>
                  <input id="contact-subject" name="subject" required maxLength={contactLimits.subject} placeholder="What would you like to discuss?" value={message.subject} onChange={(e) => updateField("subject", e.target.value)} className={fieldStyle} />
                </div>
                <div>
                  <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-zinc-300">Message</label>
                  <textarea id="contact-message" name="message" required rows={5} maxLength={contactLimits.message} placeholder="Tell me a little about your idea or inquiry..." value={message.message} onChange={(e) => updateField("message", e.target.value)} className={`${fieldStyle} min-h-32 resize-y`} />
                </div>
                <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400">
                  Compose in Gmail <ArrowUpRight className="h-4 w-4" />
                </button>
              </fieldset>
              <p className="text-xs leading-relaxed text-zinc-400">Gmail will open with your recipient, subject and message filled in. Review the draft and click Send. Nothing is submitted automatically.</p>
              <a className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-300 hover:underline" href={contactMailto(message)}>Use another email app <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /></a>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
