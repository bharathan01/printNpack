import type { Enquiry } from "@/types/enquiry";

export const initialEnquiries: Enquiry[] = [
  {
    id: "ENQ-001",
    name: "John Doe",
    email: "john@example.com",
    phone: "+1 (555) 019-2834",
    message: "Hi, I would like to enquire about bulk pricing options for the customized mailing boxes (size 10x10x4). We are looking to order 1,000 units per month.",
    status: "New",
    createdDate: "2026-08-22",
    notes: []
  },
  {
    id: "ENQ-002",
    name: "Jane Smith",
    email: "jane@company.com",
    phone: "+1 (555) 024-9481",
    message: "Do you offer eco-friendly biodegradable tape custom-printed with our logo? What is the minimum order quantity?",
    status: "Open / In Progress",
    createdDate: "2026-08-21",
    notes: [
      { id: "note-1", text: "Assigned to sales support team member to estimate MOQ pricing sheet.", createdDate: "2026-08-21" }
    ]
  },
  {
    id: "ENQ-003",
    name: "Michael Brown",
    email: "michael.b@gmail.com",
    phone: "+1 (555) 014-9922",
    message: "Received my order of custom kraft bags yesterday, but the printing looks a bit misaligned. Can someone contact me to resolve this?",
    status: "Connected",
    createdDate: "2026-08-20",
    notes: [
      { id: "note-1", text: "Called customer. They sent over pictures of misalignment. Quality control is reviewing them now.", createdDate: "2026-08-20" }
    ]
  },
  {
    id: "ENQ-004",
    name: "Sarah Jenkins",
    email: "sjenk@luxurygifts.co",
    phone: "+1 (555) 039-4455",
    message: "Enquiring about the paper thickness options for luxury gift wrapping bags. Is 200gsm paper available?",
    status: "Converted",
    createdDate: "2026-08-15",
    notes: [
      { id: "note-1", text: "Phone order finalized. Order #SO-9921 entered for 500 units of custom 200gsm gold-foil bags.", createdDate: "2026-08-16" }
    ]
  },
  {
    id: "ENQ-005",
    name: "David Lee",
    email: "d.lee@techstart.io",
    phone: "+1 (555) 091-8811",
    message: "We need custom boxes for shipping electronics. They need padding/inserts. Do you design inserts or do we have to supply the files?",
    status: "Closed",
    createdDate: "2026-08-12",
    notes: [
      { id: "note-1", text: "Emailed specs list. Followed up twice with no reply from client. Closing query.", createdDate: "2026-08-15" }
    ]
  }
];
