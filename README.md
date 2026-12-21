<p align="center">
  <img src="public/logo/favicon.png" alt="GroundUp Logo" width="84" height="84" />
</p>

<h1 align="center">GroundUp — Construction Procurement, BOQ &amp; Site Operations OS</h1>

<p align="center">
  <strong>From Site Request to Delivery. Every Material, Zero Leakage.</strong><br/>
  Connect site engineers, project managers, purchase officers, storekeepers, and finance in real time — replacing scattered WhatsApp threads and manual Excel sheets with BOQ-controlled procurement.
</p>

<p align="center">
  <a href="https://groundup-landing.vercel.app"><img alt="Live Website" src="https://img.shields.io/badge/Live%20Site-groundup--landing.vercel.app-F97316?style=flat-square" /></a>
  <a href="https://groundup-erp.vercel.app"><img alt="ERP Portal" src="https://img.shields.io/badge/ERP%20Portal-groundup--erp.vercel.app-0F172A?style=flat-square" /></a>
  <a href="https://groundup-landing.vercel.app/guest"><img alt="Interactive Guest Mode" src="https://img.shields.io/badge/Guest%20Mode-15%20Live%20Modules-10B981?style=flat-square" /></a>
  <img alt="Next.js 16" src="https://img.shields.io/badge/Next.js-16.1.6-black?style=flat-square&logo=next.js" />
  <img alt="React 19" src="https://img.shields.io/badge/React-19.2.1-61DAFB?style=flat-square&logo=react" />
  <img alt="Tailwind CSS 4" src="https://img.shields.io/badge/Tailwind-4.x-06B6D4?style=flat-square&logo=tailwindcss" />
</p>

---

## Live Website &amp; Workspace Access

| Surface | Access | Purpose | Live URL |
| :--- | :--- | :--- | :--- |
| **Public Website &amp; Guest Sandbox** | Open Public Repo (`krishsoni15/GroundUp`) | Product showcase, 60s launch film, ROI calculator, demo booking, &amp; read-only `/guest` explorer | [groundup-landing.vercel.app](https://groundup-landing.vercel.app/) |
| **Workspace ERP Portal** | Invite-Only Private App | Authorized production login &amp; site-to-finance portal for onboarded company teams | [groundup-erp.vercel.app](https://groundup-erp.vercel.app/) |

---

## Product Walkthrough Film (1:00)

[![Watch GroundUp 60-Second Launch Film](public/images/launch-video-poster.jpg)](https://groundup-landing.vercel.app/#launch-video)

> **Watch the 60-Second Widescreen Walkthrough:** [Watch on GroundUp Live](https://groundup-landing.vercel.app/#launch-video) · [Direct MP4 Stream](https://groundup-landing.vercel.app/videos/groundup-launch.mp4)

---

## Overview

Public marketing website and interactive read-only product showcase for **GroundUp** — Construction Procurement, BOQ Budget Control &amp; Site Operations OS.

| Traditional Site Workflow | With GroundUp OS |
| :--- | :--- |
| Site requests buried in WhatsApp groups &amp; phone calls | Structured mobile requisitions (`REQ-*`) linked directly to active projects, slabs, &amp; BOQ lines |
| Ordering materials over Bill of Quantities (BOQ) budgets | Live BOQ utilization guardrails with formal freeze &amp; unfreeze manager approval workflows |
| Picking vendors without clear rate or freight transparency | Multi-vendor **Cost Comparison (CC)** matrix factoring base rate, discount %, GST %, freight &amp; credit terms |
| Slow Word/Excel Purchase Orders &amp; missing approvals | Instant **vector GST Purchase Order PDFs** with digital manager sign-off, Email (Resend) &amp; WhatsApp dispatch |
| Unverified gate deliveries &amp; phantom stock leakage | Photo-backed **Delivery Challans (DC)** &amp; **GRNs** automatically reconciling site &amp; yard stock |
| Disconnected contractor billing &amp; spreadsheets | Integrated **Measuring**, **Agencies**, sequential **`VOUCH-XXXX`** ledgers, &amp; 3-way reconciliation |

---

## End-to-End 6-Stage Workflow

```mermaid
flowchart LR
  S1["01. Site Request<br/>Site Engineer"] --> S2["02. BOQ Approval<br/>Project Manager"]
  S2 --> S3["03. Cost Comparison Matrix<br/>Purchase Officer"]
  S3 -->|"Split Yard + Buy"| S4["04. GST Purchase Order<br/>Purchase & Manager"]
  S4 --> S5["05. Delivery Challan & GRN<br/>Site Storekeeper"]
  S5 --> S6["06. 3-Way Match & Vouchers<br/>Accounting & Finance"]
```

1. **Site Request (`30s`)** — Engineers raise requests on mobile or desktop with urgency, site location, and photo specs.
2. **BOQ Budget Guardrails** — Managers validate every requisition against live Bill of Quantities allocations before procurement begins.
3. **Side-by-Side CC Matrix** — Purchase officers compare supplier quotes cleanly (including GST, freight, payment terms, and split yard-stock fulfillment).
4. **Vector GST Purchase Orders** — Issue branded GST PDFs (`PO-XXXX`), route digital manager sign-off, dispatch via Resend or WhatsApp, and track pending vendor follow-ups.
5. **Delivery Challans &amp; Verified GRNs** — Track private, public, and vendor deliveries with gate photos (`loadingPhoto`, `invoicePhoto`, `receiptPhoto`) and reconcile inventory immediately.
6. **Inventory, Measuring, Agencies &amp; Vouchers** — Reconcile 3-way matches (PO + GRN + Bill), installed site measurements, subcontractor contracts, and sequential financial vouchers.

---

## Platform Highlights &amp; Interactive Experiences

- **Animated Hero &amp; Cinema Video Showcase**: Breathing sunset-orange horizon hero with live dashboard mockup, **Watch Video (1:00)** modal, inline `16:9` product walkthrough player, and smooth scroll-linked animations.
- **Interactive Read-Only Guest Mode (`/guest`)**: Explore all **15 ERP modules** (`Dashboard`, `Projects (Site)`, `RFQs & CC`, `Purchase Order`, `Pending POs`, `Delivery Challan`, `GRN`, `Inventory`, `Vendors`, `Measuring`, `Agencies`, `Vouchers`, `User Management`, `Daily Reports`, `Logs`) and switch live across **4 Role Personas** (`Manager`, `Site Engineer`, `Purchase Officer`, `Accounting`) powered by isolated sample data ([lib/guest-demo-data.ts](lib/guest-demo-data.ts)).
- **Interactive ROI Calculator (`/#calculator`)**: Real-time slider model projecting monthly leakage prevented (avg. 6%), engineering hours reclaimed, and annual savings across active job sites.
- **Zero-API AI Data Assistant Preview**: Natural-language search showcase for pending POs, vendor rates, and low-stock triggers without external LLM API keys.
- **21-Day Free Demo Intake (`/api/demo-request`)**: Built-in demo request modal &amp; contact intake dispatching lead notifications via **Resend** (`RESEND_API_KEY`).

---

## Routes &amp; Repository Structure

```text
GroundUp-Site/
├── app/
│   ├── page.tsx                 # Public Landing Root (/)
│   ├── (marketing)/             # Showcase & info routes
│   │   ├── about/               # /about
│   │   ├── contact/             # /contact (demo & inquiry form)
│   │   ├── demo/                # /demo (role workflow preview)
│   │   ├── features/            # /features
│   │   ├── how-it-works/        # /how-it-works
│   │   ├── pricing/             # /pricing
│   │   ├── privacy/             # /privacy
│   │   ├── security/            # /security
│   │   ├── solutions/           # /solutions
│   │   └── terms/               # /terms
│   ├── guest/page.tsx           # 15-module read-only Guest Mode (/guest)
│   └── api/demo-request/        # POST endpoint for 21-Day Free Demo form
├── components/
│   ├── brand/groundup-logo.tsx  # GroundUp SVG brand mark & wordmark
│   └── marketing/               # Navbar, Footer, Hero Dashboard, Video Modal, Demo Modal
├── lib/
│   ├── guest-demo-data.ts       # Isolated sample datasets for Guest Mode
│   └── utils.ts
├── public/
│   ├── images/                  # Site photography & 60s launch poster
│   ├── logo/                    # Brand logos & favicons
│   └── videos/                  # groundup-launch.mp4 (1080p 60s film)
└── styles/                      # Tailwind CSS 4 + GroundUp color tokens
```

---

## Local Development &amp; Deployment

### 1. Install &amp; Run Locally

```bash
git clone https://github.com/krishsoni15/GroundUp.git
cd GroundUp
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 2. Environment Variables (`.env.example`)

```env
# Deployed GroundUp ERP portal destination for Log In / Workspace links
NEXT_PUBLIC_ERP_URL=https://groundup-erp.vercel.app

# Resend API key for 21-Day Free Demo & Contact inquiries
RESEND_API_KEY=
```

### 3. Production Build &amp; Vercel Hosting

```bash
npm run build
npm run start
```

Deployed directly on **Vercel** (`vercel.json` included) at **[groundup-landing.vercel.app](https://groundup-landing.vercel.app/)**, routing **Log in** actions cleanly into **[groundup-erp.vercel.app](https://groundup-erp.vercel.app/)**.
