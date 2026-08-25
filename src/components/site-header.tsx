"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";

import { getRequestServiceHref } from "@/lib/cities";
import { siteConfig } from "@/lib/site";
import { SiteLogo } from "@/components/site-logo";

const NAV = [
  { href: "/services", label: "Services" },
  { href: "/service-areas", label: "Service Areas" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const pathname = usePathname() || "/";
  const [solid, setSolid] = useState(pathname !== "/");
  const [open, setOpen] = useState(false);
  const requestHref = getRequestServiceHref({ cta: "header" });
  const isHome = pathname === "/";

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isHome) {
      setSolid(true);
      return;
    }

    function onScroll() {
      setSolid(window.scrollY > 12);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className={`site-header${solid || open ? " is-solid" : ""}`}>
        <div className="site-header-inner">
          <SiteLogo />

          <nav className="site-nav" aria-label="Primary">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href || pathname.startsWith(`${item.href}/`) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="site-header-actions">
            <a className="header-phone" href={siteConfig.phoneHref} data-cta="header-phone">
              {siteConfig.phoneDisplay}
            </a>
            <Link className="btn-primary header-cta" href={requestHref} data-cta="header">
              Request Service
            </Link>
            <button
              type="button"
              className="header-menu-button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <div className="mobile-drawer" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="mobile-drawer-top">
            <SiteLogo size="drawer" onClick={() => setOpen(false)} />
            <button type="button" className="header-menu-button" aria-label="Close menu" onClick={() => setOpen(false)}>
              <X size={20} />
            </button>
          </div>
          <nav>
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mobile-drawer-actions">
            <a className="btn-secondary" href={siteConfig.phoneHref} data-cta="header-phone-menu">
              <Phone size={16} />
              {siteConfig.phoneDisplay}
            </a>
            <Link className="btn-primary" href={requestHref} data-cta="header-menu" onClick={() => setOpen(false)}>
              Request Service
            </Link>
          </div>
        </div>
      ) : null}
    </>
  );
}
