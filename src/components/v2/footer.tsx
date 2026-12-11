import { cacheLife } from "next/cache";
import type { Dictionary } from "@/content/cs";
import { site } from "@/content/site";

export async function Footer({ t, id }: { t: Dictionary["footer"]; id: string }) {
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
          © {new Date().getFullYear()} {site.name}. {t.rights}
        </p>
        <p>{t.builtWith}</p>
        <a href="#top" className="v2-btn v2-btnSm self-start sm:self-auto">
          ↑ {t.backToTop}
        </a>
      </div>
    </footer>
  );
}
