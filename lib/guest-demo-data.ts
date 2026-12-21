export type GuestModule =
  | "Dashboard"
  | "Projects (Site)"
  | "RFQs & CC"
  | "Purchase Order"
  | "Pending POs"
  | "Delivery Challan"
  | "GRN"
  | "Inventory"
  | "Vendors"
  | "Measuring"
  | "Agencies"
  | "Vouchers"
  | "User Management"
  | "Daily Reports"
  | "Logs"
  | "My Profile"
  | "Settings";

export type GuestRole = "Manager" | "Site Engineer" | "Purchase Officer" | "Accounting";

export interface GuestRolePersona {
  role: GuestRole;
  name: string;
  initials: string;
  defaultModule: GuestModule;
  badgeCls: string;
}

export const GUEST_PERSONAS: GuestRolePersona[] = [
  { role: "Manager", name: "Aarav Singhania", initials: "AS", defaultModule: "Dashboard", badgeCls: "bg-[#0F172A] text-white" },
  { role: "Site Engineer", name: "Rohan Verma", initials: "RV", defaultModule: "Dashboard", badgeCls: "bg-[#F97316] text-white" },
  { role: "Purchase Officer", name: "Kavya Nair", initials: "KN", defaultModule: "Dashboard", badgeCls: "bg-[#2563EB] text-white" },
  { role: "Accounting", name: "Siddharth Rao", initials: "SR", defaultModule: "Dashboard", badgeCls: "bg-emerald-700 text-white" },
];

export const GUEST_PROJECTS = [
  {
    id: "PRJ-DEMO-01",
    name: "Crestline Sky Residences",
    location: "Sector 14, Gandhinagar",
    budget: "₹4.80 Cr",
    spent: "₹3.12 Cr",
    utilization: 65,
    status: "Active",
    manager: "Aarav Singhania",
    createdAt: "12 Aug 2026",
    boqItems: [
      { code: "BOQ-101", item: "OPC 53 Grade Cement", target: "12,000 Bags", ordered: "9,400 Bags", received: "8,900 Bags", pct: 78 },
      { code: "BOQ-102", item: "Fe-550D TMT Rebar (12mm–20mm)", target: "180 MT", ordered: "136 MT", received: "124 MT", pct: 76 },
      { code: "BOQ-103", item: "M30 Ready-Mix Concrete", target: "2,400 m³", ordered: "1,480 m³", received: "1,420 m³", pct: 62 },
    ],
  },
  {
    id: "PRJ-DEMO-02",
    name: "Orion Logistics Hub",
    location: "Sanand GIDC Phase II",
    budget: "₹3.40 Cr",
    spent: "₹1.98 Cr",
    utilization: 58,
    status: "Active",
    manager: "Aarav Singhania",
    createdAt: "04 Sep 2026",
    boqItems: [
      { code: "BOQ-201", item: "PEB Structural Steel Columns", target: "240 MT", ordered: "165 MT", received: "140 MT", pct: 69 },
      { code: "BOQ-202", item: "20mm Crushed Basalt Grit", target: "3,600 Tons", ordered: "2,100 Tons", received: "2,050 Tons", pct: 58 },
    ],
  },
  {
    id: "PRJ-DEMO-03",
    name: "Horizon Commercial Plaza",
    location: "SG Highway Corridor",
    budget: "₹6.20 Cr",
    spent: "₹4.45 Cr",
    utilization: 72,
    status: "Active",
    manager: "Aarav Singhania",
    createdAt: "19 Jul 2026",
    boqItems: [
      { code: "BOQ-301", item: "AAC Masonry Blocks (200mm)", target: "42,000 Nos", ordered: "31,000 Nos", received: "29,800 Nos", pct: 74 },
      { code: "BOQ-302", item: "Armoured Power Cable 3.5C", target: "8,500 m", ordered: "5,200 m", received: "5,200 m", pct: 61 },
    ],
  },
  {
    id: "PRJ-DEMO-04",
    name: "Saffron Ring Road Lot-4",
    location: "Outer Ring Bypass",
    budget: "₹2.90 Cr",
    spent: "₹1.35 Cr",
    utilization: 47,
    status: "Mobilizing",
    manager: "Rohan Verma",
    createdAt: "28 Oct 2026",
    boqItems: [
      { code: "BOQ-401", item: "VG-30 Paving Bitumen", target: "140 Drums", ordered: "75 Drums", received: "60 Drums", pct: 54 },
    ],
  },
];

export const GUEST_FOLLOWUPS = [
  {
    po: "PO-DEMO-4829",
    project: "Crestline Sky Residences",
    vendor: "Crest Steel Agencies",
    reqDate: "22 Dec 26",
    urgency: "Urgent",
    item: "12mm Fe-550D TMT Steel (14 MT)",
    talk: "Vehicle dispatched · Gate ETA 9:30 AM",
    amount: "₹8,33,000",
    gst: "₹1,49,940",
    net: "₹9,82,940",
    terms: "30 Days Credit · Free Freight",
  },
  {
    po: "PO-DEMO-4824",
    project: "Orion Logistics Hub",
    vendor: "Narmada Cement Works",
    reqDate: "24 Dec 26",
    urgency: "2d left",
    item: "OPC 53 Bulk Cement (800 Bags)",
    talk: "Truck GJ-18-ZZ-1190 en route",
    amount: "₹2,72,000",
    gst: "₹76,160",
    net: "₹3,48,160",
    terms: "15 Days Credit",
  },
  {
    po: "PO-DEMO-4819",
    project: "Horizon Commercial Plaza",
    vendor: "Aether Electricals LLP",
    reqDate: "26 Dec 26",
    urgency: "On Track",
    item: "Conduit PVC Pipe 25mm (2,400 m)",
    talk: "E-Way Bill #DEMO-8841 issued",
    amount: "₹1,96,000",
    gst: "₹35,280",
    net: "₹2,31,280",
    terms: "30 Days Credit",
  },
  {
    po: "PO-DEMO-4812",
    project: "Crestline Sky Residences",
    vendor: "PrimeConcrete RMC",
    reqDate: "27 Dec 26",
    urgency: "On Track",
    item: "M30 Ready-Mix Concrete (45 m³)",
    talk: "Transit mixer batching confirmed",
    amount: "₹2,47,500",
    gst: "₹44,550",
    net: "₹2,92,050",
    terms: "7 Days Credit",
  },
  {
    po: "PO-DEMO-4806",
    project: "Saffron Ring Road Lot-4",
    vendor: "Vindhya Stone Crushers",
    reqDate: "28 Dec 26",
    urgency: "On Track",
    item: "20mm Crushed Grit (120 Tons)",
    talk: "Gate 2 weighbridge slot booked",
    amount: "₹1,08,000",
    gst: "₹5,400",
    net: "₹1,13,400",
    terms: "Cash on GRN",
  },
];

export const GUEST_CC_ROWS = [
  { reqId: "REQ-1052", item: "OPC 53 Grade Cement", subText: "Binding · UltraTech / Narmada spec", qty: "800 Bags", project: "Crestline Sky Residences", quotesCount: 3, bestVendor: "Narmada Cement Works (L1)", bestRate: "₹340/bag", filterKey: "approved", statusLabel: "Approved CC", barColor: "#10B981", actionLabel: "View CC" },
  { reqId: "REQ-1051", item: "16mm Fe-550D TMT Rebar", subText: "Reinforcement · IS 1786 certified", qty: "22 MT", project: "Orion Logistics Hub", quotesCount: 3, bestVendor: "Crest Steel Agencies (L1)", bestRate: "₹58,900/MT", filterKey: "review_pending", statusLabel: "Review Pending CC", barColor: "#F59E0B", actionLabel: "Review CC" },
  { reqId: "REQ-1049", item: "Dr. Fixit Waterproof LW+", subText: "Chemicals · Basement raft coat", qty: "250 L", project: "Horizon Commercial Plaza", quotesCount: 2, bestVendor: "Saffron Chem Distributors", bestRate: "₹182/L", filterKey: "query_cc", statusLabel: "Query CC", barColor: "#6366F1", actionLabel: "Resolve Query" },
  { reqId: "REQ-1047", item: "AAC Masonry Blocks 200mm", subText: "Civil · 5th Floor partition wall", qty: "4,500 Nos", project: "Crestline Sky Residences", quotesCount: 0, bestVendor: "Awaiting Quotes", bestRate: "—", filterKey: "pending_create", statusLabel: "Ready for CC", barColor: "#14B8A6", actionLabel: "Create CC" },
];

export const GUEST_PO_ROWS = [
  { reqId: "REQ-1048", poNumber: "PO-DEMO-4829", item: "12mm Fe-550D TMT Bars", subText: "Tower B Slab 4 · ₹9,82,940 incl. GST", qty: "14 MT", vendor: "Crest Steel Agencies", project: "Crestline Sky Residences", expiry: "31 Dec 26", filterKey: "signed_po", statusLabel: "Signed PO", barColor: "#10B981", actionLabel: "View PDF" },
  { reqId: "REQ-1045", poNumber: "PO-DEMO-4824", item: "OPC 53 Grade Cement", subText: "Silo Batch #2 · ₹3,48,160 incl. GST", qty: "800 Bags", vendor: "Narmada Cement Works", project: "Orion Logistics Hub", expiry: "02 Jan 27", filterKey: "signed_po", statusLabel: "Signed PO", barColor: "#10B981", actionLabel: "View PDF" },
  { reqId: "REQ-1043", poNumber: "PO-DEMO-4819", item: "Conduit PVC Pipe 25mm", subText: "MEP Rising Main · ₹2,31,280 incl. GST", qty: "2,400 m", vendor: "Aether Electricals LLP", project: "Horizon Commercial Plaza", expiry: "29 Dec 26", filterKey: "sign_pending", statusLabel: "Sign Pending", barColor: "#F59E0B", actionLabel: "Review & Sign" },
  { reqId: "REQ-1041", poNumber: "PO-DEMO-4815", item: "VG-30 Paving Bitumen", subText: "Ring Road Lot-4 · Returned for freight check", qty: "40 Drums", vendor: "Vindhya Asphalt Co.", project: "Saffron Ring Road Lot-4", expiry: "05 Jan 27", filterKey: "query_po", statusLabel: "Query PO", barColor: "#6366F1", actionLabel: "Edit Draft" },
  { reqId: "REQ-1052", poNumber: "Pending", item: "OPC 53 Grade Cement", subText: "Approved CC · Ready for PO generation", qty: "800 Bags", vendor: "Narmada Cement Works", project: "Crestline Sky Residences", expiry: "—", filterKey: "pending_create", statusLabel: "Ready for PO", barColor: "#14B8A6", actionLabel: "Create PO" },
];

export const GUEST_DC_ROWS = [
  { reqId: "REQ-1045", dcNumber: "DC-DEMO-9845", item: "OPC 53 Cement", mode: "Private Truck · GJ-18-ZZ-1190", qty: "800 Bags", project: "Orion Logistics Hub", vendor: "Narmada Cement Works", statusLabel: "Out for Delivery", barColor: "#3B82F6" },
  { reqId: "REQ-1048", dcNumber: "DC-DEMO-9841", item: "12mm Fe-550D TMT Steel", mode: "Vendor Direct · GJ-05-AB-7741", qty: "14 MT", project: "Crestline Sky Residences", vendor: "Crest Steel Agencies", statusLabel: "Delivered", barColor: "#10B981" },
  { reqId: "REQ-1042", dcNumber: "DC-DEMO-9838", item: "M30 Ready-Mix Concrete", mode: "Public Transit Mixer · GJ-01-XY-5520", qty: "18 m³", project: "Crestline Sky Residences", vendor: "PrimeConcrete RMC", statusLabel: "In Transit", barColor: "#F59E0B" },
];

export const GUEST_GRN_ROWS = [
  { grnNumber: "GRN-2026-0718", grnDate: "20 Dec 26", poNumber: "PO-DEMO-4829", material: "12mm Fe-550D TMT Steel (14 MT)", total: "₹9,82,940", site: "Crestline Sky Residences", invoiceNo: "INV-CSA-9910", status: "Matched · Synced" },
  { grnNumber: "GRN-2026-0715", grnDate: "18 Dec 26", poNumber: "PO-DEMO-4806", material: "20mm Crushed Grit (116 / 120 Tons)", total: "₹1,09,620", site: "Saffron Ring Road Lot-4", invoiceNo: "INV-VSC-4402", status: "Shortage Logged (-4T)" },
  { grnNumber: "GRN-2026-0711", grnDate: "15 Dec 26", poNumber: "PO-DEMO-4798", material: "Armoured Power Cable 3.5C (5,200 m)", total: "₹14,20,000", site: "Horizon Commercial Plaza", invoiceNo: "INV-AE-8812", status: "Matched · Synced" },
];

export const GUEST_INVENTORY_ROWS = [
  { item: "OPC 53 Grade Cement", desc: "High-strength ordinary portland cement", stock: "2,480", unit: "Bags", hsn: "25232910", category: "Binding Material", subCat: "OPC Cement", vendor: "Narmada Cement Works", status: "Healthy" },
  { item: "Fe-550D 16mm TMT Bar", desc: "Earthquake-resistant thermo-mechanically treated steel", stock: "44.5", unit: "MT", hsn: "72142090", category: "Steel & Rebar", subCat: "TMT Bars", vendor: "Crest Steel Agencies", status: "Healthy" },
  { item: "Dr. Fixit Waterproof LW+", desc: "Integral liquid waterproofing compound", stock: "45", unit: "Liters", hsn: "38244090", category: "Construction Chemicals", subCat: "Admixtures", vendor: "Saffron Chem Distributors", status: "Low Stock" },
  { item: "AAC Masonry Blocks 200mm", desc: "Autoclaved aerated lightweight blocks", stock: "6,200", unit: "Nos", hsn: "68101190", category: "Masonry", subCat: "AAC Blocks", vendor: "Crest Blocktech", status: "Reorder Soon" },
];

export const GUEST_VENDOR_ROWS = [
  { company: "Crest Steel Agencies", contact: "Vikram Patel", email: "sales@creststeel.demo", phone: "+91 98250 11204", gst: "24AAACC9102R1Z5", pan: "AAACC9102R", address: "GIDC Estate Phase-III, Ahmedabad", stats: "24 POs · ₹64.5L" },
  { company: "Narmada Cement Works", contact: "Meera Shah", email: "dispatch@narmada.demo", phone: "+91 98790 33118", gst: "24AABCN4418K1P2", pan: "AABCN4418K", address: "Bharuch Industrial Belt, GJ", stats: "18 POs · ₹42.1L" },
  { company: "Aether Electricals LLP", contact: "Karthik Nair", email: "orders@aetherelec.demo", phone: "+91 99090 44810", gst: "24AAECA8810L1M9", pan: "AAECA8810L", address: "SG Highway Business Park, Ahmedabad", stats: "11 POs · ₹18.8L" },
  { company: "PrimeConcrete RMC", contact: "Dinesh Joshi", email: "batching@primecon.demo", phone: "+91 97240 88219", gst: "24AABCP2290D1F7", pan: "AABCP2290D", address: "Sanand Ring Plant #2, GJ", stats: "15 POs · ₹51.4L" },
];

export const GUEST_MEASURING_ROWS = [
  { code: "BOQ-101", item: "OPC 53 Grade Cement", project: "Crestline Sky Residences", delivered: "8,900 Bags", installed: "7,420 Bags", unit: "Bags", lastDate: "20 Dec 26", by: "Rohan Verma" },
  { code: "BOQ-102", item: "Fe-550D TMT Rebar", project: "Crestline Sky Residences", delivered: "124 MT", installed: "109.5 MT", unit: "MT", lastDate: "19 Dec 26", by: "Rohan Verma" },
  { code: "BOQ-301", item: "AAC Masonry Blocks (200mm)", project: "Horizon Commercial Plaza", delivered: "29,800 Nos", installed: "26,400 Nos", unit: "Nos", lastDate: "18 Dec 26", by: "Site Supervisor #2" },
];

export const GUEST_AGENCY_ROWS = [
  { name: "Alpha Formwork & Shuttering", contact: "Ramesh Yadav · +91 98251 99012", contracts: 3, budget: "₹45,00,000", billed: "₹28,40,000", paid: "₹24,00,000", owed: "₹4,40,000", status: "Active" },
  { name: "Zenith Masonry Contractors", contact: "Suresh Prajapati · +91 98980 77104", contracts: 2, budget: "₹32,00,000", billed: "₹19,20,000", paid: "₹17,50,000", owed: "₹1,70,000", status: "Active" },
  { name: "SparkLine MEP Systems", contact: "Imran Shaikh · +91 97120 44318", contracts: 2, budget: "₹28,50,000", billed: "₹11,60,000", paid: "₹9,00,000", owed: "₹2,60,000", status: "Active" },
];

export const GUEST_VOUCHER_ROWS = [
  { voucherNo: "VOUCH-0154", date: "20 Dec 26", agency: "Alpha Formwork & Shuttering", project: "Crestline Sky Residences · RCC Slab 4", type: "Debit", amount: "₹4,85,000", desc: "RA Bill #4 certified against MB-204", recordedBy: "Siddharth Rao" },
  { voucherNo: "VOUCH-0153", date: "19 Dec 26", agency: "Alpha Formwork & Shuttering", project: "Crestline Sky Residences · RCC Slab 4", type: "Credit", amount: "₹4,00,000", desc: "NEFT Ref #DEMO-992014 cleared", recordedBy: "Aarav Singhania" },
  { voucherNo: "VOUCH-0152", date: "17 Dec 26", agency: "Zenith Masonry Contractors", project: "Horizon Commercial Plaza · AAC Blockwork", type: "Credit", amount: "₹2,50,000", desc: "Part payment against Wing A blockwork", recordedBy: "Siddharth Rao" },
  { voucherNo: "VOUCH-0151", date: "15 Dec 26", agency: "SparkLine MEP Systems", project: "Horizon Commercial Plaza · HT Conduits", type: "Debit", amount: "₹3,10,000", desc: "Certified MEP first-fix billing", recordedBy: "Siddharth Rao" },
];

export const GUEST_USER_ROWS = [
  { fullName: "Aarav Singhania", username: "aarav.mgr", role: "Manager", status: "Active", phone: "+91 98250 10001", sites: "All 4 Projects", created: "01 Jul 26" },
  { fullName: "Rohan Verma", username: "rohan.site", role: "Site Engineer", status: "Active", phone: "+91 98250 10002", sites: "Crestline, Orion Hub", created: "05 Jul 26" },
  { fullName: "Kavya Nair", username: "kavya.po", role: "Purchase Officer", status: "Active", phone: "+91 98250 10003", sites: "All 4 Projects", created: "08 Jul 26" },
  { fullName: "Siddharth Rao", username: "siddharth.fin", role: "Accounting", status: "Active", phone: "+91 98250 10004", sites: "All 4 Projects", created: "12 Jul 26" },
];

export const GUEST_REPORT_ROWS = [
  { date: "20 Dec 26", user: "Rohan Verma", role: "Site Engineer", pos: 0, reqs: 3, grns: 2, summary: "Verified 800 OPC Cement bags & logged Tower B Slab 4 MB quantities.", status: "Sent to Manager" },
  { date: "20 Dec 26", user: "Kavya Nair", role: "Purchase Officer", pos: 4, reqs: 5, grns: 0, summary: "Closed 3-vendor CC for 16mm TMT & dispatched PO-DEMO-4829 PDF.", status: "Sent to Manager" },
  { date: "19 Dec 26", user: "Siddharth Rao", role: "Accounting", pos: 0, reqs: 0, grns: 3, summary: "Matched 3 GRN invoices & issued VOUCH-0153/0154 ledger entries.", status: "Reviewed" },
];

export const GUEST_LOG_ROWS = [
  { time: "20 Dec 26 · 10:42 AM", user: "Rohan Verma", role: "site_engineer", reqNo: "GRN-0718", content: "Confirmed gate receipt of 800/800 Bags OPC 53 Cement (+DC-DEMO-9845).", status: "delivered" },
  { time: "20 Dec 26 · 09:58 AM", user: "Aarav Singhania", role: "manager", reqNo: "PO-4829", content: "Digitally signed Purchase Order PO-DEMO-4829 for Crest Steel Agencies (₹9,82,940).", status: "approved" },
  { time: "20 Dec 26 · 09:15 AM", user: "Kavya Nair", role: "purchase_officer", reqNo: "REQ-1051", content: "Submitted 3-vendor Cost Comparison CC-405 recommending Crest Steel (L1).", status: "cc_pending" },
  { time: "19 Dec 26 · 06:20 PM", user: "Aarav Singhania", role: "manager", reqNo: "SYSTEM", content: "Logged into GroundUp ERP workspace via RS256 session.", status: "login" },
];


export const GUEST_PERSONA_DETAILS: Record<
  GuestRole,
  { username: string; phone: string; address: string; memberSince: string; email: string; sites: string }
> = {
  Manager: {
    username: "aarav.mgr",
    phone: "+91 98250 10001",
    address: "402 Corporate House, Prahlad Nagar, Ahmedabad 380015",
    memberSince: "01/07/2026",
    email: "aarav@apexgroup.demo",
    sites: "All 4 Projects",
  },
  "Site Engineer": {
    username: "rohan.site",
    phone: "+91 98250 10002",
    address: "Site Office Gate-2, Sector 14, Gandhinagar 382016",
    memberSince: "05/07/2026",
    email: "rohan@apexgroup.demo",
    sites: "Crestline, Orion Hub",
  },
  "Purchase Officer": {
    username: "kavya.po",
    phone: "+91 98250 10003",
    address: "308 Procurement Wing, SG Highway, Ahmedabad 380054",
    memberSince: "08/07/2026",
    email: "kavya@apexgroup.demo",
    sites: "All 4 Projects",
  },
  Accounting: {
    username: "siddharth.fin",
    phone: "+91 98250 10004",
    address: "401 Finance Floor, Prahlad Nagar, Ahmedabad 380015",
    memberSince: "12/07/2026",
    email: "siddharth@apexgroup.demo",
    sites: "All 4 Projects",
  },
};

export interface GuestChatContact {
  id: string;
  fullName: string;
  username: string;
  role: string;
  initials: string;
  isOnline: boolean;
  lastMessage: string;
  lastMessageAt: string;
  unreadCount: number;
  phone: string;
  sites: string;
}

export interface GuestChatMessage {
  id: string;
  senderId: string;
  content: string;
  time: string;
  dateGroup: "Today" | "Yesterday";
  isRead: boolean;
  locationLabel?: string;
  attachmentLabel?: string;
}

export const GUEST_CHAT_CONTACTS: GuestChatContact[] = [
  {
    id: "u-rohan",
    fullName: "Rohan Verma",
    username: "rohan.site",
    role: "Site Engineer",
    initials: "RV",
    isOnline: true,
    lastMessage: "Gate 2 truck GJ-18-ZZ-1190 arrived with 800 bags OPC 53 cement.",
    lastMessageAt: "10:42 AM",
    unreadCount: 2,
    phone: "+91 98250 10002",
    sites: "Crestline Sky Residences · Orion Hub",
  },
  {
    id: "u-kavya",
    fullName: "Kavya Nair",
    username: "kavya.po",
    role: "Purchase Officer",
    initials: "KN",
    isOnline: true,
    lastMessage: "PO-DEMO-4829 signed and sent to Crest Steel Agencies.",
    lastMessageAt: "9:58 AM",
    unreadCount: 1,
    phone: "+91 98250 10003",
    sites: "All 4 Projects",
  },
  {
    id: "u-siddharth",
    fullName: "Siddharth Rao",
    username: "siddharth.fin",
    role: "Accounting",
    initials: "SR",
    isOnline: false,
    lastMessage: "Matched 3 GRN invoices & queued VOUCH-0154 for release.",
    lastMessageAt: "Yesterday",
    unreadCount: 0,
    phone: "+91 98250 10004",
    sites: "All 4 Projects",
  },
  {
    id: "u-vikram",
    fullName: "Vikram Patel",
    username: "vikram.site2",
    role: "Site Engineer",
    initials: "VP",
    isOnline: true,
    lastMessage: "Need Dr. Fixit LW+ 200L replenishment at Horizon Plaza.",
    lastMessageAt: "Yesterday",
    unreadCount: 0,
    phone: "+91 98250 10019",
    sites: "Horizon Commercial Plaza",
  },
];

export const GUEST_CHAT_THREADS: Record<string, GuestChatMessage[]> = {
  "u-rohan": [
    {
      id: "m-1",
      senderId: "u-rohan",
      content: "Good morning sir, Crestline Slab 4 rebar cage inspection is complete.",
      time: "9:18 AM",
      dateGroup: "Today",
      isRead: true,
    },
    {
      id: "m-2",
      senderId: "me",
      content: "Great! Please log the weighbridge slip as soon as the TMT truck reaches Gate 2.",
      time: "9:24 AM",
      dateGroup: "Today",
      isRead: true,
    },
    {
      id: "m-3",
      senderId: "u-rohan",
      content: "Gate 2 truck GJ-18-ZZ-1190 arrived with 800 bags OPC 53 cement. Uploading GRN photo now.",
      time: "10:42 AM",
      dateGroup: "Today",
      isRead: false,
      locationLabel: "Gate 2 · Sector 14, Gandhinagar",
    },
  ],
  "u-kavya": [
    {
      id: "k-1",
      senderId: "u-kavya",
      content: "CC-405 has all 3 vendor quotes for 16mm TMT ready for your approval.",
      time: "9:15 AM",
      dateGroup: "Today",
      isRead: true,
      attachmentLabel: "CC-405 · 3 Vendor Matrix PDF",
    },
    {
      id: "k-2",
      senderId: "me",
      content: "Approved L1 (Crest Steel Agencies). Issue PO-DEMO-4829.",
      time: "9:40 AM",
      dateGroup: "Today",
      isRead: true,
    },
    {
      id: "k-3",
      senderId: "u-kavya",
      content: "PO-DEMO-4829 signed and sent to Crest Steel Agencies.",
      time: "9:58 AM",
      dateGroup: "Today",
      isRead: false,
    },
  ],
  "u-siddharth": [
    {
      id: "s-1",
      senderId: "u-siddharth",
      content: "Matched 3 GRN invoices & queued VOUCH-0154 for release.",
      time: "5:45 PM",
      dateGroup: "Yesterday",
      isRead: true,
      attachmentLabel: "VOUCH-0154 · ₹4,85,000",
    },
  ],
  "u-vikram": [
    {
      id: "v-1",
      senderId: "u-vikram",
      content: "Need Dr. Fixit LW+ 200L replenishment at Horizon Plaza — only 45L left in store.",
      time: "4:10 PM",
      dateGroup: "Yesterday",
      isRead: true,
    },
  ],
};

export interface GuestNotificationItem {
  id: string;
  type: "assignment" | "success" | "warning" | "info";
  title: string;
  message: string;
  timeAgo: string;
  isRead: boolean;
  targetModule: GuestModule;
}

export const GUEST_INITIAL_NOTIFICATIONS: GuestNotificationItem[] = [
  {
    id: "n-1",
    type: "assignment",
    title: "Cost Comparison Ready",
    message: "CC-405 (16mm TMT 18 MT) awaits manager approval on Crestline Sky Residences.",
    timeAgo: "12m ago",
    isRead: false,
    targetModule: "RFQs & CC",
  },
  {
    id: "n-2",
    type: "success",
    title: "GRN-2026-0718 Verified",
    message: "Rohan Verma verified 800/800 OPC 53 Cement bags at Orion Hub Gate 2.",
    timeAgo: "45m ago",
    isRead: false,
    targetModule: "GRN",
  },
  {
    id: "n-3",
    type: "warning",
    title: "Low Stock Threshold Alert",
    message: "Dr. Fixit Waterproof LW+ at Horizon Plaza dropped to 45 Liters.",
    timeAgo: "2h ago",
    isRead: false,
    targetModule: "Inventory",
  },
  {
    id: "n-4",
    type: "info",
    title: "PO-DEMO-4829 Dispatched",
    message: "Digital signed GST PO sent to Crest Steel Agencies via WhatsApp & Email.",
    timeAgo: "Yesterday",
    isRead: true,
    targetModule: "Purchase Order",
  },
];

export interface GuestStickyNoteItem {
  id: string;
  title: string;
  content: string;
  color: "amber" | "blue" | "emerald" | "rose";
  priority: "high" | "medium" | "low";
  dateGroup: "Today" | "Tomorrow";
  dueTime: string;
  completed: boolean;
  assignee: string;
  creator: string;
  linkedRef?: string;
  checklist: { id: string; text: string; done: boolean }[];
}

export const GUEST_INITIAL_STICKY_NOTES: GuestStickyNoteItem[] = [
  {
    id: "sn-1",
    title: "Verify TMT Weighbridge Slip",
    content: "Cross-check 14 MT Fe-550D tare weight before releasing GRN-2026-0718 payment.",
    color: "amber",
    priority: "high",
    dateGroup: "Today",
    dueTime: "Today, 4:00 PM",
    completed: false,
    assignee: "Rohan Verma",
    creator: "Aarav Singhania",
    linkedRef: "PO-DEMO-4829",
    checklist: [
      { id: "c1", text: "Match net MT weight on gate slip", done: true },
      { id: "c2", text: "Upload lorry rear-view photo", done: false },
    ],
  },
  {
    id: "sn-2",
    title: "Approve 3-Vendor Cement RFQ",
    content: "Compare freight landed cost between Narmada Cement Works and UltraTech distributor.",
    color: "blue",
    priority: "high",
    dateGroup: "Today",
    dueTime: "Today, 6:30 PM",
    completed: false,
    assignee: "Aarav Singhania",
    creator: "Kavya Nair",
    linkedRef: "REQ-1051",
    checklist: [
      { id: "c3", text: "Verify 15-day credit terms", done: false },
    ],
  },
  {
    id: "sn-3",
    title: "Replenish Horizon Plaza Chemical Stock",
    content: "Raise 200L Dr. Fixit LW+ replenishment indent before Wing B waterproofing starts.",
    color: "rose",
    priority: "medium",
    dateGroup: "Tomorrow",
    dueTime: "Tomorrow, 11:00 AM",
    completed: false,
    assignee: "Kavya Nair",
    creator: "Aarav Singhania",
    linkedRef: "INV-LW+",
    checklist: [],
  },
  {
    id: "sn-4",
    title: "Reconcile VOUCH-0153 NEFT Ref",
    content: "Verified NEFT UTR against Alpha Formwork RA Bill #4 ledger.",
    color: "emerald",
    priority: "low",
    dateGroup: "Today",
    dueTime: "Completed",
    completed: true,
    assignee: "Siddharth Rao",
    creator: "Aarav Singhania",
    linkedRef: "VOUCH-0153",
    checklist: [{ id: "c4", text: "Attach bank advice PDF", done: true }],
  },
];

export type GuestBrandTheme =
  | "groundup"
  | "ocean"
  | "forest"
  | "amber"
  | "slate"
  | "purple"
  | "dark"
  | "red"
  | "blossom"
  | "notion";

export const GUEST_THEME_PRESETS: {
  id: GuestBrandTheme;
  label: string;
  primary: string;
  accent: string;
  description: string;
}[] = [
  { id: "groundup", label: "GroundUp Amber", primary: "#B45309", accent: "#FEF3C7", description: "Earthy amber and warm stone (GroundUp default)" },
  { id: "ocean", label: "Ocean Teal", primary: "#0891B2", accent: "#06B6D4", description: "Refreshing teal and cyan tones" },
  { id: "forest", label: "Forest Green", primary: "#059669", accent: "#10B981", description: "Professional green palette" },
  { id: "amber", label: "Amber Gold", primary: "#D97706", accent: "#FBBF24", description: "Warm and luxurious gold theme" },
  { id: "slate", label: "Slate Professional", primary: "#475569", accent: "#94A3B8", description: "Classy and masculine slate theme" },
  { id: "purple", label: "Royal Purple", primary: "#7C3AED", accent: "#A78BFA", description: "Modern purple aesthetic" },
  { id: "dark", label: "Midnight", primary: "#1F2937", accent: "#6B7280", description: "Black and grey midnight theme" },
  { id: "red", label: "Crimson Red", primary: "#DC2626", accent: "#EF4444", description: "Bold crimson red theme" },
  { id: "blossom", label: "Elegant Rose", primary: "#BE185D", accent: "#F472B6", description: "Chic and professional rose aesthetic" },
  { id: "notion", label: "Notion Blue", primary: "#1F4E79", accent: "#F28C28", description: "Classic blue with orange accents" },
];
