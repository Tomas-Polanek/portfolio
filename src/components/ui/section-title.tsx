import { BlurTitle } from "@/components/ui/blur-title";

/** Section heading: a large title that blurs in; last word in mono. */
export function SectionTitle({ title, id }: { title: string; id: string }) {
  return (
    <div className="mb-10 sm:mb-14">
      <BlurTitle as="h2" id={id} text={title} className="v2-h2" />
    </div>
  );
}
