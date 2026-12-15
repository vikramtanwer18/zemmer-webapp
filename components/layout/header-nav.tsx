"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { buttonClass } from "@/components/ui/button";
import { cx } from "@/components/ui/cx";
import Link from "@/components/ui/link";
import type { NavLink } from "@/content/site";
import { ThemeToggle } from "./theme-toggle";
import { Wordmark } from "./wordmark";

interface Props {
  /** Plain links in display order; Solutions is inserted after the first one. */
  links: NavLink[];
  solutions: NavLink[];
  loginHref: string;
  signupHref: string;
  mobileSignupHref: string;
}

/**
 * Sticky header. The Solutions menu is added to the page only when opened, so every page
 * loads a small header. All links also appear in the footer.
 */
export function HeaderNav({ links, solutions, loginHref, signupHref, mobileSignupHref }: Props) {
  const pathname = usePathname();
  // The menu belongs to the page it was opened on, so navigating closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const [scrolled, setScrolled] = useState(false);
  const [mobileReady, setMobileReady] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const close = useCallback((returnFocus = false) => {
    if (returnFocus) triggerRef.current?.focus();
    setOpenOn(null);
  }, []);

  useEffect(() => {
    if (dialogRef.current?.open) dialogRef.current.close();
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close(true);
    };
    const onPointer = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open, close]);

  const onBlurNav = (e: React.FocusEvent) => {
    if (open && navRef.current && e.relatedTarget && !navRef.current.contains(e.relatedTarget as Node)) close();
  };

  const openMobile = () => {
    setMobileReady(true);
    dialogRef.current?.showModal();
  };
  const closeMobile = () => {
    dialogRef.current?.close();
    menuButtonRef.current?.focus();
  };

  const navLinkClass =
    "inline-flex h-10 items-center rounded-control px-3 text-body font-medium text-ink hover:bg-paper";
  const [first, ...rest] = links;

  const linkItem = (link: NavLink) => (
    <li key={link.href}>
      <Link href={link.href} className={navLinkClass} aria-current={pathname === link.href ? "page" : undefined}>
        {link.label}
      </Link>
    </li>
  );

  return (
    <header
      className={cx(
        "sticky top-0 z-40 h-16 border-b bg-concrete transition-colors duration-150",
        scrolled || open ? "border-steel" : "border-transparent",
      )}
    >
      <div className="container-site flex h-16 items-center gap-6">
        <Wordmark />

        <nav ref={navRef} aria-label="Main" className="hidden lg:block" onBlur={onBlurNav}>
          <ul className="flex items-center gap-1">
            {first ? linkItem(first) : null}
            <li className="relative">
              <button
                ref={triggerRef}
                type="button"
                className={cx(navLinkClass, "gap-1", open && "bg-paper")}
                aria-expanded={open}
                aria-controls={open ? "menu-solutions" : undefined}
                onClick={() => setOpenOn(open ? null : pathname)}
              >
                Solutions
                <ChevronDown
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className={cx("size-4 transition-transform duration-150", open && "rotate-180")}
                />
              </button>
              {open ? (
                <div
                  id="menu-solutions"
                  className="absolute top-12 left-0 w-80 rounded-panel border border-steel bg-paper p-2 shadow-float"
                >
                  <ul className="grid gap-1">
                    {solutions.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href} className="block rounded-control p-3 hover:bg-concrete">
                          <span className="block text-body font-semibold">{link.label}</span>
                          {link.description ? (
                            <span className="block text-small text-graphite">{link.description}</span>
                          ) : null}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </li>
            {rest.map(linkItem)}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle className="max-lg:hidden" />
          <a
            href={loginHref}
            className="hidden h-10 items-center rounded-control px-3 text-body font-medium hover:bg-paper lg:inline-flex"
            data-cta="header-login"
          >
            Log in
          </a>
          <Link
            href="/demo"
            className={buttonClass({ variant: "secondary", className: "max-lg:hidden" })}
            data-cta="header-demo"
          >
            Book a demo
          </Link>
          <a href={signupHref} className={buttonClass({ className: "max-lg:hidden" })} data-cta="header">
            Start free trial
          </a>
          <a
            href={mobileSignupHref}
            className={buttonClass({ size: "sm", className: "lg:hidden" })}
            data-cta="header-mobile"
          >
            Start free trial
          </a>
          <button
            ref={menuButtonRef}
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-control text-ink hover:bg-paper lg:hidden"
            aria-label="Open menu"
            aria-haspopup="dialog"
            onClick={openMobile}
          >
            <Menu aria-hidden="true" strokeWidth={1.75} className="size-6" />
          </button>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-concrete p-0 text-ink backdrop:bg-rubber/50 lg:hidden"
      >
        <div className="container-site flex h-16 items-center justify-between">
          <Wordmark />
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-control hover:bg-paper"
            aria-label="Close menu"
            onClick={closeMobile}
          >
            <X aria-hidden="true" strokeWidth={1.75} className="size-6" />
          </button>
        </div>
        {mobileReady ? (
          <nav aria-label="Main" className="container-site pb-10">
            {first ? <MobileLink link={first} /> : null}
            <details className="group border-b border-steel">
              <summary className="flex min-h-14 items-center justify-between text-lead font-semibold">
                Solutions
                <ChevronDown
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className="size-5 text-graphite transition-transform duration-200 group-open:rotate-180"
                />
              </summary>
              <ul className="grid gap-1 pb-4">
                {solutions.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="flex min-h-12 flex-col justify-center rounded-control px-2 hover:bg-paper"
                    >
                      <span className="text-body font-medium">{link.label}</span>
                      {link.description ? <span className="text-small text-graphite">{link.description}</span> : null}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
            {rest.map((link) => (
              <MobileLink key={link.href} link={link} />
            ))}
            <div className="border-b border-steel py-2">
              <ThemeToggle withLabel className="-ml-3" />
            </div>
            <div className="mt-8 grid gap-3">
              <a href={mobileSignupHref} className={buttonClass({ size: "lg" })} data-cta="mobile-menu">
                Start free trial
              </a>
              <Link
                href="/demo"
                className={buttonClass({ variant: "secondary", size: "lg" })}
                data-cta="mobile-menu-demo"
              >
                Book a demo
              </Link>
              <a
                href={loginHref}
                className="flex min-h-12 items-center justify-center font-medium"
                data-cta="mobile-menu-login"
              >
                Log in
              </a>
            </div>
          </nav>
        ) : null}
      </dialog>
    </header>
  );
}

function MobileLink({ link }: { link: NavLink }) {
  return (
    <div className="border-b border-steel">
      <Link href={link.href} className="flex min-h-14 items-center text-lead font-semibold">
        {link.label}
      </Link>
    </div>
  );
}
