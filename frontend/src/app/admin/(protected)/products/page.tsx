import { ProductManager } from "@/components/admin/product-manager";
import { getCategories, getCurrentAdmin, getProducts } from "@/lib/admin/backend";

export const metadata = {
  title: "Products",
};

export default async function ProductsPage() {
  const [products, categories, admin] = await Promise.all([
    getProducts(),
    getCategories(),
    getCurrentAdmin(),
  ]);

  return (
    <ProductManager
      initialProducts={products}
      categories={categories}
      canManage={admin?.role === "SUPER_ADMIN"}
    />
  );
}
