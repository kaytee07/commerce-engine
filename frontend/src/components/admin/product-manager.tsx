"use client";

import { FormEvent, useEffect, useState } from "react";

import type {
  ApiResponse,
  Category,
  Product,
  ProductStatus,
} from "@/lib/admin/contracts";

type EditorState =
  | { mode: "create"; product: null }
  | { mode: "edit"; product: Product };

const STATUS_LABEL: Record<ProductStatus, string> = {
  DRAFT: "Draft",
  ACTIVE: "Active",
  ARCHIVED: "Archived",
};

function formatMoney(amountMinorUnits: number, currency: string) {
  return new Intl.NumberFormat("en", {
    style: "currency",
    currency,
    currencyDisplay: "narrowSymbol",
  }).format(amountMinorUnits / 100);
}

function toMinorUnits(value: string) {
  const parsed = Number.parseFloat(value);
  if (!Number.isFinite(parsed)) return 0;
  return Math.round(parsed * 100);
}

function toMajorUnitsInput(amountMinorUnits: number) {
  return (amountMinorUnits / 100).toFixed(2);
}

async function productRequest<T>(url: string, init?: RequestInit) {
  const response = await fetch(url, init);
  const result = (await response.json()) as ApiResponse<T>;

  if (!response.ok || !result.success) {
    throw new Error(
      result.success ? "The request failed." : result.error.message,
    );
  }

  return result.data;
}

async function uploadProductImage(productId: string, image: File, altText: string) {
  const upload = await productRequest<{
    uploadUrl: string;
    storageKey: string;
    publicUrl: string;
    expiresInSeconds: number;
  }>(`/api/admin/products/${productId}/images/presign`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      contentType: image.type,
      sizeBytes: image.size,
    }),
  });

  const uploadResponse = await fetch(upload.uploadUrl, {
    method: "PUT",
    headers: {
      "content-type": image.type,
    },
    body: image,
  });

  if (!uploadResponse.ok) {
    throw new Error("The product image could not be uploaded to storage.");
  }

  return productRequest<Product>(`/api/admin/products/${productId}/images`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      storageKey: upload.storageKey,
      contentType: image.type,
      sizeBytes: image.size,
      altText,
    }),
  });
}

export function ProductManager({
  initialProducts,
  categories,
  canManage,
}: {
  initialProducts: Product[];
  categories: Category[];
  canManage: boolean;
}) {
  const [products, setProducts] = useState(initialProducts);
  const [editor, setEditor] = useState<EditorState | null>(null);
  const [pendingAction, setPendingAction] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    if (!editor) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape" && !pendingAction) {
        setEditor(null);
      }
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [editor, pendingAction]);

  function closeEditor() {
    if (pendingAction) return;
    setEditor(null);
    setError("");
    setConfirmDelete(false);
  }

  function replaceProduct(product: Product) {
    setProducts((current) =>
      current
        .map((item) => (item.id === product.id ? product : item))
        .sort(
          (a, b) =>
            new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
        ),
    );
  }

  async function submitProduct(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!editor) return;

    setPendingAction("save");
    setError("");
    setNotice("");
    const formData = new FormData(event.currentTarget);
    const slug = String(formData.get("slug") || "").trim();
    const description = String(formData.get("description") || "").trim();
    const shortDescription = String(
      formData.get("shortDescription") || "",
    ).trim();
    const compareAt = String(formData.get("compareAtAmount") || "").trim();
    const categoryId = String(formData.get("categoryId") || "").trim();
    const image = formData.get("image");

    const payload = {
      name: String(formData.get("name") || ""),
      ...(slug ? { slug } : {}),
      sku: String(formData.get("sku") || ""),
      description: description || null,
      shortDescription: shortDescription || null,
      status: String(formData.get("status") || "DRAFT") as ProductStatus,
      priceAmount: toMinorUnits(String(formData.get("priceAmount") || "0")),
      compareAtAmount: compareAt ? toMinorUnits(compareAt) : null,
      categoryId: categoryId || null,
    };
    const inventoryPayload = {
      quantity: Number(formData.get("stockQuantity") || 0),
      lowStockThreshold: Number(formData.get("lowStockThreshold") || 0),
      trackInventory: formData.get("trackInventory") === "on",
    };

    const wasCreate = editor.mode === "create";

    try {
      let product: Product;

      if (wasCreate) {
        product = await productRequest<Product>("/api/admin/products", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(payload),
        });
        // Merge immediately so a later inventory-save failure can't lead to
        // a duplicate-product retry: the product already exists server-side.
        setProducts((current) => [product, ...current]);
        setEditor({ mode: "edit", product });
      } else {
        product = await productRequest<Product>(
          `/api/admin/products/${editor.product.id}`,
          {
            method: "PATCH",
            headers: { "content-type": "application/json" },
            body: JSON.stringify(payload),
          },
        );
        replaceProduct(product);
      }

      product = await productRequest<Product>(
        `/api/admin/products/${product.id}/inventory`,
        {
          method: "PATCH",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(inventoryPayload),
        },
      );
      replaceProduct(product);
      if (image instanceof File && image.size > 0) {
        product = await uploadProductImage(product.id, image, product.name);
        replaceProduct(product);
      }
      setNotice(`${product.name} was ${wasCreate ? "created" : "updated"}.`);

      setEditor(null);
      setConfirmDelete(false);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "The product could not be saved.",
      );
    } finally {
      setPendingAction(null);
    }
  }

  async function deleteProduct() {
    if (!editor || editor.mode !== "edit") return;
    const product = editor.product;
    setPendingAction("delete");
    setError("");

    try {
      await productRequest<{ deleted: boolean; id: string }>(
        `/api/admin/products/${product.id}`,
        { method: "DELETE" },
      );
      setProducts((current) => current.filter((item) => item.id !== product.id));
      setNotice(`${product.name} was deleted.`);
      setEditor(null);
      setConfirmDelete(false);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "The product could not be deleted.",
      );
      setConfirmDelete(false);
    } finally {
      setPendingAction(null);
    }
  }

  const activeCount = products.filter((p) => p.status === "ACTIVE").length;
  const totalStock = products.reduce((total, p) => total + p.stockQuantity, 0);

  return (
    <>
      <div className="admin-catalog-page">
        <header className="admin-catalog-heading">
          <div>
            <p className="admin-eyebrow">Catalog structure</p>
            <h1>Products</h1>
            <p>Manage what customers can find, price, and buy.</p>
          </div>
          {canManage && (
            <button
              className="admin-primary-button admin-add-button"
              type="button"
              onClick={() => {
                setError("");
                setEditor({ mode: "create", product: null });
              }}
            >
              <span>New product</span>
              <span className="admin-button-arrow" aria-hidden="true">
                +
              </span>
            </button>
          )}
        </header>

        <section className="admin-catalog-summary" aria-label="Product summary">
          <div>
            <span>Total products</span>
            <strong>{products.length}</strong>
          </div>
          <div>
            <span>Active</span>
            <strong>{activeCount}</strong>
          </div>
          <div>
            <span>Units in stock</span>
            <strong>{totalStock}</strong>
          </div>
        </section>

        {(notice || error) && (
          <div
            className={`admin-catalog-alert ${error ? "is-error" : ""}`}
            role={error ? "alert" : "status"}
          >
            <span>{error || notice}</span>
            <button
              type="button"
              onClick={() => {
                setError("");
                setNotice("");
              }}
              aria-label="Dismiss message"
            >
              ×
            </button>
          </div>
        )}

        <section className="admin-product-list">
          <div className="admin-product-list-heading">
            <span>Name</span>
            <span>Category</span>
            <span>Price</span>
            <span>Stock</span>
            <span>Status</span>
            <span />
          </div>

          {products.length === 0 ? (
            <div className="admin-category-empty">
              <span className="admin-wordmark-mark" aria-hidden="true">
                P
              </span>
              <h2>Add your first product.</h2>
              <p>
                Products need a name, a unique SKU, and a price before they can
                be sold.
              </p>
              {canManage && (
                <button
                  type="button"
                  onClick={() => setEditor({ mode: "create", product: null })}
                >
                  Create first product <span aria-hidden="true">→</span>
                </button>
              )}
            </div>
          ) : (
            products.map((product) => (
              <article className="admin-product-row" key={product.id}>
                <div className="admin-category-identity">
                  {product.primaryImage ? (
                    <img
                      className="admin-product-thumb"
                      src={product.primaryImage.url}
                      alt=""
                    />
                  ) : (
                    <span aria-hidden="true">
                      {product.name.charAt(0).toUpperCase()}
                    </span>
                  )}
                  <div>
                    <strong>{product.name}</strong>
                    <small>{product.sku}</small>
                  </div>
                </div>
                <span data-label="Category">
                  {product.category?.name || "Unassigned"}
                </span>
                <span data-label="Price">
                  {formatMoney(product.priceAmount, product.currency)}
                </span>
                <span data-label="Stock">{product.stockQuantity}</span>
                <span
                  className={`admin-category-status ${
                    product.status === "ACTIVE" ? "is-active" : ""
                  }`}
                  data-label="Status"
                >
                  <i />
                  {STATUS_LABEL[product.status]}
                </span>
                <div className="admin-category-actions">
                  {canManage && (
                    <button
                      type="button"
                      onClick={() => {
                        setError("");
                        setConfirmDelete(false);
                        setEditor({ mode: "edit", product });
                      }}
                    >
                      Edit
                    </button>
                  )}
                </div>
              </article>
            ))
          )}
        </section>
      </div>

      {editor && (
        <div
          className="admin-editor-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeEditor();
          }}
        >
          <section
            className="admin-category-editor"
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-editor-title"
          >
            <header>
              <div>
                <p className="admin-eyebrow">
                  {editor.mode === "create" ? "New product" : "Edit product"}
                </p>
                <h2 id="product-editor-title">
                  {editor.mode === "create"
                    ? "Create product"
                    : editor.product.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeEditor}
                aria-label="Close product editor"
              >
                ×
              </button>
            </header>

            <form onSubmit={submitProduct}>
              <div className="admin-field">
                <label htmlFor="product-name">Product name</label>
                <input
                  id="product-name"
                  name="name"
                  required
                  minLength={2}
                  maxLength={160}
                  defaultValue={editor.product?.name || ""}
                  placeholder="e.g. Organic mango, 1kg"
                  autoFocus
                />
              </div>
              <div className="admin-category-form-row">
                <div className="admin-field">
                  <label htmlFor="product-sku">SKU</label>
                  <input
                    id="product-sku"
                    name="sku"
                    required
                    minLength={2}
                    maxLength={40}
                    defaultValue={editor.product?.sku || ""}
                    placeholder="MANGO-1KG"
                  />
                </div>
                <div className="admin-field">
                  <div className="admin-field-heading">
                    <label htmlFor="product-slug">URL slug</label>
                    <span>Generated if blank</span>
                  </div>
                  <input
                    id="product-slug"
                    name="slug"
                    maxLength={160}
                    defaultValue={editor.product?.slug || ""}
                    placeholder="organic-mango-1kg"
                  />
                </div>
              </div>
              <div className="admin-field">
                <div className="admin-field-heading">
                  <label htmlFor="product-short-description">
                    Short description
                  </label>
                  <span>Optional</span>
                </div>
                <input
                  id="product-short-description"
                  name="shortDescription"
                  maxLength={240}
                  defaultValue={editor.product?.shortDescription || ""}
                  placeholder="One line for listings"
                />
              </div>
              <div className="admin-field">
                <div className="admin-field-heading">
                  <label htmlFor="product-description">Description</label>
                  <span>Optional</span>
                </div>
                <textarea
                  id="product-description"
                  name="description"
                  maxLength={5000}
                  defaultValue={editor.product?.description || ""}
                  placeholder="Full product description."
                />
              </div>
              <div className="admin-category-form-row">
                <div className="admin-field">
                  <label htmlFor="product-price">Price</label>
                  <input
                    id="product-price"
                    name="priceAmount"
                    type="number"
                    min={0}
                    step="0.01"
                    required
                    defaultValue={
                      editor.product
                        ? toMajorUnitsInput(editor.product.priceAmount)
                        : ""
                    }
                    placeholder="0.00"
                  />
                </div>
                <div className="admin-field">
                  <div className="admin-field-heading">
                    <label htmlFor="product-compare-at">Compare-at price</label>
                    <span>Optional</span>
                  </div>
                  <input
                    id="product-compare-at"
                    name="compareAtAmount"
                    type="number"
                    min={0}
                    step="0.01"
                    defaultValue={
                      editor.product?.compareAtAmount != null
                        ? toMajorUnitsInput(editor.product.compareAtAmount)
                        : ""
                    }
                    placeholder="0.00"
                  />
                </div>
              </div>
              <div className="admin-category-form-row">
                <div className="admin-field">
                  <label htmlFor="product-category">Category</label>
                  <select
                    id="product-category"
                    name="categoryId"
                    defaultValue={editor.product?.category?.id || ""}
                  >
                    <option value="">Unassigned</option>
                    {categories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="admin-field">
                  <label htmlFor="product-status">Status</label>
                  <select
                    id="product-status"
                    name="status"
                    defaultValue={editor.product?.status || "DRAFT"}
                  >
                    <option value="DRAFT">Draft</option>
                    <option value="ACTIVE">Active</option>
                    <option value="ARCHIVED">Archived</option>
                  </select>
                </div>
              </div>
              <div className="admin-category-form-row">
                <div className="admin-field">
                  <label htmlFor="product-stock">Stock quantity</label>
                  <input
                    id="product-stock"
                    name="stockQuantity"
                    type="number"
                    min={0}
                    step="1"
                    defaultValue={editor.product?.stockQuantity ?? 0}
                  />
                </div>
                <label className="admin-category-switch">
                  <input
                    name="trackInventory"
                    type="checkbox"
                    defaultChecked={editor.product?.trackInventory ?? true}
                  />
                  <span aria-hidden="true" />
                  <div>
                    <strong>Track inventory</strong>
                    <small>Stock quantity is enforced</small>
                  </div>
                </label>
              </div>
              <div className="admin-field">
                <div className="admin-field-heading">
                  <label htmlFor="product-low-stock">Low stock threshold</label>
                  <span>Stored for future alerting</span>
                </div>
                <input
                  id="product-low-stock"
                  name="lowStockThreshold"
                  type="number"
                  min={0}
                  step="1"
                  defaultValue={editor.product?.lowStockThreshold ?? 5}
                />
              </div>
              <div className="admin-field">
                <div className="admin-field-heading">
                  <label htmlFor="product-image">Product image</label>
                  <span>JPEG, PNG, WebP, or GIF up to 5 MB</span>
                </div>
                {editor.product?.primaryImage ? (
                  <div className="admin-product-image-preview">
                    <img
                      src={editor.product.primaryImage.url}
                      alt={editor.product.primaryImage.altText || ""}
                    />
                  </div>
                ) : null}
                <input
                  id="product-image"
                  name="image"
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                />
              </div>

              {error && (
                <div className="admin-editor-error" role="alert">
                  {error}
                </div>
              )}

              <footer>
                {editor.mode === "edit" && !confirmDelete && (
                  <button
                    className="admin-delete-button"
                    type="button"
                    onClick={() => setConfirmDelete(true)}
                    disabled={pendingAction !== null}
                  >
                    Delete
                  </button>
                )}
                {editor.mode === "edit" && confirmDelete && (
                  <div className="admin-delete-confirm">
                    <span>Delete permanently?</span>
                    <button
                      type="button"
                      onClick={deleteProduct}
                      disabled={pendingAction === "delete"}
                    >
                      {pendingAction === "delete" ? "Deleting" : "Confirm"}
                    </button>
                    <button type="button" onClick={() => setConfirmDelete(false)}>
                      Cancel
                    </button>
                  </div>
                )}
                <div className="admin-editor-actions">
                  <button type="button" onClick={closeEditor}>
                    Cancel
                  </button>
                  <button
                    className="admin-primary-button"
                    type="submit"
                    disabled={pendingAction !== null}
                  >
                    {pendingAction === "save"
                      ? "Saving"
                      : editor.mode === "create"
                        ? "Create product"
                        : "Save changes"}
                  </button>
                </div>
              </footer>
            </form>
          </section>
        </div>
      )}
    </>
  );
}
