"use client";

import Link from "next/link";
import { useState } from "react";
import Image from "next/image";
import { Menu, Phone, X } from "lucide-react";
import { business, navigation } from "@/lib/site";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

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
          onClick={() => setMenuOpen(false)}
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
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
        <nav
          id="primary-navigation"
          className={`main-nav${menuOpen ? " is-open" : ""}`}
          aria-label="Main navigation"
        >
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </Link>
          ))}
          <Link className="button button-small nav-cta" href="/contact" onClick={() => setMenuOpen(false)}>
            Plan your yatra <span aria-hidden="true">↗</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
