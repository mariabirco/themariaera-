import { gmailComposeHref, mailtoHref, prefersMailApp } from "../site.js";

export default function MailLink({ className, children }) {
  function onClick(event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    if (prefersMailApp()) return;
    event.preventDefault();
    window.open(gmailComposeHref(), "_blank", "noopener,noreferrer");
  }

  return (
    <a href={mailtoHref()} className={className} onClick={onClick}>
      {children}
    </a>
  );
}
