import type { Metadata } from "next";
import Link from "next/link";
import { AdminShell } from "@/components/admin-shell";
import { updateBookingStatus } from "@/app/admin/actions";
import { requireAdmin } from "@/lib/admin";

export const metadata: Metadata = { title: "Manage Bookings", robots: { index: false, follow: false } };

const statuses = ["pending", "confirmed", "in_progress", "completed", "cancelled"] as const;
const pageSize = 20;

export default async function AdminBookingsPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; q?: string; status?: string; page?: string }>;
}) {
  const supabase = await requireAdmin();
  const params = await searchParams;
  const pageNumber = Number.parseInt(params.page ?? "1", 10);
  const page = Number.isFinite(pageNumber) && pageNumber > 0 ? Math.min(pageNumber, 100000) : 1;
  const status = statuses.find((item) => item === params.status);
  const search = (params.q ?? "").replace(/[^a-zA-Z0-9 @+_-]/g, "").slice(0, 60);
  let query = supabase
    .from("bookings")
    .select("id, reference, customer_name, customer_mobile, customer_email, status, travel_option, travel_date, party_size, total_amount, currency, created_at", { count: "exact" })
    .order("created_at", { ascending: false });
  if (status) query = query.eq("status", status);
  if (search) query = query.or(`reference.ilike.%${search}%,customer_name.ilike.%${search}%,customer_mobile.ilike.%${search}%`);
  const { data: bookings, count, error } = await query.range((page - 1) * pageSize, page * pageSize - 1);
  if (error) throw new Error("Could not load bookings.");
  const totalPages = Math.max(1, Math.ceil((count ?? 0) / pageSize));

  function pageHref(targetPage: number) {
    const queryParams = new URLSearchParams();
    if (search) queryParams.set("q", search);
    if (status) queryParams.set("status", status);
    queryParams.set("page", String(targetPage));
    return `/admin/bookings?${queryParams.toString()}`;
  }

  return (
    <AdminShell active="/admin/bookings">
      <div className="admin-page-heading"><div><span className="eyebrow">Confirmed arrangements</span><h1>Bookings</h1><p>Update booking status only after verifying the agreed service and customer communication.</p></div></div>
      {params.error && <p className="admin-alert">The booking status could not be updated. Refresh and try again.</p>}
      <section className="admin-panel">
        <form className="admin-filters" action="/admin/bookings">
          <label>Search reference, name or phone<input name="q" maxLength={60} defaultValue={search} placeholder="Search bookings" /></label>
          <label>Status<select name="status" defaultValue={status ?? ""}><option value="">All statuses</option>{statuses.map((item) => <option value={item} key={item}>{item.replace("_", " ")}</option>)}</select></label>
          <button type="submit" className="button button-saffron">Filter</button>
        </form>
        <div className="admin-panel-heading"><h2>Results</h2><span>{count ?? 0} bookings</span></div>
        {bookings.length === 0 ? <p className="admin-empty">No bookings match these filters.</p> : (
          <div className="admin-table-scroll">
            <table className="admin-table">
              <thead><tr><th>Reference / customer</th><th>Travel</th><th>Party</th><th>Amount</th><th>Status</th><th>Update</th></tr></thead>
              <tbody>
                {bookings.map((item) => (
                  <tr key={item.id}>
                    <td><strong>{item.reference}</strong><small>{item.customer_name}</small><small><a href={`tel:${item.customer_mobile}`}>{item.customer_mobile}</a></small><small><a href={`mailto:${item.customer_email}`}>{item.customer_email}</a></small></td>
                    <td>{item.travel_option === "air" ? "Air / helicopter" : "Road"}<small>{item.travel_date}</small></td>
                    <td>{item.party_size} traveller(s)</td>
                    <td>{item.total_amount === null ? "Not set" : new Intl.NumberFormat("en-IN", { style: "currency", currency: item.currency }).format(item.total_amount)}</td>
                    <td><span className={`status-pill status-${item.status}`}>{item.status.replace("_", " ")}</span></td>
                    <td><form action={updateBookingStatus} className="admin-inline-form">
                      <input type="hidden" name="id" value={item.id} />
                      <select name="status" defaultValue={item.status} aria-label={`Status for ${item.reference}`}>{statuses.map((option) => <option value={option} key={option}>{option.replace("_", " ")}</option>)}</select>
                      <button type="submit">Save</button>
                    </form></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <div className="admin-pagination">
          <span>Page {page} of {totalPages}</span>
          <div>{page > 1 && <Link href={pageHref(page - 1)}>← Previous</Link>}{page < totalPages && <Link href={pageHref(page + 1)}>Next →</Link>}</div>
        </div>
      </section>
    </AdminShell>
  );
}
