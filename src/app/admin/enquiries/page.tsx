import type { Metadata } from "next";
import Link from "next/link";
import { AdminShell } from "@/components/admin-shell";
import { createBookingFromEnquiry, updateEnquiryStatus } from "@/app/admin/actions";
import { requireAdmin } from "@/lib/admin";

export const metadata: Metadata = { title: "Manage Enquiries", robots: { index: false, follow: false } };

const statuses = ["new", "contacted", "converted", "closed"] as const;
const pageSize = 20;

export default async function AdminEnquiriesPage({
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
    .from("enquiries")
    .select("id, reference, full_name, mobile, email, travel_option, package_name, package_details, preferred_date, adults, children, pickup_location, status, created_at, customer_email_status, owner_email_status", { count: "exact" })
    .order("created_at", { ascending: false });
  if (status) query = query.eq("status", status);
  if (search) query = query.or(`reference.ilike.%${search}%,full_name.ilike.%${search}%,mobile.ilike.%${search}%`);
  const { data: enquiries, count, error } = await query.range((page - 1) * pageSize, page * pageSize - 1);
  if (error) throw new Error("Could not load enquiries.");
  const enquiryIds = enquiries.map((item) => item.id);
  const { data: bookings, error: bookingError } = enquiryIds.length
    ? await supabase.from("bookings").select("id, reference, enquiry_id").in("enquiry_id", enquiryIds)
    : { data: [], error: null };
  if (bookingError) throw new Error("Could not check related bookings.");
  const bookingByEnquiry = new Map((bookings ?? []).map((booking) => [booking.enquiry_id, booking]));
  const totalPages = Math.max(1, Math.ceil((count ?? 0) / pageSize));

  function pageHref(targetPage: number) {
    const queryParams = new URLSearchParams();
    if (search) queryParams.set("q", search);
    if (status) queryParams.set("status", status);
    queryParams.set("page", String(targetPage));
    return `/admin/enquiries?${queryParams.toString()}`;
  }

  return (
    <AdminShell active="/admin/enquiries">
      <div className="admin-page-heading"><div><span className="eyebrow">Customer requests</span><h1>Enquiries</h1><p>Enquiries are requests for follow-up, not confirmed bookings.</p></div></div>
      {params.error && <p className="admin-alert">{params.error === "booking" ? "A booking could not be created from that enquiry. It may already have a booking; check the bookings list." : "The requested enquiry update could not be completed. Refresh and try again."}</p>}
      <section className="admin-panel">
        <form className="admin-filters" action="/admin/enquiries">
          <label>Search reference, name or phone<input name="q" maxLength={60} defaultValue={search} placeholder="Search enquiries" /></label>
          <label>Status<select name="status" defaultValue={status ?? ""}><option value="">All statuses</option>{statuses.map((item) => <option value={item} key={item}>{item}</option>)}</select></label>
          <button type="submit" className="button button-saffron">Filter</button>
        </form>
        <div className="admin-panel-heading"><h2>Results</h2><span>{count ?? 0} enquiries</span></div>
        {enquiries.length === 0 ? <p className="admin-empty">No enquiries match these filters.</p> : (
          <div className="admin-table-scroll">
            <table className="admin-table">
              <thead><tr><th>Reference / traveller</th><th>Trip details</th><th>Received</th><th>Email notifications</th><th>Status</th><th>Update</th></tr></thead>
              <tbody>
                {enquiries.map((item) => (
                  <tr key={item.id}>
                    <td><strong>{item.reference}</strong><small>{item.full_name}</small><small><a href={`tel:${item.mobile}`}>{item.mobile}</a></small><small><a href={`mailto:${item.email}`}>{item.email}</a></small></td>
                    <td>{item.travel_option === "air" ? "Air / helicopter" : "Road"}<small>Explore: {item.package_name ?? "Not specified"}</small>{item.package_details && <small>Quote: {item.package_details}</small>}<small>{item.adults} adult(s) · {item.children} child(ren)</small><small>Travel date: {item.preferred_date}</small><small>Pickup: {item.pickup_location}</small></td>
                    <td>{new Date(item.created_at).toLocaleDateString("en-IN")}</td>
                    <td className="admin-email-statuses">
                      <small>Customer: <span className={`status-pill status-${item.customer_email_status}`}>{item.customer_email_status === "sent" ? "Accepted by Resend" : item.customer_email_status}</span></small>
                      <small>Owner: <span className={`status-pill status-${item.owner_email_status}`}>{item.owner_email_status === "sent" ? "Accepted by Resend" : item.owner_email_status}</span></small>
                      <small><Link href={`/admin/enquiries/${item.id}`}>View full enquiry</Link></small>
                    </td>
                    <td><span className={`status-pill status-${item.status}`}>{item.status}</span></td>
                    <td>
                      {bookingByEnquiry.has(item.id) && <Link className="admin-related-booking" href={`/admin/bookings?q=${bookingByEnquiry.get(item.id)?.reference}`}>Booking: {bookingByEnquiry.get(item.id)?.reference}</Link>}
                      <form action={updateEnquiryStatus} className="admin-inline-form">
                        <input type="hidden" name="id" value={item.id} /><input type="hidden" name="returnTo" value="/admin/enquiries" />
                        <select name="status" defaultValue={item.status} aria-label={`Status for ${item.reference}`}>{statuses.map((option) => <option value={option} key={option}>{option}</option>)}</select>
                        <button type="submit">Save</button>
                      </form>
                      {!bookingByEnquiry.has(item.id) && (
                        <form action={createBookingFromEnquiry} className="admin-convert-form">
                          <input type="hidden" name="id" value={item.id} />
                          <button type="submit">Create booking</button>
                        </form>
                      )}
                    </td>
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
