import type { Category, SubCategory } from "@/types/categories";

export const CATEGORY_OPTIONS = [
  "Mailing Boxes",
  "Paper Bags",
  "Custom Tape",
  "Tissue Paper",
  "Poly Mailers",
];

export const initialCategories: Category[] = [
  { id: "CAT-001", name: "Mailing Boxes", status: "Active", createdDate: "2026-08-10" },
  { id: "CAT-002", name: "Paper Bags", status: "Active", createdDate: "2026-08-12" },
  { id: "CAT-003", name: "Custom Tape", status: "Active", createdDate: "2026-08-15" },
  { id: "CAT-004", name: "Tissue Paper", status: "Inactive", createdDate: "2026-08-18" },
  { id: "CAT-005", name: "Poly Mailers", status: "Active", createdDate: "2026-08-20" },
];

export const initialSubCategories: SubCategory[] = [
  { id: "SUB-001", name: "Standard Cardboard Box", category: "Mailing Boxes", status: "Active", createdDate: "2026-08-10" },
  { id: "SUB-002", name: "Kraft Paper Bag", category: "Paper Bags", status: "Active", createdDate: "2026-08-12" },
  { id: "SUB-003", name: "Reinforced Water Tape", category: "Custom Tape", status: "Active", createdDate: "2026-08-15" },
  { id: "SUB-004", name: "Acid-Free Tissue Paper", category: "Tissue Paper", status: "Inactive", createdDate: "2026-08-18" },
  { id: "SUB-005", name: "Custom Kraft Tape", category: "Custom Tape", status: "Active", createdDate: "2026-08-20" },
];
