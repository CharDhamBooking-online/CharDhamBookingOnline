import type { Metadata } from "next";
import { AdminShell } from "@/components/admin-shell";
import { deleteHotel, saveHotel } from "@/app/admin/actions";
import { requireAdmin } from "@/lib/admin";

export const metadata: Metadata = { title: "Manage Hotels", robots: { index: false, follow: false } };

function HotelForm({
  item,
}: {
  item?: {
    id: string;
    name: string;
    location: string;
    description: string;
    facilities: string[];
    room_types: string[];
    image_url: string | null;
    published: boolean;
  };
}) {
  return (
    <form action={saveHotel} className="admin-edit-form">
      <input type="hidden" name="id" value={item?.id ?? ""} />
      <label>Property name<input name="name" required minLength={2} maxLength={150} defaultValue={item?.name ?? ""} /></label>
      <label>Location<input name="location" required minLength={2} maxLength={200} defaultValue={item?.location ?? ""} /></label>
      <label className="admin-field-wide">Description<textarea name="description" rows={3} maxLength={2000} defaultValue={item?.description ?? ""} /></label>
      <label>Facilities (comma-separated)<input name="facilities" maxLength={1000} defaultValue={item?.facilities.join(", ") ?? ""} /></label>
      <label>Room types (comma-separated)<input name="roomTypes" maxLength={500} defaultValue={item?.room_types.join(", ") ?? ""} /></label>
      <label className="admin-field-wide">Image URL (optional)<input type="url" name="imageUrl" maxLength={1000} defaultValue={item?.image_url ?? ""} /></label>
      <label className="admin-checkbox"><input type="checkbox" name="published" defaultChecked={item?.published ?? false} /> Publish listing (confirm property relationship and information first)</label>
      <button className="button button-saffron" type="submit">{item ? "Save changes" : "Add hotel"}</button>
    </form>
  );
}

export default async function AdminHotelsPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; saved?: string }>;
}) {
  const supabase = await requireAdmin();
  const [{ data: hotels, error }, params] = await Promise.all([
    supabase.from("hotels").select("id, name, location, description, facilities, room_types, image_url, published").order("created_at", { ascending: false }),
    searchParams,
  ]);
  if (error) throw new Error("Could not load hotel listings.");

  return (
    <AdminShell active="/admin/hotels">
      <div className="admin-page-heading"><div><span className="eyebrow">Manage content</span><h1>Hotels</h1><p>Verify property details and relationship before publishing.</p></div></div>
      {params.error && <p className="admin-alert">The hotel listing could not be saved or removed. Check the fields and try again.</p>}
      {params.saved && <p className="admin-success">Hotel listing saved.</p>}
      <section className="admin-panel"><div className="admin-panel-heading"><h2>Add a hotel</h2></div><HotelForm /></section>
      <section className="admin-record-list">
        <h2>Existing listings <span>{hotels.length}</span></h2>
        {hotels.length === 0 && <p className="admin-empty">No hotel listings have been added.</p>}
        {hotels.map((item) => (
          <article className="admin-record" key={item.id}>
            <div className="admin-panel-heading"><h3>{item.name}</h3><span className={item.published ? "status-pill status-confirmed" : "status-pill"}>{item.published ? "Published" : "Draft"}</span></div>
            <HotelForm item={item} />
            <form action={deleteHotel} className="admin-delete-form"><input type="hidden" name="id" value={item.id} /><button type="submit">Delete listing</button></form>
          </article>
        ))}
      </section>
    </AdminShell>
  );
}
