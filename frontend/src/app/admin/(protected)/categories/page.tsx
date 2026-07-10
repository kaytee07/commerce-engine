import { CategoryManager } from "@/components/admin/category-manager";
import { getCategories, getCurrentAdmin } from "@/lib/admin/backend";

export const metadata = {
  title: "Categories",
};

export default async function CategoriesPage() {
  const [categories, admin] = await Promise.all([
    getCategories(),
    getCurrentAdmin(),
  ]);

  return (
    <CategoryManager
      initialCategories={categories}
      canManage={admin?.role === "SUPER_ADMIN"}
    />
  );
}
