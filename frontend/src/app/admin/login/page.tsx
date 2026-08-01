import Link from "next/link";
import { redirect } from "next/navigation";

import { BrandLogo } from "@/components/brand-logo";
import { LoginForm } from "@/components/admin/login-form";
import { getCurrentAdmin } from "@/lib/admin/backend";

type LoginPageProps = {
  searchParams: Promise<{ next?: string | string[] }>;
};

function getSafeNextPath(value: string | string[] | undefined) {
  const path = Array.isArray(value) ? value[0] : value;
  return path?.startsWith("/admin") && !path.startsWith("//")
    ? path
    : "/admin";
}

export default async function AdminLoginPage({
  searchParams,
}: LoginPageProps) {
  const nextPath = getSafeNextPath((await searchParams).next);
  const admin = await getCurrentAdmin().catch(() => null);

  if (admin) {
    redirect(nextPath);
  }

  return (
    <main className="admin-login-page">
      <section className="admin-login-story" aria-label="Administration overview">
        <Link className="admin-wordmark" href="/" aria-label="P10 Caps home">
          <BrandLogo priority />
        </Link>

        <div className="admin-login-copy">
          <p className="admin-eyebrow">P10 Caps, clearly managed</p>
          <h1>
            A quieter place
            <br />
            to run your store.
          </h1>
          <p className="admin-login-intro">
            Products, orders, customers, and performance—all kept in focus,
            without the noise.
          </p>
        </div>

        <div className="admin-login-proof">
          <span className="admin-status-dot" aria-hidden="true" />
          <div>
            <strong>Private administration</strong>
            <span>Protected by secure, server-verified sessions</span>
          </div>
        </div>
      </section>

      <section className="admin-login-panel">
        <div className="admin-login-card">
          <div className="admin-login-heading">
            <p className="admin-mobile-brand">
              <BrandLogo />
            </p>
            <h2>Welcome back</h2>
            <p>Sign in with your administrator account.</p>
          </div>
          <LoginForm nextPath={nextPath} />
          <p className="admin-login-support">
            Having trouble? Contact your account owner.
          </p>
        </div>
        <p className="admin-login-footer">
          Authorized personnel only · Session activity is securely recorded
        </p>
      </section>
    </main>
  );
}
