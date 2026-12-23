import type { Metadata } from "next";
import Link from "next/link";
import { AdminShell } from "@/components/admin-shell";
import { requireAdmin } from "@/lib/admin";
import { updateEnquiryStatus } from "@/app/admin/actions";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  robots: { index: false, follow: false },
};

export default async function AdminDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; saved?: string }>;
}) {
  const supabase = await requireAdmin();
  const [{ count: enquiryCount, error: enquiryCountError }, { count: bookingCount, error: bookingCountError }, { count: packageCount, error: packageCountError }, { data: enquiries, error: enquiriesError }] = await Promise.all([
    supabase.from("enquiries").select("id", { count: "exact", head: true }),
    supabase.from("bookings").select("id", { count: "exact", head: true }),
    supabase.from("packages").select("id", { count: "exact", head: true }),
    supabase.from("enquiries").select("id, reference, full_name, mobile, email, travel_option, preferred_date, status, created_at").order("created_at", { ascending: false }).limit(10),
  ]);
  if (enquiryCountError || bookingCountError || packageCountError || enquiriesError) {
    throw new Error("Could not load the admin dashboard. Check the Supabase schema and access policies.");
  }
  const params = await searchParams;

  return (
    <AdminShell active="/admin">
      <div className="admin-page-heading">
        <div><span className="eyebrow">Workspace overview</span><h1>Dashboard</h1><p>Review incoming travel enquiries. An enquiry is not a confirmed booking.</p></div>
      </div>
      {params.error && <p className="admin-alert">The requested update could not be completed. Review the record and try again.</p>}
      {params.saved && <p className="admin-success">The record was updated.</p>}
      <div className="admin-stat-grid">
        <article><span>Total enquiries</span><strong>{enquiryCount ?? 0}</strong></article>
        <article><span>Total bookings</span><strong>{bookingCount ?? 0}</strong></article>
        <article><span>Packages</span><strong>{packageCount ?? 0}</strong></article>
      </div>
      <section className="admin-panel">
        <div className="admin-panel-heading"><h2>Recent enquiries</h2><Link href="/admin/enquiries">View all enquiries →</Link></div>
        {enquiries.length === 0 ? <p className="admin-empty">No enquiries yet.</p> : (
          <div className="admin-table-scroll">
            <table className="admin-table">
              <thead><tr><th>Reference / traveller</th><th>Travel</th><th>Preferred date</th><th>Status</th><th>Update</th></tr></thead>
              <tbody>
                {enquiries.map((item) => (
                  <tr key={item.id}>
                    <td><strong>{item.reference}</strong><small>{item.full_name} · {item.mobile}</small><small>{item.email}</small></td>
                    <td>{item.travel_option === "air" ? "Air / helicopter" : "Road"}</td>
                    <td>{item.preferred_date}</td>
                    <td><span className={`status-pill status-${item.status}`}>{item.status}</span></td>
                    <td>
                      <form action={updateEnquiryStatus} className="admin-inline-form">
                        <input type="hidden" name="id" value={item.id} />
                        <input type="hidden" name="returnTo" value="/admin" />
                        <select name="status" defaultValue={item.status} aria-label={`Status for ${item.reference}`}>
                          <option value="new">New</option><option value="contacted">Contacted</option><option value="converted">Converted</option><option value="closed">Closed</option>
                        </select>
                        <button type="submit">Save</button>
                      </form>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </AdminShell>
  );
}
