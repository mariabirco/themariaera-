import { BOOKING_HREF } from "../site.js";

export default function BookLink({ className = "btn btn-primary", children = "Book a Discovery Call" }) {
  return (
    <a href={BOOKING_HREF} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
