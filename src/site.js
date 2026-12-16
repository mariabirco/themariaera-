export const EMAIL = "themariaera@gmail.com";
export const BOOKING_HREF = "https://calendar.app.google/rxL88J1bPXNSgykJA";
export const PREMIUM_BOOKING_LABEL = "Secure My Premium Space";
export const FREE_GUIDE_HREF = "https://drive.google.com/file/d/12c5Ku3y06CKlMdPAQEq_94AIF6xIaHvy/view?usp=sharing";

export const MAIL_SUBJECT = "Hello Maria";

export const MAIL_BODY =
  "Hi Maria,\n\nI'm reaching out because I want help with [one focus for this]. I'd love to know if this is something you can support me with.";

export function mailtoHref() {
  const body = MAIL_BODY.replaceAll("\n", "\r\n");
  return `mailto:${EMAIL}?subject=${encodeURIComponent(MAIL_SUBJECT)}&body=${encodeURIComponent(body)}`;
}

export function gmailComposeHref() {
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}&su=${encodeURIComponent(MAIL_SUBJECT)}&body=${encodeURIComponent(MAIL_BODY)}`;
}

export function prefersMailApp() {
  if (typeof navigator === "undefined" || typeof window === "undefined") return false;
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const mobileUa = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
  return coarse || mobileUa;
}
