/** Full-width link card: small label, big title with an arrow. */
export function CtaCard({ href, label, title, className = "" }: { href: string; label: string; title: string; className?: string }) {
  return (
    <a href={href} className={`v2-card v2-cta ${className}`}>
      <span className="v2-label">{label}</span>
      <span className="v2-ctaTitle">
        {title} <span aria-hidden="true">→</span>
      </span>
    </a>
  );
}
