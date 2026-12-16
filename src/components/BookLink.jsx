import { BOOKING_HREF } from "../site.js";

export default function BookLink({ className = "btn btn-primary", href = BOOKING_HREF, children = "Book a Discovery Call" }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      <span className="btn-glitter" aria-hidden="true" />
      <span className="btn-label">{children}</span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
