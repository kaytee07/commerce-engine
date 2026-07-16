import { StorefrontFooter } from "@/components/storefront/storefront-footer";
import { StorefrontHeader } from "@/components/storefront/storefront-header";

export default function StorefrontLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="storefront-shell">
      <StorefrontHeader />
      <main className="storefront-main">{children}</main>
      <StorefrontFooter />
    </div>
  );
}
