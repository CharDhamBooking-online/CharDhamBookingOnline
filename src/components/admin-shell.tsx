import Link from "next/link";
import { LayoutDashboard, LogOut, Package, CarFront, Hotel, BookOpenCheck, ClipboardList } from "lucide-react";
import { signOutAction } from "@/app/admin/actions";

const links = [
  { href: "/admin", label: "Overview", Icon: LayoutDashboard },
  { href: "/admin/enquiries", label: "Enquiries", Icon: ClipboardList },
  { href: "/admin/bookings", label: "Bookings", Icon: BookOpenCheck },
  { href: "/admin/packages", label: "Packages", Icon: Package },
  { href: "/admin/hotels", label: "Hotels", Icon: Hotel },
  { href: "/admin/vehicles", label: "Transport", Icon: CarFront },
];

export function AdminShell({
  children,
  active,
}: {
  children: React.ReactNode;
  active: string;
}) {
  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <Link href="/" className="admin-brand">CHARDHAM <span>ADMIN</span></Link>
        <nav aria-label="Admin navigation">
          {links.map(({ href, label, Icon }) => (
            <Link href={href} key={href} aria-current={active === href ? "page" : undefined}>
              <Icon size={17} />{label}
            </Link>
          ))}
        </nav>
        <form action={signOutAction}>
          <button type="submit"><LogOut size={17} /> Sign out</button>
        </form>
      </aside>
      <main className="admin-main">
        <div className="admin-topbar"><span>A Part of VacationHolidays</span><Link href="/">View website ↗</Link></div>
        {children}
      </main>
    </div>
  );
}
