# GroundUp — Public Marketing & Product Showcase

Official public landing website for **GroundUp** — Construction Procurement, BOQ Control & Site Operations OS.

- **Live Marketing Site:** [`https://groundup-landing.vercel.app`](https://groundup-landing.vercel.app/)
- **Public Marketing Repo:** `https://github.com/krishsoni15/GroundUp`
- **ERP Application Portal:** [`https://groundup-erp.vercel.app`](https://groundup-erp.vercel.app/) (`https://github.com/krishsoni15/groundup-erp`)

## Product Walkthrough Film (1:00)

[![Watch GroundUp 60-Second Launch Film](public/images/launch-video-poster.jpg)](https://groundup-landing.vercel.app/#launch-video)

> **Watch the 60-Second Widescreen Walkthrough:** [Watch on GroundUp Live](https://groundup-landing.vercel.app/#launch-video) · [Direct MP4 Stream](https://groundup-landing.vercel.app/videos/groundup-launch.mp4)

## Quick Start

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Key Features

- Animated Hero showcase with live launch video modal & 60s inline walkthrough (`/videos/groundup-launch.mp4`)
- Interactive 6-stage workflow & BOQ budget guardrails showcase
- Interactive ROI Savings Calculator & transparent pricing tiers
- Read-only `/guest` sandbox mode with 15 ERP modules and 4 role personas
- **Log in** & **Workspace Login** links connect directly to the live ERP portal (`NEXT_PUBLIC_ERP_URL`, defaulting to `https://groundup-erp.vercel.app`)
- `/api/demo-request` endpoint for `21-Day Free Demo` form submissions powered by Resend

