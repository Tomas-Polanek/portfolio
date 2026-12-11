import { BlurTitle } from "./blur-title";

/** Section heading: small numbered label, then a large title that blurs in; last word in mono. */
export function SectionTitle({ index, label, title, id }: { index: string; label: string; title: string; id: string }) {
  return (
    <div className="mb-10 sm:mb-14">
      <p className="v2-label">
        <span>[{index}]</span> {label}
      </p>
      <BlurTitle as="h2" id={id} text={title} className="v2-h2 mt-4" />
    </div>
  );
}
