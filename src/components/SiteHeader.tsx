import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from "react";
import { createPortal } from "react-dom";
import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown, ChevronRight, Menu, X } from "lucide-react";
import { practiceNav } from "@/lib/practice-nav";
import logoHeader from "./public/logo-header.webp";

/* Matches Tailwind's `lg` breakpoint. Below it, the hamburger menu is used. */
const DESKTOP_QUERY = "(min-width: 1024px)";

const hasTopics = (area: { topics?: unknown[] }) =>
  Array.isArray(area.topics) && area.topics.length > 0;

const mobileLinkClass =
  "block py-4 text-sm font-semibold uppercase tracking-wider text-primary transition-colors hover:text-primary/70";

const desktopLinkClass =
  "whitespace-nowrap text-sm font-medium uppercase tracking-wider text-foreground/80 transition-colors hover:text-primary";

export function SiteHeader() {
  const [practiceOpen, setPracticeOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pointerTypeRef = useRef<string | null>(null);
  const practiceRef = useRef<HTMLDivElement>(null);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  const cancelClose = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    closeTimeoutRef.current = null;
  };

  const closePractice = () => {
    cancelClose();
    setPracticeOpen(false);
    setOpenGroup(null);
  };

  const closeMobile = () => {
    setMobileOpen(false);
    setMobileExpanded(null);
  };

  /* Close every menu when the page changes */
  useEffect(() => {
    closePractice();
    closeMobile();
  }, [pathname]);

  /* Clear any pending close on unmount */
  useEffect(() => cancelClose, []);

  /* Lock page scroll while the mobile menu is open */
  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobileOpen]);

  /* Reset menus when a tablet rotates or a window is resized */
  useEffect(() => {
    const media = window.matchMedia(DESKTOP_QUERY);
    const handleChange = () => {
      closePractice();
      closeMobile();
    };
    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, []);

  /* Escape key and outside tap close the menus */
  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      closePractice();
      closeMobile();
    };
    const handleOutside = (event: globalThis.PointerEvent) => {
      if (!practiceRef.current?.contains(event.target as Node)) closePractice();
    };
    document.addEventListener("keydown", handleKey);
    document.addEventListener("pointerdown", handleOutside);
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.removeEventListener("pointerdown", handleOutside);
    };
  }, []);

  /* Hover behaviour is for a mouse only; touch uses taps */
  const handlePointerEnter = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    cancelClose();
    setPracticeOpen(true);
  };

  const handlePointerLeave = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    cancelClose();
    closeTimeoutRef.current = setTimeout(closePractice, 300);
  };

  const handlePracticeClick = (event: MouseEvent) => {
    /* A mouse click keeps the hovered menu open; touch and keyboard toggle it */
    const isMouse = event.detail > 0 && pointerTypeRef.current === "mouse";
    pointerTypeRef.current = null;
    if (isMouse || !practiceOpen) {
      cancelClose();
      setPracticeOpen(true);
    } else {
      closePractice();
    }
  };

  const mobilePanel = mobileOpen
    ? createPortal(
        <div
          id="mobile-menu"
          className="fixed inset-x-0 top-16 bottom-0 z-[60] overflow-y-auto overscroll-contain border-t border-border/60 bg-background pb-[env(safe-area-inset-bottom)] lg:hidden"
        >
          <nav className="mx-auto w-full max-w-3xl px-4 py-3 sm:px-6 sm:py-5 md:px-8">
            {practiceNav.map((area) => {
              const hasSub = hasTopics(area);
              const isExpanded = hasSub && mobileExpanded === area.slug;

              return (
                <div key={area.slug} className="border-b border-border/40">
                  <div className="flex min-h-14 items-center justify-between gap-3">
                    <Link
                      to={area.href}
                      className={`flex-1 ${mobileLinkClass}`}
                      onClick={closeMobile}
                    >
                      {area.title}
                    </Link>

                    {hasSub && (
                      <button
                        type="button"
                        aria-label={`Toggle ${area.title} submenu`}
                        aria-expanded={isExpanded}
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md transition-colors hover:bg-secondary"
                        onClick={() => setMobileExpanded(isExpanded ? null : area.slug)}
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`}
                        />
                      </button>
                    )}
                  </div>

                  {hasSub && (
                    <div
                      inert={!isExpanded}
                      className={`grid transition-all duration-200 ease-in-out ${
                        isExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="mb-3 ml-2 space-y-1 border-l border-border/60 pl-4 sm:ml-4 md:grid md:grid-cols-2 md:gap-x-4 md:space-y-0">
                          {(area.topics ?? []).map((topic) => (
                            <Link
                              key={topic.slug}
                              to={topic.href}
                              className="block rounded-sm px-2 py-2.5 text-sm leading-relaxed text-muted-foreground transition-colors hover:bg-secondary hover:text-primary"
                              onClick={closeMobile}
                            >
                              {topic.title}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            <Link
              to="/about"
              className={`border-b border-border/40 ${mobileLinkClass}`}
              onClick={closeMobile}
            >
              About Us
            </Link>
            <Link to="/contact" className={mobileLinkClass} onClick={closeMobile}>
              Contact Us
            </Link>
          </nav>
        </div>,
        document.body,
      )
    : null;

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 xl:px-10">
          <Link
            to="/"
            className="flex min-w-0 shrink items-center"
            aria-label="Practic Legal – Home"
          >
            <img
              src={logoHeader}
              alt="Practic Legal"
              className="h-9 w-auto max-w-full object-contain sm:h-10"
            />
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden items-center gap-7 lg:flex xl:gap-8">
            <div
              ref={practiceRef}
              className="relative"
              onPointerEnter={handlePointerEnter}
              onPointerLeave={handlePointerLeave}
              onBlur={(event) => {
                if (
                  event.relatedTarget &&
                  !event.currentTarget.contains(event.relatedTarget as Node)
                ) {
                  closePractice();
                }
              }}
            >
              <button
                type="button"
                className={`inline-flex items-center gap-1 py-2 ${desktopLinkClass}`}
                aria-expanded={practiceOpen}
                onPointerDown={(event) => {
                  pointerTypeRef.current = event.pointerType;
                }}
                onClick={handlePracticeClick}
              >
                Practice
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${practiceOpen ? "rotate-180" : ""}`}
                />
              </button>

              {practiceOpen && (
                <div className="absolute top-full right-0 z-[70] pt-3 2xl:right-auto 2xl:left-1/2 2xl:-translate-x-1/2">
                  {/* Submenus are positioned against this box, so they start at its top */}
                  <div className="relative w-60 xl:w-64 rounded-md border border-border bg-card py-1 shadow-xl">
                    {practiceNav.map((area) => {
                      const hasSub = hasTopics(area);
                      const groupOpen = hasSub && openGroup === area.slug;

                      return (
                        <div
                          key={area.slug}
                          onPointerEnter={(event) => {
                            if (event.pointerType === "mouse")
                              setOpenGroup(hasSub ? area.slug : null);
                          }}
                        >
                          <div className="flex items-center transition-colors hover:bg-secondary">
                            <Link
                              to={area.href}
                              className="min-w-0 flex-1 py-3 pl-4 text-sm font-medium uppercase tracking-wider text-foreground/80 hover:text-primary"
                              onClick={closePractice}
                            >
                              {area.title}
                            </Link>
                            {hasSub && (
                              <button
                                type="button"
                                aria-label={`Toggle ${area.title} submenu`}
                                aria-expanded={groupOpen}
                                className="flex w-10 shrink-0 items-center justify-center self-stretch text-foreground/80 hover:text-primary"
                                onClick={() => setOpenGroup(groupOpen ? null : area.slug)}
                              >
                                <ChevronRight className="h-4 w-4" />
                              </button>
                            )}
                          </div>

                          {/* Opens to the right */}
                          {groupOpen && (
                            <div className="absolute top-0 left-full pl-1">
                              <div className="max-h-[calc(100dvh-6rem)] w-60 xl:w-64 2xl:w-72 overflow-y-auto overscroll-contain rounded-md border border-border bg-card py-1 shadow-xl">
                                {(area.topics ?? []).map((topic) => (
                                  <Link
                                    key={topic.slug}
                                    to={topic.href}
                                    className="block px-4 py-3 text-sm leading-relaxed text-foreground/80 transition-colors hover:bg-secondary hover:text-primary"
                                    onClick={closePractice}
                                  >
                                    {topic.title}
                                  </Link>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <Link to="/about" className={desktopLinkClass}>
              About Us
            </Link>
            <Link to="/contact" className={desktopLinkClass}>
              Contact Us
            </Link>
          </nav>

          {/* MOBILE AND TABLET MENU BUTTON */}
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md transition-colors hover:bg-secondary lg:hidden"
            onClick={() => (mobileOpen ? closeMobile() : setMobileOpen(true))}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </header>

      {mobilePanel}
    </>
  );
}

export default SiteHeader;
