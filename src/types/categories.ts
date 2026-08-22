export type CategoryStatus = "Active" | "Inactive";

export type Category = {
  id: string;
  name: string;
  status: CategoryStatus;
  createdDate: string;
};

export type SubCategory = {
  id: string;
  name: string;
  category: string;
  status: CategoryStatus;
  createdDate: string;
};
