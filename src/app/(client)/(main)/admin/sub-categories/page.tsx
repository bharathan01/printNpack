"use client";

import { useState, useMemo } from "react";
import { Plus, Search, Pencil, Trash2 } from "lucide-react";
import ConfirmationModal from "@/components/common/ConfirmationModal";
import type { SubCategory, CategoryStatus } from "@/types/categories";
import { CATEGORY_OPTIONS, initialSubCategories } from "@/constants/data/categories";

export default function SubCategoriesPage() {
  const [subCategories, setSubCategories] = useState<SubCategory[]>(initialSubCategories);
  const [search, setSearch] = useState("");

  // Modal States
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [editingSubCategory, setEditingSubCategory] = useState<SubCategory | null>(null);
  const [subCategoryToDelete, setSubCategoryToDelete] = useState<SubCategory | null>(null);

  // Form Field States
  const [formName, setFormName] = useState("");
  const [formCategory, setFormCategory] = useState(CATEGORY_OPTIONS[0]);
  const [formStatus, setFormStatus] = useState<"Active" | "Inactive">("Active");

  // Filtering
  const filteredSubCategories = useMemo(() => {
    return subCategories.filter((sub) =>
      sub.name.toLowerCase().includes(search.toLowerCase()) ||
      sub.category.toLowerCase().includes(search.toLowerCase()) ||
      sub.id.toLowerCase().includes(search.toLowerCase())
    );
  }, [subCategories, search]);

  const toggleSubCategoryStatus = (id: string) => {
    setSubCategories((prev) =>
      prev.map((sub) =>
        sub.id === id
          ? { ...sub, status: sub.status === "Active" ? "Inactive" : "Active" }
          : sub
      )
    );
  };

  const handleOpenAddModal = () => {
    setEditingSubCategory(null);
    setFormName("");
    setFormCategory(CATEGORY_OPTIONS[0]);
    setFormStatus("Active");
    setIsFormModalOpen(true);
  };

  const handleOpenEditModal = (sub: SubCategory) => {
    setEditingSubCategory(sub);
    setFormName(sub.name);
    setFormCategory(sub.category);
    setFormStatus(sub.status);
    setIsFormModalOpen(true);
  };

  const handleSaveSubCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) return;

    if (editingSubCategory) {
      // Edit
      setSubCategories((prev) =>
        prev.map((sub) =>
          sub.id === editingSubCategory.id
            ? { ...sub, name: formName, category: formCategory, status: formStatus }
            : sub
        )
      );
    } else {
      // Add
      const nextIdNum =
        subCategories.length > 0
          ? Math.max(...subCategories.map((s) => parseInt(s.id.split("-")[1]))) + 1
          : 1;
      const newId = `SUB-${String(nextIdNum).padStart(3, "0")}`;
      const newSub: SubCategory = {
        id: newId,
        name: formName,
        category: formCategory,
        status: formStatus,
        createdDate: new Date().toISOString().split("T")[0],
      };
      setSubCategories((prev) => [...prev, newSub]);
    }
    setIsFormModalOpen(false);
  };

  const handleOpenDeleteModal = (sub: SubCategory) => {
    setSubCategoryToDelete(sub);
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = () => {
    if (subCategoryToDelete) {
      setSubCategories((prev) => prev.filter((s) => s.id !== subCategoryToDelete.id));
      setIsDeleteModalOpen(false);
      setSubCategoryToDelete(null);
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6">
      {/* Table Header Section */}
      <section className="rounded-2xl border border-brand-border/30 bg-brand-white shadow-sm">
        <div className="flex flex-col gap-4 p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-brand-green">Sub Categories</h2>
            <p className="mt-1 text-sm text-brand-muted-green">
              Manage product sub-categories, category bindings, and attributes.
            </p>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <label className="relative">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-brand-muted-green"
              />
              <input
                aria-label="Search sub-categories"
                className="w-full rounded-lg border border-brand-border/50 bg-brand-white py-2 pl-9 pr-3 text-sm text-brand-green outline-none placeholder:text-brand-muted-green focus:border-brand-green sm:w-60"
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search sub-categories"
                value={search}
              />
            </label>
            <button
              onClick={handleOpenAddModal}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-green px-4 py-2 text-sm font-semibold text-brand-white transition-all hover:bg-brand-green-dark active:scale-98"
              type="button"
            >
              <Plus className="h-4 w-4" />
              <span>Add Sub Category</span>
            </button>
          </div>
        </div>

        {/* Sub Categories Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-240 border-collapse text-left text-sm">
            <thead className="border-y border-brand-border/30 bg-brand-beige/50 text-xs uppercase tracking-wide text-brand-muted-green">
              <tr>
                <th className="px-5 py-3 font-semibold sm:px-6">Sub Category ID</th>
                <th className="px-5 py-3 font-semibold">Sub Category Name</th>
                <th className="px-5 py-3 font-semibold">Category</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 font-semibold">Created Date</th>
                <th className="px-5 py-3 font-semibold sm:px-6">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border/20">
              {filteredSubCategories.map((subCategory) => (
                <tr className="text-brand-green hover:bg-brand-beige/10" key={subCategory.id}>
                  <td className="whitespace-nowrap px-5 py-4 font-semibold sm:px-6">
                    {subCategory.id}
                  </td>
                  <td className="px-5 py-4 font-medium">{subCategory.name}</td>
                  <td className="px-5 py-4 whitespace-nowrap text-brand-muted-green">
                    {subCategory.category}
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center">
                      <button
                        aria-label={`Toggle status for ${subCategory.name}`}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          subCategory.status === "Active" ? "bg-brand-green" : "bg-brand-border"
                        }`}
                        onClick={() => toggleSubCategoryStatus(subCategory.id)}
                        type="button"
                      >
                        <span
                          className={`inline-flex size-5 transform rounded-full bg-brand-white shadow-sm transition-transform ${
                            subCategory.status === "Active" ? "translate-x-5" : "translate-x-1"
                          }`}
                        />
                      </button>
                      <span
                        className={`ml-2.5 inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                          subCategory.status === "Active"
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-brand-beige-dark text-brand-muted-green"
                        }`}
                      >
                        {subCategory.status}
                      </span>
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 text-brand-muted-green">
                    {subCategory.createdDate}
                  </td>
                  <td className="px-5 py-4 sm:px-6">
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => handleOpenEditModal(subCategory)}
                        className="p-1.5 text-brand-muted-green hover:text-brand-green hover:bg-brand-beige/40 rounded transition-colors"
                        title="Edit"
                        type="button"
                      >
                        <Pencil className="size-4.5" />
                      </button>
                      <button
                        onClick={() => handleOpenDeleteModal(subCategory)}
                        className="p-1.5 text-red-600 hover:text-red-700 hover:bg-red-50/50 rounded transition-colors"
                        title="Delete"
                        type="button"
                      >
                        <Trash2 className="size-4.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredSubCategories.length === 0 && (
          <p className="p-6 text-center text-sm text-brand-muted-green">
            No sub categories match your search.
          </p>
        )}
      </section>

      {/* Add/Edit Form Modal */}
      {isFormModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div
            onClick={() => setIsFormModalOpen(false)}
            className="fixed inset-0 bg-brand-green-dark/60 backdrop-blur-sm transition-opacity duration-300"
            aria-hidden="true"
          />

          <div
            className="relative z-10 w-full max-w-md transform overflow-hidden rounded-xl border border-brand-border/40 bg-brand-white p-6 shadow-2xl transition-all duration-300 animate-in fade-in zoom-in-95"
            role="dialog"
            aria-modal="true"
          >
            <h3 className="text-lg font-bold text-brand-green-dark">
              {editingSubCategory ? "Edit Sub Category" : "Add New Sub Category"}
            </h3>

            <form onSubmit={handleSaveSubCategory} className="mt-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-brand-green-dark mb-1">
                  Sub Category Name
                </label>
                <input
                  required
                  type="text"
                  className="w-full rounded-lg border border-brand-border/50 bg-brand-white px-3 py-2 text-sm text-brand-green outline-none focus:border-brand-green"
                  placeholder="e.g. Standard Cardboard Box"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-brand-green-dark mb-1">
                  Parent Category
                </label>
                <select
                  className="w-full rounded-lg border border-brand-border/50 bg-brand-white px-3 py-2 text-sm text-brand-green outline-none focus:border-brand-green"
                  value={formCategory}
                  onChange={(e) => setFormCategory(e.target.value)}
                >
                  {CATEGORY_OPTIONS.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-brand-green-dark mb-1">
                  Status
                </label>
                <select
                  className="w-full rounded-lg border border-brand-border/50 bg-brand-white px-3 py-2 text-sm text-brand-green outline-none focus:border-brand-green"
                  value={formStatus}
                  onChange={(e) => setFormStatus(e.target.value as "Active" | "Inactive")}
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

              <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setIsFormModalOpen(false)}
                  className="w-full rounded-2xl border border-brand-border/40 bg-brand-beige/20 px-5 py-3 text-[13px] font-semibold text-brand-green-dark transition-all hover:bg-brand-beige/50 active:scale-98 sm:w-auto"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-full rounded-2xl bg-brand-green px-5 py-3 text-[13px] font-semibold text-brand-white shadow-md transition-all hover:bg-brand-green-dark active:scale-98 sm:w-auto"
                >
                  {editingSubCategory ? "Save Changes" : "Create Sub Category"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setSubCategoryToDelete(null);
        }}
        onConfirm={handleConfirmDelete}
        title="Delete Sub Category"
        message={`Are you sure you want to delete sub category "${subCategoryToDelete?.name}"? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        type="danger"
      />
    </div>
  );
}
