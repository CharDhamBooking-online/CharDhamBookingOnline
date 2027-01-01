"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { business, navigation, yatraNavigation } from "@/lib/site";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [currentHash, setCurrentHash] = useState("");
  const pathname = usePathname();

  useEffect(() => {
    const updateHash = () => setCurrentHash(window.location.hash);
    updateHash();
    window.addEventListener("hashchange", updateHash);
    return () => window.removeEventListener("hashchange", updateHash);
  }, []);

  function closeMenus() {
    setMenuOpen(false);
    setOpenDropdown(null);
  }

  return (
    <header className="site-header">
      <div className="topline">
        <div className="shell topline-inner">
          <span>A Part of VacationHolidays</span>
          <a href={business.phoneHref}>
            <Phone size={14} aria-hidden="true" />
            {business.phone}
          </a>
        </div>
      </div>
      <div className="shell nav-wrap">
        <Link
          href="/"
          className="brand"
          aria-label="Chardham Booking Online home"
          onClick={closeMenus}
        >
          <Image
            className="brand-logo"
            src="/chardham-booking-online-logo.png"
            alt="Chardham Booking Online, a part of VacationHolidays"
            width={500}
            height={159}
            priority
          />
        </Link>
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => {
            setMenuOpen((open) => !open);
            setOpenDropdown(null);
          }}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
        <nav
          id="primary-navigation"
          className={`main-nav${menuOpen ? " is-open" : ""}`}
          aria-label="Main navigation"
        >
          <Link
            href="/"
            onClick={closeMenus}
            className={pathname === "/" ? "is-active" : undefined}
            aria-current={pathname === "/" ? "page" : undefined}
          >
            Home
          </Link>
          {yatraNavigation.map((item) => (
            <div
              className={`nav-dropdown${openDropdown === item.href ? " is-expanded" : ""}`}
              key={item.href}
            >
              <div className="nav-dropdown-row">
                <Link
                  className={`nav-dropdown-link${pathname.startsWith(item.href) ? " is-active" : ""}`}
                  href={item.href}
                  onClick={closeMenus}
                  aria-current={pathname.startsWith(item.href) ? "page" : undefined}
                >
                  {item.label}
                </Link>
                <button
                  type="button"
                  className="nav-dropdown-toggle"
                  aria-label={`Show ${item.label} packages`}
                  aria-expanded={openDropdown === item.href}
                  aria-controls={`${item.href.slice(1)}-submenu`}
                  onClick={() => setOpenDropdown((open) => open === item.href ? null : item.href)}
                >
                  <ChevronDown size={14} aria-hidden="true" />
                </button>
              </div>
              <div className="nav-dropdown-menu" id={`${item.href.slice(1)}-submenu`}>
                {item.options.map((option) => (
                  <Link
                    href={option.href}
                    key={option.id}
                    onClick={closeMenus}
                    className={
                      pathname === item.href && currentHash === `#package-${option.id}`
                        ? "is-active"
                        : undefined
                    }
                    aria-current={
                      pathname === item.href && currentHash === `#package-${option.id}`
                        ? "location"
                        : undefined
                    }
                  >
                    {option.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={closeMenus}
              className={pathname === item.href ? "is-active" : undefined}
              aria-current={pathname === item.href ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
          <Link className="button button-small nav-cta" href="/contact#enquiry-form" onClick={closeMenus}>
            Plan your yatra <span aria-hidden="true">↗</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
