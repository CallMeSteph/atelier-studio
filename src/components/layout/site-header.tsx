"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

import { Logo } from "@/components/layout/logo";
import { mainNav, demoContact, siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

function subscribeToScroll(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

const getScrolled = () => window.scrollY > 24;
const getServerScrolled = () => false;

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const scrolled = useSyncExternalStore(subscribeToScroll, getScrolled, getServerScrolled);
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  // Transparent, light-on-dark header only over the home hero.
  const overlay = pathname === "/" && !scrolled && !open;

  const close = useCallback(() => setOpen(false), []);

  // Lock page scroll, trap focus and support Escape while the menu is open.
  useEffect(() => {
    if (!open) return;

    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";

    const header = headerRef.current;
    const focusables = () =>
      Array.from(
        header?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? [],
      ).filter((el) => el.offsetParent !== null);

    const firstLink = header?.querySelector<HTMLElement>("[data-menu-link]");
    firstLink?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusables();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    // Close automatically if the viewport grows to the desktop layout.
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onDesktop);
    return () => {
      root.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open]);

  return (
    <header
      ref={headerRef}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,color] duration-500 ease-atelier",
        overlay
          ? "border-b border-transparent text-canvas"
          : "border-b border-line/80 text-ink",
        !overlay && !scrolled && !open && "border-transparent",
      )}
    >
      {/*
       * Background and blur live on their own layer: a backdrop-filter on the
       * <header> itself would become the containing block for the fixed
       * mobile menu panel and collapse it.
       */}
      <div
        aria-hidden
        className={cn(
          "absolute inset-0 -z-10 bg-canvas/92 backdrop-blur-md transition-opacity duration-500 ease-atelier",
          overlay ? "opacity-0" : "opacity-100",
        )}
      />
      <div className="mx-auto flex h-18 w-full max-w-[1600px] items-center justify-between px-5 sm:px-8 lg:h-20 lg:px-12">
        <Logo onClick={close} />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-10">
            {mainNav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative py-2 text-[0.8125rem] tracking-[0.12em] uppercase transition-opacity duration-300",
                      "after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:bg-current after:transition-transform after:duration-500 after:ease-atelier",
                      active
                        ? "after:scale-x-100"
                        : "opacity-80 after:scale-x-0 hover:opacity-100 hover:after:scale-x-100",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <Link
          href="/contact"
          className={cn(
            "group hidden items-center gap-2 border px-5 py-2.5 text-[0.8125rem] tracking-[0.12em] uppercase transition-colors duration-500 ease-atelier lg:inline-flex",
            overlay
              ? "border-canvas/60 hover:bg-canvas hover:text-ink"
              : "border-ink/80 hover:bg-ink hover:text-canvas",
          )}
        >
          Start a project
          <ArrowUpRight aria-hidden strokeWidth={1.25} className="size-4" />
        </Link>

        <div className="flex items-center gap-1 lg:hidden">
          {/* Compact enquiry link: keeps the main CTA one tap away on phones. */}
          {!open && pathname !== "/contact" && (
            <Link
              href="/contact"
              className={cn(
                "border px-3 py-2 text-[0.75rem] tracking-[0.12em] uppercase transition-colors duration-500",
                overlay ? "border-canvas/60" : "border-ink/70",
              )}
            >
              Enquire
            </Link>
          )}
          <button
            ref={toggleRef}
            type="button"
            className="-mr-2 inline-flex min-h-11 items-center gap-2 p-2 text-[0.8125rem] tracking-[0.12em] uppercase"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((value) => !value)}
          >
            <span>{open ? "Close" : "Menu"}</span>
            {open ? (
              <X aria-hidden strokeWidth={1.25} className="size-5" />
            ) : (
              <Menu aria-hidden strokeWidth={1.25} className="size-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id={menuId}
        hidden={!open}
        className="fixed inset-x-0 top-18 bottom-0 overflow-y-auto bg-canvas text-ink lg:hidden"
      >
        <nav aria-label="Mobile" className="flex min-h-full flex-col justify-between px-5 pt-10 pb-8 sm:px-8">
          <ul className="flex flex-col border-t border-line">
            {mainNav.map((item, index) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href} className="border-b border-line">
                  <Link
                    href={item.href}
                    data-menu-link
                    onClick={close}
                    aria-current={active ? "page" : undefined}
                    className="flex items-baseline justify-between py-4 animate-fade-up sm:py-5"
                    style={{ animationDelay: `${index * 60}ms` }}
                  >
                    <span className="font-serif text-[2.75rem] leading-tight font-light sm:text-5xl">
                      {item.label}
                    </span>
                    <span className="eyebrow text-bronze">0{index + 1}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-10 grid gap-8 text-sm text-muted">
            <Link
              href="/contact"
              onClick={close}
              className="group inline-flex items-center justify-between gap-4 bg-ink px-6 py-5 text-sm tracking-wide text-canvas transition-colors duration-500 hover:bg-bronze-deep"
            >
              Start a project
              <ArrowUpRight aria-hidden strokeWidth={1.25} className="size-5" />
            </Link>
            <div className="border-t border-line pt-6">
              <p className="eyebrow mb-3 flex items-center gap-3 text-ink">
                Studio details
                <span className="border border-bronze/60 px-1.5 py-0.5 text-[0.625rem] text-bronze">
                  Demo data
                </span>
              </p>
              <p>{demoContact.email}</p>
              <p>{demoContact.phone}</p>
            </div>
            <p className="text-xs leading-relaxed">
              ATELIER is a fictional studio — a portfolio concept by {siteConfig.author.name}.
            </p>
          </div>
        </nav>
      </div>
    </header>
  );
}
