import { CategoryCard } from "@/components/storefront/category-card";
import { getCategories } from "@/lib/storefront/backend";

export const metadata = {
  title: "Categories",
};

export default async function CategoriesPage() {
  let categories;

  try {
    categories = await getCategories();
  } catch {
    return (
      <div className="storefront-state storefront-state-error">
        <h1>We can&rsquo;t load categories right now.</h1>
        <p>Please refresh the page in a moment.</p>
      </div>
    );
  }

  return (
    <div className="storefront-page">
      <header className="storefront-page-heading">
        <p className="storefront-eyebrow">Browse</p>
        <h1>Categories</h1>
      </header>
      {categories.length === 0 ? (
        <div className="storefront-state">
          <h2>No categories yet</h2>
          <p>Check back soon as we add to the catalog.</p>
        </div>
      ) : (
        <div className="storefront-category-grid">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      )}
    </div>
  );
}
