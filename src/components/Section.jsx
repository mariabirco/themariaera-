import OrganicEdge from "./OrganicEdge.jsx";

export default function Section({
  id,
  className = "",
  pad = "default",
  edgeFill = "#FAF7F2",
  edgeVariant = 0,
  edgeTone = "light",
  children,
}) {
  const padClass =
    pad === "hero" ? "section-pad-hero" : pad === "close" ? "section-pad-close" : "section-pad";

  return (
    <section id={id} className={`relative ${padClass} ${className}`.trim()}>
      <div className="relative z-[2] mx-auto max-w-6xl px-5 sm:px-8">{children}</div>
      <OrganicEdge fill={edgeFill} variant={edgeVariant} tone={edgeTone} />
    </section>
  );
}
