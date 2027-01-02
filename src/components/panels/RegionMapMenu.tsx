"use client";

import { useEffect, useRef, useState } from "react";

import { ACTIVE_PROFILE } from "@/lib/profiles";
import { relatedMapLinks, type RelatedMapLink } from "@/lib/profiles/links";

export interface RegionMapMenuProps {
  /** Override for tests; defaults to published maps in the active province. */
  links?: RelatedMapLink[];
  /** Override title for tests; defaults to `${ACTIVE_PROFILE.province.shortName}교육지도`. */
  title?: string;
}

/**
 * TopBar brand + regional map switcher menu.
 * Renders the original static brand span when no sibling regional maps are
 * published for the active province (e.g. upstream `jeonbuk`), and turns the
 * brand into a compact dropdown menu when provincial + city maps coexist
 * (e.g. 충남 ↔ 15개 시·군 상세 지도).
 */
export default function RegionMapMenu({
  links = relatedMapLinks(),
  title = `${ACTIVE_PROFILE.province.shortName}교육지도`,
}: RegionMapMenuProps) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const menu = menuRef.current;
    const button = buttonRef.current;

    const activeItem =
      menu?.querySelector<HTMLAnchorElement>('a[aria-current="page"]') ??
      menu?.querySelector<HTMLAnchorElement>('a[role="menuitem"]');
    activeItem?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        button?.focus();
        return;
      }
      if (event.key === "Tab") {
        setOpen(false);
        return;
      }
      if (!menu?.contains(event.target as Node)) return;
      const items = Array.from(menu.querySelectorAll<HTMLAnchorElement>('a[role="menuitem"]'));
      if (!items.length) return;
      const index = items.indexOf(document.activeElement as HTMLAnchorElement);
      if (event.key === "ArrowDown" || event.key === "ArrowRight") {
        event.preventDefault();
        items[(index + 1) % items.length]?.focus();
      } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
        event.preventDefault();
        items[(index - 1 + items.length) % items.length]?.focus();
      } else if (event.key === "Home") {
        event.preventDefault();
        items[0]?.focus();
      } else if (event.key === "End") {
        event.preventDefault();
        items[items.length - 1]?.focus();
      }
    }

    function onPointerDown(event: MouseEvent) {
      const target = event.target as Node;
      if (menu?.contains(target) || button?.contains(target)) return;
      setOpen(false);
    }

    function onFocusOut(event: FocusEvent) {
      const next = event.relatedTarget as Node | null;
      if (!next) return;
      if (menu?.contains(next) || button?.contains(next)) return;
      setOpen(false);
    }

    document.addEventListener("keydown", onKeyDown, { capture: true });
    document.addEventListener("mousedown", onPointerDown, { capture: true });
    menu?.addEventListener("focusout", onFocusOut);
    return () => {
      document.removeEventListener("keydown", onKeyDown, { capture: true });
      document.removeEventListener("mousedown", onPointerDown, { capture: true });
      menu?.removeEventListener("focusout", onFocusOut);
    };
  }, [open]);

  if (links.length < 2) {
    return (
      <span className="cyber-brand flex min-h-11 shrink-0 items-center pl-1 text-sm font-bold tracking-wide text-ink lg:text-base">
        {title}
        <span className="ml-3 hidden text-[10px] font-normal tracking-[.15em] text-accent-text 2xl:inline">
          교육 현황 관제
        </span>
      </span>
    );
  }

  const provinceLinks = links.filter((item) => item.granularity === "sgg");
  const cityLinks = links.filter((item) => item.granularity === "emd");
  const useCityGrid = cityLinks.length > 4;

  const renderItem = (item: RelatedMapLink) => (
    <a
      key={item.id}
      role="menuitem"
      tabIndex={-1}
      href={item.url}
      aria-current={item.current ? "page" : undefined}
      onClick={(event) => {
        if (item.current) {
          event.preventDefault();
          setOpen(false);
          buttonRef.current?.focus();
        }
      }}
      className={`flex min-h-11 items-center justify-between gap-2 rounded border-l-2 px-2.5 py-1.5 text-left transition-colors lg:min-h-9 ${
        item.current
          ? "border-accent bg-accent-soft text-ink"
          : "border-transparent text-ink hover:border-accent/60 hover:bg-surface"
      }`}
    >
      <span className="flex min-w-0 flex-col">
        <span className="truncate text-xs font-semibold lg:text-[13px]">{item.title}</span>
        <span className="text-[11px] text-ink-muted">{item.unitSummary}</span>
      </span>
      {item.current ? (
        <span className="shrink-0 rounded border border-accent/50 bg-paper/70 px-1.5 py-0.5 text-[10px] font-semibold text-accent-text">
          현재
        </span>
      ) : (
        <span aria-hidden="true" className="shrink-0 text-xs text-accent-text/80">
          →
        </span>
      )}
    </a>
  );

  return (
    <div className="relative flex shrink-0 items-center">
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? "region-map-menu" : undefined}
        aria-label={`${title} — 다른 지역 교육지도 선택`}
        onClick={() => setOpen((v) => !v)}
        className="cyber-brand flex min-h-11 shrink-0 items-center gap-1 rounded pl-0.5 pr-1.5 text-sm font-bold tracking-wide text-ink hover:bg-ink/10 lg:gap-1.5 lg:pl-1 lg:pr-2 lg:text-base"
      >
        <span>{title}</span>
        <svg
          viewBox="0 0 12 12"
          aria-hidden="true"
          className={`h-3 w-3 shrink-0 text-accent-text transition-transform duration-150 ${open ? "rotate-180" : ""}`}
        >
          <path
            d="M2.5 4.25 6 7.75l3.5-3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      <span className="ml-2 hidden text-[10px] font-normal tracking-[.15em] text-accent-text 2xl:inline">
        교육 현황 관제
      </span>

      {open && (
        <div
          ref={menuRef}
          id="region-map-menu"
          role="menu"
          aria-label="지역 교육지도 선택"
          className={`cyber-frame absolute left-0 top-full z-50 mt-1.5 max-h-[calc(100dvh-72px)] overflow-y-auto !bg-paper p-2 shadow-2xl ${
            useCityGrid ? "w-[min(32rem,calc(100vw-24px))]" : "w-64 max-w-[calc(100vw-24px)]"
          }`}
        >
          {provinceLinks.length > 0 && (
            <div className="space-y-0.5">
              <div className="px-2 pb-1 pt-0.5 text-[10px] font-semibold tracking-wider text-accent-text">
                광역 지도 (시·군)
              </div>
              {provinceLinks.map(renderItem)}
            </div>
          )}
          {provinceLinks.length > 0 && cityLinks.length > 0 && (
            <div role="separator" className="my-1.5 border-t border-line/70" />
          )}
          {cityLinks.length > 0 && (
            <div>
              <div className="px-2 pb-1 pt-0.5 text-[10px] font-semibold tracking-wider text-accent-text">
                시·군 상세 지도 (읍·면·동 · {cityLinks.length}개)
              </div>
              <div className={useCityGrid ? "grid grid-cols-2 gap-1 sm:grid-cols-3" : "space-y-0.5"}>
                {cityLinks.map(renderItem)}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
