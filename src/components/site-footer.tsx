import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { business, navigation } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-main">
        <div className="footer-brand">
          <Link href="/" className="brand brand-light">
            <Image
              className="footer-logo"
              src="/chardham-booking-online-logo.png"
              alt="Chardham Booking Online, a part of VacationHolidays"
              width={500}
              height={159}
            />
          </Link>
          <p>Thoughtful planning for a meaningful journey through the Garhwal Himalaya.</p>
        </div>
        <div>
          <h2>Explore</h2>
          <ul className="footer-links">
            {navigation.slice(0, 6).map((item) => (
              <li key={item.href}><Link href={item.href}>{item.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Get in touch</h2>
          <ul className="contact-list">
            <li><MapPin size={17} /><span>{business.address}</span></li>
            <li><Phone size={17} /><a href={business.phoneHref}>{business.phone}</a></li>
            <li><Mail size={17} /><a href={`mailto:${business.email}`}>{business.email}</a></li>
          </ul>
          <Link className="footer-contact-link" href="/contact">
            Contact our team <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="shell footer-bottom-inner">
          <span>
            © {new Date().getFullYear()} Chardham Booking Online. All Rights Reserved.{" "}
            <span aria-hidden="true">|</span> Developed by{" "}
            <a
              href="https://github.com/AbhayCodes1"
              target="_blank"
              rel="noopener noreferrer"
            >
              Abhay Singh
            </a>{" "}
            ·{" "}
            <a
              href="https://www.linkedin.com/in/abhay-singh-codes1/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Abhay Singh on LinkedIn (opens in a new tab)"
            >
              LinkedIn
            </a>
          </span>
          <div className="legal-links">
            <Link href="/privacy-policy">Privacy</Link>
            <Link href="/terms-and-conditions">Terms</Link>
            <Link href="/cancellation-refund-policy">Cancellation &amp; Refund</Link>
            <Link href="/disclaimer">Disclaimer</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
