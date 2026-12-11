import LogoLoop, { type LogoItem } from "@/components/react-bits/LogoLoop";
import { techLogos } from "@/content/tech-logos";

// Brand colour on hover; Express and GitHub have none and stay in the text colour.
const logos: LogoItem[] = [
  ...techLogos.map((logo) => ({
    node: (
      <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true">
        <path d={logo.path} />
      </svg>
    ),
    title: logo.name,
    hoverColor: logo.color ?? undefined,
  })),
  {
    node: (
      <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true">
        <path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z" />
      </svg>
    ),
    title: "LLM API & RAG",
  },
];

/** Skills as an endless React Bits Logo Loop with names under the logos. */
export function SkillsLoop({ title }: { title: string }) {
  return (
    <>
      <h3 className="v2-label">{title}</h3>
      <LogoLoop
        logos={logos}
        speed={60}
        logoHeight={46}
        gap={64}
        fadeOutWidth={0.05}
        hoverSpeed={0}
        scaleOnHover
        labels="below"
        ariaLabel={title}
        className="v2-skillsLoop mt-6"
      />
    </>
  );
}
