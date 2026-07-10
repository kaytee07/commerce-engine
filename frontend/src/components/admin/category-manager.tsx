"use client";

import { FormEvent, useEffect, useState } from "react";

import type { ApiResponse, Category } from "@/lib/admin/contracts";

type EditorState =
  | { mode: "create"; category: null }
  | { mode: "edit"; category: Category };

async function categoryRequest<T>(url: string, init?: RequestInit) {
  const response = await fetch(url, init);
  const result = (await response.json()) as ApiResponse<T>;

  if (!response.ok || !result.success) {
    throw new Error(
      result.success ? "The request failed." : result.error.message,
    );
  }

  return result.data;
}

export function CategoryManager({
  initialCategories,
  canManage,
}: {
  initialCategories: Category[];
  canManage: boolean;
}) {
  const [categories, setCategories] = useState(initialCategories);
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

  function replaceCategory(category: Category) {
    setCategories((current) =>
      current
        .map((item) => (item.id === category.id ? category : item))
        .sort((a, b) => a.sortOrder - b.sortOrder || a.name.localeCompare(b.name)),
    );
  }

  async function submitCategory(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!editor) return;

    setPendingAction("save");
    setError("");
    setNotice("");
    const formData = new FormData(event.currentTarget);
    const slug = String(formData.get("slug") || "").trim();
    const payload = {
      name: String(formData.get("name") || ""),
      ...(slug ? { slug } : {}),
      description: String(formData.get("description") || "").trim() || null,
      sortOrder: Number(formData.get("sortOrder") || 0),
      isActive: formData.get("isActive") === "on",
    };

    try {
      if (editor.mode === "create") {
        const category = await categoryRequest<Category>(
          "/api/admin/categories",
          {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify(payload),
          },
        );
        setCategories((current) =>
          [...current, category].sort(
            (a, b) => a.sortOrder - b.sortOrder || a.name.localeCompare(b.name),
          ),
        );
        setNotice(`${category.name} was created.`);
      } else {
        const category = await categoryRequest<Category>(
          `/api/admin/categories/${editor.category.id}`,
          {
            method: "PATCH",
            headers: { "content-type": "application/json" },
            body: JSON.stringify(payload),
          },
        );
        replaceCategory(category);
        setNotice(`${category.name} was updated.`);
      }

      setEditor(null);
      setConfirmDelete(false);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "The category could not be saved.",
      );
    } finally {
      setPendingAction(null);
    }
  }

  async function toggleCategory(category: Category) {
    setPendingAction(category.id);
    setError("");
    setNotice("");

    try {
      const updated = await categoryRequest<Category>(
        `/api/admin/categories/${category.id}`,
        {
          method: "PATCH",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ isActive: !category.isActive }),
        },
      );
      replaceCategory(updated);
      setNotice(
        `${updated.name} is now ${updated.isActive ? "active" : "inactive"}.`,
      );
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "The category could not be updated.",
      );
    } finally {
      setPendingAction(null);
    }
  }

  async function deleteCategory() {
    if (!editor || editor.mode !== "edit") return;
    const category = editor.category;
    setPendingAction("delete");
    setError("");

    try {
      await categoryRequest<{ deleted: boolean; id: string }>(
        `/api/admin/categories/${category.id}`,
        { method: "DELETE" },
      );
      setCategories((current) =>
        current.filter((item) => item.id !== category.id),
      );
      setNotice(`${category.name} was deleted.`);
      setEditor(null);
      setConfirmDelete(false);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "The category could not be deleted.",
      );
      setConfirmDelete(false);
    } finally {
      setPendingAction(null);
    }
  }

  const activeCount = categories.filter((category) => category.isActive).length;
  const assignedProducts = categories.reduce(
    (total, category) => total + category.productCount,
    0,
  );

  return (
    <>
      <div className="admin-catalog-page">
        <header className="admin-catalog-heading">
          <div>
            <p className="admin-eyebrow">Catalog structure</p>
            <h1>Categories</h1>
            <p>Organize how customers move through your product range.</p>
          </div>
          {canManage && (
            <button
              className="admin-primary-button admin-add-button"
              type="button"
              onClick={() => {
                setError("");
                setEditor({ mode: "create", category: null });
              }}
            >
              <span>New category</span>
              <span className="admin-button-arrow" aria-hidden="true">
                +
              </span>
            </button>
          )}
        </header>

        <section className="admin-catalog-summary" aria-label="Category summary">
          <div>
            <span>Total categories</span>
            <strong>{categories.length}</strong>
          </div>
          <div>
            <span>Active</span>
            <strong>{activeCount}</strong>
          </div>
          <div>
            <span>Assigned products</span>
            <strong>{assignedProducts}</strong>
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

        <section className="admin-category-list">
          <div className="admin-category-list-heading">
            <span>Name</span>
            <span>Products</span>
            <span>Order</span>
            <span>Status</span>
            <span />
          </div>

          {categories.length === 0 ? (
            <div className="admin-category-empty">
              <span className="admin-wordmark-mark" aria-hidden="true">
                C
              </span>
              <h2>Build your catalog structure.</h2>
              <p>
                Create the first category before adding products to your store.
              </p>
              {canManage && (
                <button
                  type="button"
                  onClick={() => setEditor({ mode: "create", category: null })}
                >
                  Create first category <span aria-hidden="true">→</span>
                </button>
              )}
            </div>
          ) : (
            categories.map((category) => (
              <article className="admin-category-row" key={category.id}>
                <div className="admin-category-identity">
                  <span aria-hidden="true">
                    {category.name.charAt(0).toUpperCase()}
                  </span>
                  <div>
                    <strong>{category.name}</strong>
                    <small>/{category.slug}</small>
                  </div>
                </div>
                <span data-label="Products">{category.productCount}</span>
                <span data-label="Order">{category.sortOrder}</span>
                <span
                  className={`admin-category-status ${
                    category.isActive ? "is-active" : ""
                  }`}
                  data-label="Status"
                >
                  <i />
                  {category.isActive ? "Active" : "Inactive"}
                </span>
                <div className="admin-category-actions">
                  {canManage && (
                    <>
                      <button
                        type="button"
                        onClick={() => toggleCategory(category)}
                        disabled={pendingAction === category.id}
                      >
                        {pendingAction === category.id
                          ? "Saving"
                          : category.isActive
                            ? "Deactivate"
                            : "Activate"}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setError("");
                          setConfirmDelete(false);
                          setEditor({ mode: "edit", category });
                        }}
                      >
                        Edit
                      </button>
                    </>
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
            aria-labelledby="category-editor-title"
          >
            <header>
              <div>
                <p className="admin-eyebrow">
                  {editor.mode === "create" ? "New taxonomy" : "Edit taxonomy"}
                </p>
                <h2 id="category-editor-title">
                  {editor.mode === "create"
                    ? "Create category"
                    : editor.category.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeEditor}
                aria-label="Close category editor"
              >
                ×
              </button>
            </header>

            <form onSubmit={submitCategory}>
              <div className="admin-field">
                <label htmlFor="category-name">Category name</label>
                <input
                  id="category-name"
                  name="name"
                  required
                  minLength={2}
                  maxLength={80}
                  defaultValue={editor.category?.name || ""}
                  placeholder="e.g. Fresh produce"
                  autoFocus
                />
              </div>
              <div className="admin-field">
                <div className="admin-field-heading">
                  <label htmlFor="category-slug">URL slug</label>
                  <span>Generated if blank</span>
                </div>
                <input
                  id="category-slug"
                  name="slug"
                  maxLength={80}
                  defaultValue={editor.category?.slug || ""}
                  placeholder="fresh-produce"
                />
              </div>
              <div className="admin-field">
                <div className="admin-field-heading">
                  <label htmlFor="category-description">Description</label>
                  <span>Optional</span>
                </div>
                <textarea
                  id="category-description"
                  name="description"
                  maxLength={500}
                  defaultValue={editor.category?.description || ""}
                  placeholder="A concise internal description."
                />
              </div>
              <div className="admin-category-form-row">
                <div className="admin-field">
                  <label htmlFor="category-order">Display order</label>
                  <input
                    id="category-order"
                    name="sortOrder"
                    type="number"
                    min={0}
                    max={10_000}
                    defaultValue={editor.category?.sortOrder || 0}
                  />
                </div>
                <label className="admin-category-switch">
                  <input
                    name="isActive"
                    type="checkbox"
                    defaultChecked={editor.category?.isActive ?? true}
                  />
                  <span aria-hidden="true" />
                  <div>
                    <strong>Active</strong>
                    <small>Visible for product assignment</small>
                  </div>
                </label>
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
                    <span>
                      {editor.category.productCount
                        ? "Products are assigned; deactivate instead."
                        : "Delete permanently?"}
                    </span>
                    {!editor.category.productCount && (
                      <button
                        type="button"
                        onClick={deleteCategory}
                        disabled={pendingAction === "delete"}
                      >
                        {pendingAction === "delete" ? "Deleting" : "Confirm"}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(false)}
                    >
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
                        ? "Create category"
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
