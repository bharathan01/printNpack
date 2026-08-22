export type EnquiryStatus =
  | "New"
  | "Open / In Progress"
  | "Connected"
  | "Converted"
  | "Closed";

export interface EnquiryNote {
  id: string;
  text: string;
  createdDate: string;
}

export interface Enquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  status: EnquiryStatus;
  createdDate: string;
  notes: EnquiryNote[];
}
