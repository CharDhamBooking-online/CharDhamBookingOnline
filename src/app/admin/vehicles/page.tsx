import type { Metadata } from "next";
import { AdminShell } from "@/components/admin-shell";
import { deleteVehicle, saveVehicle } from "@/app/admin/actions";
import { requireAdmin } from "@/lib/admin";

export const metadata: Metadata = { title: "Manage Transport", robots: { index: false, follow: false } };

function VehicleForm({
  item,
}: {
  item?: {
    id: string;
    name: string;
    vehicle_type: string;
    seating_capacity: number;
    features: string[];
    image_url: string | null;
    published: boolean;
  };
}) {
  return (
    <form action={saveVehicle} className="admin-edit-form">
      <input type="hidden" name="id" value={item?.id ?? ""} />
      <label>Vehicle name<input name="name" required minLength={2} maxLength={150} defaultValue={item?.name ?? ""} /></label>
      <label>Vehicle type<input name="vehicleType" required minLength={2} maxLength={80} defaultValue={item?.vehicle_type ?? ""} /></label>
      <label>Seating capacity<input type="number" name="seatingCapacity" required min={1} max={80} defaultValue={item?.seating_capacity ?? 1} /></label>
      <label>Features (comma-separated)<input name="features" maxLength={1000} defaultValue={item?.features.join(", ") ?? ""} /></label>
      <label className="admin-field-wide">Image URL (optional)<input type="url" name="imageUrl" maxLength={1000} defaultValue={item?.image_url ?? ""} /></label>
      <label className="admin-checkbox"><input type="checkbox" name="published" defaultChecked={item?.published ?? false} /> Publish listing (confirm fleet details and availability first)</label>
      <button className="button button-saffron" type="submit">{item ? "Save changes" : "Add vehicle"}</button>
    </form>
  );
}

export default async function AdminVehiclesPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; saved?: string }>;
}) {
  const supabase = await requireAdmin();
  const [{ data: vehicles, error }, params] = await Promise.all([
    supabase.from("vehicles").select("id, name, vehicle_type, seating_capacity, features, image_url, published").order("created_at", { ascending: false }),
    searchParams,
  ]);
  if (error) throw new Error("Could not load vehicle listings.");

  return (
    <AdminShell active="/admin/vehicles">
      <div className="admin-page-heading"><div><span className="eyebrow">Manage content</span><h1>Transport</h1><p>Publish vehicle information only after checking details. No availability is implied.</p></div></div>
      {params.error && <p className="admin-alert">The vehicle listing could not be saved or removed. Check the fields and try again.</p>}
      {params.saved && <p className="admin-success">Vehicle listing saved.</p>}
      <section className="admin-panel"><div className="admin-panel-heading"><h2>Add a vehicle</h2></div><VehicleForm /></section>
      <section className="admin-record-list">
        <h2>Existing listings <span>{vehicles.length}</span></h2>
        {vehicles.length === 0 && <p className="admin-empty">No vehicle listings have been added.</p>}
        {vehicles.map((item) => (
          <article className="admin-record" key={item.id}>
            <div className="admin-panel-heading"><h3>{item.name}</h3><span className={item.published ? "status-pill status-confirmed" : "status-pill"}>{item.published ? "Published" : "Draft"}</span></div>
            <VehicleForm item={item} />
            <form action={deleteVehicle} className="admin-delete-form"><input type="hidden" name="id" value={item.id} /><button type="submit">Delete listing</button></form>
          </article>
        ))}
      </section>
    </AdminShell>
  );
}
