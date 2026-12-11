/** Section heading: small numbered label, then a large title whose last word is set in the serif. */
export function SectionTitle({ index, label, title, id }: { index: string; label: string; title: string; id: string }) {
  const words = title.split(" ");
  const last = words.pop();
  return (
    <div className="mb-10 sm:mb-14">
      <p className="v2-label">
        <span>[{index}]</span> {label}
      </p>
      <h2 id={id} className="v2-h2 mt-4">
        {words.length > 0 && `${words.join(" ")} `}
        <em className="v2-mono">{last}</em>
      </h2>
    </div>
  );
}
