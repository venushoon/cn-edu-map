import Link from "next/link";

import { relatedMapLinks } from "@/lib/profiles/links";
import { SITE_TITLE } from "@/lib/site";
import "@/components/sheet/sheet.css";

/** Pages to read and to pass on, one for every school and every 시군. */
export default function SheetLayout({ children }: { children: React.ReactNode }) {
  const maps = relatedMapLinks();
  return (
    <div className="sheet">
      {/* The map is a large program: it loads when somebody goes there, not while they read. */}
      <header className="sheet-top">
        <Link className="sheet-brand" href="/" prefetch={false}>{SITE_TITLE}</Link>
        {maps.length >= 2 && (
          <nav aria-label="지역 교육지도" className="sheet-maps">
            {maps.map((item) =>
              item.current ? (
                <span key={item.id} aria-current="page">{item.shortName}</span>
              ) : (
                <a key={item.id} href={item.url}>{item.shortName}</a>
              ),
            )}
          </nav>
        )}
      </header>
      <main>{children}</main>
    </div>
  );
}
