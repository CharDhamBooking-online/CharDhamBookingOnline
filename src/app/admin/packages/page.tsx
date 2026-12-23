import type { Metadata } from "next";
import { AdminShell } from "@/components/admin-shell";
import { deletePackage, savePackage } from "@/app/admin/actions";
import { requireAdmin } from "@/lib/admin";

export const metadata: Metadata = { title: "Manage Packages", robots: { index: false, follow: false } };

function PackageForm({
  item,
}: {
  item?: {
    id: string;
    slug: string;
    name: string;
    travel_option: "road" | "air";
    description: string;
    price: number | null;
    price_note: string | null;
    published: boolean;
  };
}) {
  return (
    <form action={savePackage} className="admin-edit-form">
      <input type="hidden" name="id" value={item?.id ?? ""} />
      <label>Package name<input name="name" required minLength={2} maxLength={120} defaultValue={item?.name ?? ""} /></label>
      <label>URL slug<input name="slug" required pattern="[a-z0-9]+(?:-[a-z0-9]+)*" maxLength={80} defaultValue={item?.slug ?? ""} /></label>
      <label>Travel option<select name="travelOption" defaultValue={item?.travel_option ?? "road"}><option value="road">Road</option><option value="air">Air / helicopter enquiry</option></select></label>
      <label>Price (INR, optional)<input name="price" inputMode="decimal" pattern="(?:[0-9]+(?:\.[0-9]{1,2})?)?" defaultValue={item?.price ?? ""} /></label>
      <label>Price note<input name="priceNote" maxLength={200} placeholder="e.g. Contact us for current details" defaultValue={item?.price_note ?? ""} /></label>
      <label className="admin-field-wide">Description<textarea name="description" rows={3} maxLength={2000} defaultValue={item?.description ?? ""} /></label>
      <label className="admin-checkbox"><input type="checkbox" name="published" defaultChecked={item?.published ?? false} /> Published on the public website</label>
      <button className="button button-saffron" type="submit">{item ? "Save changes" : "Add package"}</button>
    </form>
  );
}

export default async function AdminPackagesPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; saved?: string }>;
}) {
  const supabase = await requireAdmin();
  const [{ data: packages, error }, params] = await Promise.all([
    supabase.from("packages").select("id, slug, name, travel_option, description, price, price_note, published").order("created_at", { ascending: false }),
    searchParams,
  ]);
  if (error) throw new Error("Could not load packages.");

  return (
    <AdminShell active="/admin/packages">
      <div className="admin-page-heading"><div><span className="eyebrow">Manage content</span><h1>Packages</h1><p>Only publish details that have been reviewed and confirmed.</p></div></div>
      {params.error && <p className="admin-alert">The package could not be saved or removed. Check the fields and try again.</p>}
      {params.saved && <p className="admin-success">Package changes saved.</p>}
      <section className="admin-panel"><div className="admin-panel-heading"><h2>Add a package</h2></div><PackageForm /></section>
      <section className="admin-record-list">
        <h2>Existing packages <span>{packages.length}</span></h2>
        {packages.length === 0 && <p className="admin-empty">No packages have been added.</p>}
        {packages.map((item) => (
          <article className="admin-record" key={item.id}>
            <div className="admin-panel-heading"><h3>{item.name}</h3><span className={item.published ? "status-pill status-confirmed" : "status-pill"}>{item.published ? "Published" : "Draft"}</span></div>
            <PackageForm item={item} />
            <form action={deletePackage} className="admin-delete-form"><input type="hidden" name="id" value={item.id} /><button type="submit">Delete package</button></form>
          </article>
        ))}
      </section>
    </AdminShell>
  );
}
