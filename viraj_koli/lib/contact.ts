export const CONTACT_EMAIL = "viraj.codes@gmail.com";
export const LINKEDIN_URL = "https://linkedin.com/in/viraj-koli-a65637255";
export const GITHUB_URL = "https://github.com/VirajKoli";
export const PROFILE_LOCATION = "Pune, Maharashtra, India";

export type ContactMessage = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export const contactLimits = { name: 100, email: 254, subject: 160, message: 3000 } as const;

function draftContent(message: ContactMessage) {
  const subject = message.subject.trim() || "Portfolio inquiry";
  const body = `Hi Viraj,\n\n${message.message.trim()}\n\nFrom: ${message.name.trim()}\nEmail: ${message.email.trim()}`;
  return { subject, body };
}

export function contactMailto(message: ContactMessage) {
  const { subject, body } = draftContent(message);
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function contactGmailDraft(message: ContactMessage) {
  const { subject, body } = draftContent(message);
  const params = new URLSearchParams({ view: "cm", fs: "1", to: CONTACT_EMAIL, su: subject, body });
  return `https://mail.google.com/mail/?${params.toString()}`;
}
