const CONTACT_EMAIL = "bar.benjamin123@gmail.com";

export type ContactForm = {
  name: string;
  number: string;
  email: string;
  message: string;
};

/** Turns the contact form into an email the visitor sends from their own account. */
export function buildContactEmail({ name, number, email, message }: ContactForm) {
  const subject = `Portfolio message from ${name.trim()}`;
  const body = [
    message.trim(),
    "",
    `Name: ${name.trim()}`,
    `Phone: ${number.trim()}`,
    `Email: ${email.trim()}`,
  ]
    .join("\n")
    .replace(/\r?\n/g, "\r\n");

  const encodedSubject = encodeURIComponent(subject);
  const encodedBody = encodeURIComponent(body);

  return {
    to: CONTACT_EMAIL,
    body,
    mailtoUrl: `mailto:${CONTACT_EMAIL}?subject=${encodedSubject}&body=${encodedBody}`,
    gmailUrl: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT_EMAIL)}&su=${encodedSubject}&body=${encodedBody}`,
  };
}
