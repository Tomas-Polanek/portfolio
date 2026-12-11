import { cacheLife } from "next/cache";
import type { Dictionary } from "@/content/cs";
import { site } from "@/content/site";

export async function Footer({
  t,
  history,
  id,
}: {
  t: Dictionary["footer"];
  history: { href: string; label: string };
  id: string;
}) {
  // Cached so reading the current year doesn't make the page dynamic under Cache Components.
  "use cache";
  cacheLife("days");

  return (
    <footer id={id} className="v2-footer">
      <p className="v2-footName" aria-hidden="true">
        {site.name}
      </p>
      <div className="v2-faint flex flex-col gap-3 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {site.name} {new Date().getFullYear()}
        </p>
        <p>
          {t.builtWith} ·{" "}
          <a href={history.href} className="underline underline-offset-4 hover:text-[var(--fg)]">
            {history.label}
          </a>
        </p>
        <a href="#top" className="v2-btn v2-btnSm self-start sm:self-auto">
          ↑ {t.backToTop}
        </a>
      </div>
    </footer>
  );
}
