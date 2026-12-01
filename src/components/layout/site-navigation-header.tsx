"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";
import { SITE_NAVIGATION_LINKS, STUDIO_NAME } from "@/services/studio-profile-service";
import { SMOOTH_EASING_CURVE } from "@/components/animation/reveal-on-scroll";

const SCROLL_DISTANCE_BEFORE_SOLID_HEADER = 80;

function isNavigationLinkActive(currentPathname: string, linkHref: string): boolean {
  if (linkHref === "/") return currentPathname === "/";
  return currentPathname.startsWith(linkHref.replace(/\/$/, ""));
}

export function SiteNavigationHeader() {
  const currentPathname = usePathname();
  const { scrollY } = useScroll();
  const [headerIsSolid, setHeaderIsSolid] = useState(false);
  const [headerIsHidden, setHeaderIsHidden] = useState(false);
  const [mobileMenuIsOpen, setMobileMenuIsOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (currentScrollPosition) => {
    const previousScrollPosition = scrollY.getPrevious() ?? 0;
    setHeaderIsSolid(currentScrollPosition > SCROLL_DISTANCE_BEFORE_SOLID_HEADER);
    setHeaderIsHidden(currentScrollPosition > previousScrollPosition && currentScrollPosition > 400);
  });

  const closeMobileMenu = () => setMobileMenuIsOpen(false);
  const headerClassNames = ["site-header", headerIsSolid ? "site-header--solid" : "", mobileMenuIsOpen ? "site-header--menu-open" : ""].join(" ");

  return (
    <>
      <motion.header
        className={headerClassNames}
        animate={{ y: headerIsHidden && !mobileMenuIsOpen ? "-100%" : "0%" }}
        transition={{ duration: 0.5, ease: SMOOTH_EASING_CURVE }}
      >
        <Link href="/" className="site-header__wordmark" onClick={closeMobileMenu}>
          {STUDIO_NAME}
        </Link>

        <nav className="site-header__desktop-navigation" aria-label="Main navigation">
          {SITE_NAVIGATION_LINKS.map((navigationLink) => (
            <Link
              key={navigationLink.linkHref}
              href={navigationLink.linkHref}
              className={`site-header__link ${isNavigationLinkActive(currentPathname, navigationLink.linkHref) ? "site-header__link--active" : ""}`}
            >
              {navigationLink.linkLabel}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="site-header__menu-toggle"
          aria-label={mobileMenuIsOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuIsOpen}
          onClick={() => setMobileMenuIsOpen(!mobileMenuIsOpen)}
        >
          <span />
          <span />
        </button>
      </motion.header>

      <AnimatePresence>
        {mobileMenuIsOpen && (
          <motion.nav
            className="mobile-menu-overlay"
            aria-label="Mobile navigation"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.8, ease: SMOOTH_EASING_CURVE }}
          >
            {SITE_NAVIGATION_LINKS.map((navigationLink, linkPosition) => (
              <motion.div
                key={navigationLink.linkHref}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 + linkPosition * 0.08, duration: 0.7, ease: SMOOTH_EASING_CURVE }}
              >
                <Link href={navigationLink.linkHref} className="mobile-menu-overlay__link" onClick={closeMobileMenu}>
                  {navigationLink.linkLabel}
                </Link>
              </motion.div>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
