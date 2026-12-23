import type { Metadata } from "next";
import Link from "next/link";
import { signInAction } from "@/app/admin/login/actions";
import { hasSupabaseConfig } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Admin Login",
  robots: { index: false, follow: false },
};

const messages: Record<string, string> = {
  credentials: "The email or password was not accepted.",
  access: "This account does not have admin access.",
  setup: "Admin sign-in is unavailable until Supabase is configured.",
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const configured = hasSupabaseConfig();

  return (
    <main className="admin-login-page">
      <div className="admin-login-card">
        <Link href="/" className="admin-brand">CHARDHAM <span>ADMIN</span></Link>
        <span className="eyebrow">Protected workspace</span>
        <h1>Sign in</h1>
        <p>Use an account that has been granted admin access by the database administrator.</p>
        {error && <p className="admin-alert" role="alert">{messages[error] ?? "Sign-in could not be completed."}</p>}
        {!configured ? (
          <div className="notice-box">Configure Supabase environment variables, apply the database migration and add an admin user before signing in.</div>
        ) : (
          <form action={signInAction} className="admin-login-form">
            <label>Email address<input name="email" type="email" autoComplete="username" required maxLength={254} /></label>
            <label>Password<input name="password" type="password" autoComplete="current-password" required maxLength={200} /></label>
            <button type="submit" className="button button-saffron">Sign in</button>
          </form>
        )}
        <Link className="text-link" href="/">← Back to website</Link>
      </div>
    </main>
  );
}
