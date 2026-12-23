import { redirect } from "next/navigation";
import { createSupabaseServerClient, hasSupabaseConfig } from "@/lib/supabase/server";

export async function requireAdmin() {
  if (!hasSupabaseConfig()) redirect("/admin/login?error=setup");
  const supabase = await createSupabaseServerClient({ readOnly: true });
  const { data: { user }, error: userError } = await supabase.auth.getUser();
  if (userError || !user) redirect("/admin/login");

  const { data: adminRole, error: roleError } = await supabase
    .from("admin_users")
    .select("role")
    .eq("user_id", user.id)
    .maybeSingle();
  if (roleError) throw new Error("Could not verify admin access.");
  if (!adminRole) redirect("/admin/login?error=access");
  return supabase;
}
