"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { categories, categorySubcategories, subcategorySlug } from "@/data/catalog";

const MENU_WIDTH = 340;

type MenuPosition = {
  top: number;
  left: number;
  maxHeight: number;
};

export function CategoryMenu() {
  const [openCategory, setOpenCategory] = useState<string | null>(null);
  const [position, setPosition] = useState<MenuPosition>({
    top: 0,
    left: 0,
    maxHeight: 0,
  });
  const itemRefs = useRef(new Map<string, HTMLLIElement>());
  const closeTimer = useRef<number | null>(null);
  const openSource = useRef<"hover" | "click" | "focus" | null>(null);
  const skipFocusOpen = useRef(false);

  const cancelClose = useCallback(() => {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, []);

  const positionMenu = useCallback((category: string) => {
    const item = itemRefs.current.get(category);
    if (!item) return;

    const rect = item.getBoundingClientRect();
    const zoom = Number.parseFloat(getComputedStyle(document.documentElement).zoom) || 1;
    const top = rect.bottom / zoom + 8;
    setPosition({
      top,
      left: Math.max(12, Math.min(rect.left / zoom, window.innerWidth / zoom - MENU_WIDTH - 12)),
      maxHeight: Math.max(120, window.innerHeight / zoom - top - 12),
    });
  }, []);

  const openMenu = useCallback(
    (category: string, source: "hover" | "click" | "focus" = "click") => {
      cancelClose();
      openSource.current = source;
      positionMenu(category);
      setOpenCategory(category);
    },
    [cancelClose, positionMenu],
  );

  const closeMenu = useCallback(() => {
    cancelClose();
    openSource.current = null;
    setOpenCategory(null);
  }, [cancelClose]);

  const scheduleClose = useCallback(() => {
    cancelClose();
    closeTimer.current = window.setTimeout(() => {
      openSource.current = null;
      setOpenCategory(null);
      closeTimer.current = null;
    }, 160);
  }, [cancelClose]);

  useEffect(() => cancelClose, [cancelClose]);

  useEffect(() => {
    if (!openCategory) return;

    const reposition = () => positionMenu(openCategory);
    window.addEventListener("resize", reposition);
    window.addEventListener("scroll", reposition, true);
    return () => {
      window.removeEventListener("resize", reposition);
      window.removeEventListener("scroll", reposition, true);
    };
  }, [openCategory, positionMenu]);

  useEffect(() => {
    if (!openCategory) return;

    const handlePointerDown = (event: PointerEvent) => {
      const item = itemRefs.current.get(openCategory);
      if (item && !item.contains(event.target as Node)) closeMenu();
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      skipFocusOpen.current = true;
      closeMenu();
      itemRefs.current.get(openCategory)?.querySelector("a")?.focus({ preventScroll: true });
      skipFocusOpen.current = false;
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [closeMenu, openCategory]);

  return (
    <div className="mx-auto w-full max-w-none px-4 sm:px-6">
      <nav
        aria-label="Product categories"
        className="category-scroll hidden overflow-x-auto overscroll-x-contain bg-white text-zinc-800 md:block"
        tabIndex={0}
      >
      <div className="flex min-h-[56px] w-max min-w-full items-center justify-end">
        <ul className="flex w-max min-w-full items-center justify-between">
          {categories.map((category, index) => {
            const subcategories = categorySubcategories[category] ?? [];
            const isOpen = openCategory === category;
            const menuId = `category-menu-${subcategorySlug(category)}`;
            const categoryHref = `/products?category=${encodeURIComponent(category.toLowerCase())}`;

            return (
              <li
                key={category}
                ref={(node) => {
                  if (node) itemRefs.current.set(category, node);
                  else itemRefs.current.delete(category);
                }}
                className={`relative flex shrink-0 items-center rounded-sm transition-colors ${
                  isOpen
                    ? "bg-store-purple/5 text-store-purple"
                    : "hover:bg-store-bg hover:text-store-purple"
                }`}
                onPointerEnter={(event) => {
                  if (event.pointerType !== "touch" && subcategories.length > 0) {
                    openMenu(category, "hover");
                  }
                }}
                onPointerLeave={(event) => {
                  if (event.pointerType !== "touch") scheduleClose();
                }}
                onFocus={(event) => {
                  if (
                    !skipFocusOpen.current &&
                    subcategories.length > 0 &&
                    (event.target as HTMLElement).matches(":focus-visible")
                  ) {
                    openMenu(category, "focus");
                  }
                }}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) closeMenu();
                }}
              >
                <Link
                  href={categoryHref}
                  onClick={(event) => {
                    if (subcategories.length === 0) {
                      closeMenu();
                      return;
                    }
                    event.preventDefault();
                    if (isOpen && openSource.current === "click") closeMenu();
                    else openMenu(category, "click");
                  }}
                  aria-haspopup={subcategories.length > 0 ? "true" : undefined}
                  aria-expanded={subcategories.length > 0 ? isOpen : undefined}
                  aria-controls={subcategories.length > 0 ? menuId : undefined}
                  className={`flex items-center py-3.5 text-[14px] font-medium whitespace-nowrap 2xl:text-[15px] ${
                    index === 0 ? "pl-0" : "pl-3 2xl:pl-4"
                  } ${
                    index === categories.length - 1 ? "pr-0" : "pr-3 2xl:pr-4"
                  }`}
                >
                  {category}
                </Link>

                {subcategories.length > 0 && (
                  <div
                    id={menuId}
                    aria-label={`${category} subcategories`}
                    aria-hidden={!isOpen}
                    onPointerEnter={cancelClose}
                    onPointerLeave={(event) => {
                      if (event.pointerType !== "touch") scheduleClose();
                    }}
                    style={position}
                    className={`fixed z-50 w-[340px] max-w-[calc(100vw-24px)] overflow-y-auto rounded-xl border border-zinc-200 bg-white p-3 shadow-[0_18px_50px_rgba(0,0,0,0.16)] transition-[opacity,translate,visibility] duration-[500ms] ease-in motion-reduce:transition-none ${
                      isOpen
                        ? "visible translate-y-0 opacity-100"
                        : "invisible -translate-y-2 pointer-events-none opacity-0"
                    }`}
                  >
                    <div className="mb-2 flex items-center justify-between gap-3 border-b border-zinc-100 px-2 pb-3">
                      <p className="text-sm font-semibold text-store-purple">{category}</p>
                      <Link
                        href={categoryHref}
                        onClick={closeMenu}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-zinc-500 transition-colors hover:text-store-purple"
                      >
                        View all
                        <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="h-3 w-3">
                          <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </Link>
                    </div>
                    <div className="grid grid-cols-2 gap-1">
                      {subcategories.map((subcategory) => (
                        <Link
                          key={subcategory}
                          href={`${categoryHref}&subcategory=${encodeURIComponent(subcategorySlug(subcategory))}`}
                          onClick={closeMenu}
                          className="group flex min-w-0 items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-[13px] text-zinc-600 transition-colors hover:bg-store-bg hover:text-store-purple"
                        >
                          <span className="min-w-0">{subcategory}</span>
                          <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="h-3 w-3 shrink-0 -translate-x-1 opacity-0 transition-[opacity,translate] group-hover:translate-x-0 group-hover:opacity-100">
                            <path d="m6 4 4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
      </nav>
    </div>
  );
}
