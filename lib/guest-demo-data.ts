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
  | "Logs";

export type GuestRole = "Manager" | "Site Engineer" | "Purchase Officer" | "Accounting";

export interface GuestRolePersona {
  role: GuestRole;
  name: string;
  initials: string;
  defaultModule: GuestModule;
  badgeCls: string;
}

export const GUEST_PERSONAS: GuestRolePersona[] = [
  {
    role: "Manager",
    name: "Aarav Singhania (Guest)",
    initials: "AS",
    defaultModule: "Dashboard",
    badgeCls: "bg-[#0F172A] text-white",
  },
  {
    role: "Site Engineer",
    name: "Rohan Verma (Guest)",
    initials: "RV",
    defaultModule: "RFQs & CC",
    badgeCls: "bg-[#F97316] text-white",
  },
  {
    role: "Purchase Officer",
    name: "Kavya Nair (Guest)",
    initials: "KN",
    defaultModule: "Purchase Order",
    badgeCls: "bg-[#2563EB] text-white",
  },
  {
    role: "Accounting",
    name: "Siddharth Rao (Guest)",
    initials: "SR",
    defaultModule: "Vouchers",
    badgeCls: "bg-emerald-700 text-white",
  },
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

export const GUEST_MODULE_DATA: Record<
  Exclude<GuestModule, "Dashboard" | "Projects (Site)">,
  {
    subtitle: string;
    primaryActionLabel: string;
    columns: [string, string, string, string];
    rows: { col1: string; col2: string; col3: string; badge: string; badgeCls: string; detail?: string }[];
  }
> = {
  "RFQs & CC": {
    subtitle: "Material requisitions from site & multi-vendor Cost Comparison matrices",
    primaryActionLabel: "View Sample Request Form",
    columns: ["Requisition / Material", "Site / Qty", "3-Vendor CC Status", "Approval"],
    rows: [
      { col1: "REQ-DEMO-1052 · OPC 53 Cement", col2: "Crestline · 800 Bags", col3: "3 Quotes · L1 ₹340/bag", badge: "Approved", badgeCls: "bg-emerald-50 text-emerald-700 border-emerald-200", detail: "Tower B Slab 4 pour requirement" },
      { col1: "REQ-DEMO-1051 · 16mm TMT Rebar", col2: "Orion Hub · 22 MT", col3: "3 Quotes · L1 ₹58,900/MT", badge: "CC Pending", badgeCls: "bg-amber-50 text-amber-700 border-amber-200", detail: "Awaiting Manager sign-off on freight" },
      { col1: "REQ-DEMO-1049 · Waterproofing Compound", col2: "Horizon Plaza · 250 L", col3: "2 Quotes Verified", badge: "PO Issued", badgeCls: "bg-indigo-50 text-[#2563EB] border-indigo-200", detail: "Basement raft slab coating" },
      { col1: "REQ-DEMO-1047 · AAC Blocks 200mm", col2: "Crestline · 4,500 Nos", col3: "RFQ Sent to 4 Vendors", badge: "Awaiting Quotes", badgeCls: "bg-slate-100 text-slate-700 border-slate-200", detail: "5th Floor brickwork schedule" },
    ],
  },
  "Purchase Order": {
    subtitle: "Standardized GST Purchase Orders synced with approved Cost Comparisons",
    primaryActionLabel: "View Sample PO Form & PDF",
    columns: ["PO Reference / Material", "Vendor", "Order Value (Incl. GST)", "Status"],
    rows: [
      { col1: "PO-DEMO-4829 · 12mm Fe-550D TMT (14 MT)", col2: "Crest Steel Agencies", col3: "₹9,82,940", badge: "Signed & Sent", badgeCls: "bg-emerald-50 text-emerald-700 border-emerald-200" },
      { col1: "PO-DEMO-4824 · OPC 53 Cement (800 Bags)", col2: "Narmada Cement Works", col3: "₹3,48,160", badge: "In Transit", badgeCls: "bg-blue-50 text-blue-700 border-blue-200" },
      { col1: "PO-DEMO-4819 · Conduit Pipe 25mm (2,400 m)", col2: "Aether Electricals LLP", col3: "₹2,31,280", badge: "Awaiting Sign", badgeCls: "bg-amber-50 text-amber-700 border-amber-200" },
      { col1: "PO-DEMO-4812 · M30 Concrete (45 m³)", col2: "PrimeConcrete RMC", col3: "₹2,92,050", badge: "Scheduled", badgeCls: "bg-indigo-50 text-[#2563EB] border-indigo-200" },
    ],
  },
  "Pending POs": {
    subtitle: "Open Purchase Orders awaiting vendor dispatch or overdue delivery follow-ups",
    primaryActionLabel: "View Escalation Summary",
    columns: ["PO & Required Date", "Project / Vendor", "Pending Material", "Urgency"],
    rows: [
      { col1: "PO-DEMO-4829 · Due 22 Dec", col2: "Crestline · Crest Steel", col3: "12mm Fe-550D TMT (14 MT)", badge: "Urgent", badgeCls: "bg-rose-50 text-rose-700 border-rose-200" },
      { col1: "PO-DEMO-4824 · Due 24 Dec", col2: "Orion Hub · Narmada Cement", col3: "OPC 53 Cement (800 Bags)", badge: "2 Days Left", badgeCls: "bg-amber-50 text-amber-700 border-amber-200" },
      { col1: "PO-DEMO-4819 · Due 26 Dec", col2: "Horizon Plaza · Aether Elec.", col3: "25mm PVC Conduit (2,400 m)", badge: "On Track", badgeCls: "bg-emerald-50 text-emerald-700 border-emerald-200" },
    ],
  },
  "Delivery Challan": {
    subtitle: "Gate dispatch slips, vehicle numbers, and driver verification records",
    primaryActionLabel: "View Sample Challan Form",
    columns: ["Challan & Truck Plate", "Linked PO / Vendor", "Dispatched Qty", "Dispatch State"],
    rows: [
      { col1: "DC-DEMO-9845 · GJ-18-ZZ-1190", col2: "PO-4824 · Narmada Cement", col3: "800 Bags OPC 53", badge: "At Site Gate", badgeCls: "bg-emerald-50 text-emerald-700 border-emerald-200" },
      { col1: "DC-DEMO-9841 · GJ-05-AB-7741", col2: "PO-4829 · Crest Steel", col3: "14.0 MT TMT Bars", badge: "In Transit", badgeCls: "bg-blue-50 text-blue-700 border-blue-200" },
      { col1: "DC-DEMO-9838 · GJ-01-XY-5520", col2: "PO-4812 · PrimeConcrete", col3: "18 m³ M30 Batch #1", badge: "Unloading", badgeCls: "bg-amber-50 text-amber-700 border-amber-200" },
    ],
  },
  GRN: {
    subtitle: "Photo-verified Goods Receipt Notes reconciled against ordered Purchase Orders",
    primaryActionLabel: "View Sample GRN Inspection",
    columns: ["GRN & Challan Ref", "Site Storekeeper", "Verified Qty", "Inspection Result"],
    rows: [
      { col1: "GRN-DEMO-0718 · DC-9845", col2: "Crestline Store Yard", col3: "800 / 800 Bags", badge: "Matched · Synced", badgeCls: "bg-emerald-50 text-emerald-700 border-emerald-200" },
      { col1: "GRN-DEMO-0715 · DC-9832", col2: "Orion Hub Gate #1", col3: "136 / 140 Tons (-4 Short)", badge: "Shortage Flagged", badgeCls: "bg-rose-50 text-rose-700 border-rose-200" },
      { col1: "GRN-DEMO-0711 · DC-9820", col2: "Horizon Plaza Yard", col3: "5,200 / 5,200 m Cable", badge: "Matched · Synced", badgeCls: "bg-emerald-50 text-emerald-700 border-emerald-200" },
    ],
  },
  Inventory: {
    subtitle: "Live central yard & site stock levels updated automatically after each GRN",
    primaryActionLabel: "View Stock Transfer Form",
    columns: ["Material & Category", "Location / Yard", "Current Stock", "Threshold Status"],
    rows: [
      { col1: "OPC 53 Grade Cement · Binding", col2: "Crestline Sky Residences", col3: "2,480 Bags", badge: "Healthy", badgeCls: "bg-emerald-50 text-emerald-700 border-emerald-200" },
      { col1: "Fe-550D 16mm TMT · Reinforcement", col2: "Central Yard A", col3: "44.5 MT", badge: "Healthy", badgeCls: "bg-emerald-50 text-emerald-700 border-emerald-200" },
      { col1: "Dr. Fixit Waterproof LW+ · Chem.", col2: "Horizon Commercial Plaza", col3: "45 Liters", badge: "Low Stock Alert", badgeCls: "bg-rose-50 text-rose-700 border-rose-200" },
      { col1: "AAC Masonry Blocks · Civil", col2: "Crestline Sky Residences", col3: "6,200 Nos", badge: "Reorder Soon", badgeCls: "bg-amber-50 text-amber-700 border-amber-200" },
    ],
  },
  Vendors: {
    subtitle: "Central supplier directory with GSTIN verification, categories, and order volume",
    primaryActionLabel: "View Vendor Profile Form",
    columns: ["Vendor Name & GSTIN", "Primary Categories", "Total Demo Spend", "Compliance"],
    rows: [
      { col1: "Crest Steel Agencies · 24AAACC9102R1Z", col2: "TMT Steel & Structural", col3: "₹64.50 Lakhs", badge: "GST Verified", badgeCls: "bg-emerald-50 text-emerald-700 border-emerald-200" },
      { col1: "Narmada Cement Works · 24AABCN4418K1P", col2: "OPC / PPC Cement", col3: "₹42.10 Lakhs", badge: "GST Verified", badgeCls: "bg-emerald-50 text-emerald-700 border-emerald-200" },
      { col1: "Aether Electricals LLP · 24AAECA8810L1M", col2: "Conduits & HT Cables", col3: "₹18.80 Lakhs", badge: "Active", badgeCls: "bg-indigo-50 text-[#2563EB] border-indigo-200" },
      { col1: "PrimeConcrete RMC · 24AABCP2290D1F", col2: "Ready-Mix Concrete", col3: "₹51.40 Lakhs", badge: "GST Verified", badgeCls: "bg-emerald-50 text-emerald-700 border-emerald-200" },
    ],
  },
  Measuring: {
    subtitle: "On-site work measurement books (MB) & subcontractor billable quantities",
    primaryActionLabel: "View Sample MB Sheet",
    columns: ["Measurement Entry", "Project & Subcontractor", "Measured Qty", "Verification"],
    rows: [
      { col1: "MB-DEMO-204 · 4th Floor Slab Pour", col2: "Crestline · Alpha Formwork", col3: "1,420 sq.m", badge: "Certified", badgeCls: "bg-emerald-50 text-emerald-700 border-emerald-200" },
      { col1: "MB-DEMO-201 · Exterior Plaster East Wing", col2: "Horizon Plaza · Zenith Masons", col3: "890 sq.m", badge: "Checked", badgeCls: "bg-blue-50 text-blue-700 border-blue-200" },
      { col1: "MB-DEMO-198 · Trench Excavation Lot-4", col2: "Saffron Road · EarthMove Co.", col3: "640 cu.m", badge: "Pending Audit", badgeCls: "bg-amber-50 text-amber-700 border-amber-200" },
    ],
  },
  Agencies: {
    subtitle: "Labor contractors & civil execution agencies linked to project work orders",
    primaryActionLabel: "View Agency Record",
    columns: ["Agency Name", "Trade Specialization", "Active Work Orders", "Status"],
    rows: [
      { col1: "Alpha Formwork & Shuttering", col2: "RCC Shuttering & Bar Bending", col3: "3 Active Sites", badge: "Approved", badgeCls: "bg-emerald-50 text-emerald-700 border-emerald-200" },
      { col1: "Zenith Masonry Contractors", col2: "AAC Blockwork & Plastering", col3: "2 Active Sites", badge: "Approved", badgeCls: "bg-emerald-50 text-emerald-700 border-emerald-200" },
      { col1: "SparkLine MEP Systems", col2: "Electrical & Fire Plumbing", col3: "2 Active Sites", badge: "Under Review", badgeCls: "bg-amber-50 text-amber-700 border-amber-200" },
    ],
  },
  Vouchers: {
    subtitle: "Payment vouchers cleared via strict 3-way reconciliation (PO + GRN + Tax Invoice)",
    primaryActionLabel: "View Sample Voucher Form",
    columns: ["Voucher & Invoice Ref", "Vendor / PO Link", "Net Payable", "3-Way Match"],
    rows: [
      { col1: "VOUCH-DEMO-154 · INV-9910", col2: "Crest Steel · PO-4829", col3: "₹9,82,940", badge: "Reconciled · Ready", badgeCls: "bg-emerald-50 text-emerald-700 border-emerald-200" },
      { col1: "VOUCH-DEMO-152 · INV-4418", col2: "Aether Elec. · PO-4819", col3: "₹2,31,280", badge: "Paid via NEFT", badgeCls: "bg-indigo-50 text-[#2563EB] border-indigo-200" },
      { col1: "VOUCH-DEMO-149 · INV-3092", col2: "PrimeConcrete · PO-4812", col3: "₹2,92,050", badge: "Awaiting GRN", badgeCls: "bg-amber-50 text-amber-700 border-amber-200" },
    ],
  },
  "User Management": {
    subtitle: "Role-Based Access Control (RBAC) assignments across site and office users",
    primaryActionLabel: "View RBAC Matrix",
    columns: ["Team Member (Fictional)", "Assigned Role", "Scoped Projects", "Account State"],
    rows: [
      { col1: "Aarav Singhania · aarav@demo-erp.test", col2: "Project Manager", col3: "All 4 Demo Projects", badge: "Active", badgeCls: "bg-emerald-50 text-emerald-700 border-emerald-200" },
      { col1: "Rohan Verma · rohan@demo-erp.test", col2: "Site Engineer", col3: "Crestline, Orion Hub", badge: "Active", badgeCls: "bg-emerald-50 text-emerald-700 border-emerald-200" },
      { col1: "Kavya Nair · kavya@demo-erp.test", col2: "Purchase Officer", col3: "All 4 Demo Projects", badge: "Active", badgeCls: "bg-emerald-50 text-emerald-700 border-emerald-200" },
      { col1: "Siddharth Rao · finance@demo-erp.test", col2: "Accounting", col3: "All Ledgers & Vouchers", badge: "Active", badgeCls: "bg-emerald-50 text-emerald-700 border-emerald-200" },
    ],
  },
  "Daily Reports": {
    subtitle: "Daily site progress summaries, workforce deployment & weather/delay logs",
    primaryActionLabel: "View Sample Daily Log Form",
    columns: ["Date & Site", "Submitted By", "Work Summary & Manpower", "Status"],
    rows: [
      { col1: "20 Dec 26 · Crestline Sky", col2: "Rohan Verma (Site Eng)", col3: "42 Masons · Tower B Slab Shuttering", badge: "Logged", badgeCls: "bg-emerald-50 text-emerald-700 border-emerald-200" },
      { col1: "20 Dec 26 · Orion Logistics", col2: "Rohan Verma (Site Eng)", col3: "18 Welders · PEB Truss Bay 3", badge: "Logged", badgeCls: "bg-emerald-50 text-emerald-700 border-emerald-200" },
      { col1: "19 Dec 26 · Horizon Plaza", col2: "Site Supervisor #2", col3: "26 Technicians · Rising Main Conduit", badge: "Logged", badgeCls: "bg-emerald-50 text-emerald-700 border-emerald-200" },
    ],
  },
  Logs: {
    subtitle: "Immutable audit trail of approvals, GRN gate inspections & stock updates",
    primaryActionLabel: "Export Disabled in Guest Mode",
    columns: ["Timestamp & Action", "Actor Role", "Target Record", "Verification"],
    rows: [
      { col1: "10:42 AM · Verified Gate GRN", col2: "Site Storekeeper", col3: "GRN-DEMO-0718 (+800 Bags)", badge: "Immutable", badgeCls: "bg-slate-100 text-slate-700 border-slate-200" },
      { col1: "09:58 AM · Approved PO PDF", col2: "Project Manager", col3: "PO-DEMO-4829 (₹9,82,940)", badge: "Immutable", badgeCls: "bg-slate-100 text-slate-700 border-slate-200" },
      { col1: "09:15 AM · Submitted L1 CC Matrix", col2: "Purchase Officer", col3: "CC-DEMO-405 (Saved ₹1.69L)", badge: "Immutable", badgeCls: "bg-slate-100 text-slate-700 border-slate-200" },
    ],
  },
};

