# Quotes the client has already received (from PDFs the user uploaded, Nov 2026)

Context: new multi-specialty OUTPATIENT centre (no beds), stilt + 3 floors, ~5,000 sq ft, Anna Nagar, Chennai. Gratsys's own sizing assumes 15–20 patients/day.

## Quote A — Gratsys Technologies, "OPD Hospital Information System" (Proposal addendum, Nov 2026)
Custom build, one-time implementation fee:
| Module | Covers | ₹ |
|---|---|---|
| Core HIS end-to-end | Registration, doctor consultation & records, lab & diagnostic reports, appointment scheduler & service booking, reports, audit-compliant reports | 13,25,000 |
| Queue management | Check-in, tokens, live queue, TV display, rules engine | 3,50,000 |
| WhatsApp | Booking, confirmations, receipts, post-visit messages, e-report links, gateway | 1,75,000 |
| Pharmacy & payment integration | E-prescription to "your pharmacy system", payment gateway integration | 1,50,000 |
| **Total** | | **20,00,000** |
- Includes discovery/design, migration of 500–1,000 existing patient records, testing, security hardening, training, go-live, 4 weeks hypercare.
- Cloud (AWS, or GCP/Azure): one-time set-up fee ₹1,00,000; monthly cloud ₹14,000 (prod 7,300 + pre-prod 3,900 + dev 2,800) + infra management/support ₹12,000 = **₹26,000/month** (estimate).
- Excluded/paid separately: WhatsApp message charges & provider, payment gateway fees, domain, TV hardware.
- NOT stated in the addendum: GST, source-code / IP ownership, ABDM integration, billing/GST invoicing module (not listed as a module), pharmacy inventory itself (only integration to an existing pharmacy system), SLA/uptime, data export, application maintenance after hypercare (the ₹12k is "infrastructure management and support"), timeline, company track record.
- Year-1 total ≈ ₹20L + ₹1L + 12 × ₹26k (₹3.12L) ≈ ₹24.1L + GST. 5-year ≈ ₹21L + 60 × ₹26k (₹15.6L) ≈ ₹36.6L + GST (excluding WhatsApp/gateway usage).

## Quote B — Independent 2-person team, "HIS for Multispeciality Hospitals", 25 Nov 2026, ref DD/2026/001
- **₹6,00,000 + GST**, 10–14 weeks. Payment 30/25/30/15 milestones.
- Stack: Next.js frontend, Cloudflare Workers backend, Cloudflare D1 (SQLite-based serverless DB), optional R2 storage, hosted on Cloudflare.
- Modules (price): requirements 40k; UX/design 80k; appointment booking 1L; patient relationship management (CRM-style patient database, notes, follow-ups) 90k; billing & invoices with GST config 65k; admin dashboard/analytics 50k; user & staff mgmt/RBAC 30k; settings 15k; patient booking portal 25k; backend APIs/DB 65k; Cloudflare deploy 20k; integration/testing/QA 20k.
- Maintenance ₹10,000/month after 30-day support; infra/third-party charges extra.
- Source code handed over on final settlement; "hospital owns all its data"; role-based access, audit logs, daily backups promised.
- Excluded: native mobile apps, WhatsApp Business API charges, SMS charges, payment gateway fees, accounting integration, multi-branch, marketing automation, major enhancements.
- NOT included as modules: clinical EMR (consultation notes, vitals, specialty templates), e-prescription, lab/LIS & diagnostic reports, pharmacy/inventory, queue/token & TV display, WhatsApp automation (only "notifications"), payment gateway, ABDM/ABHA. It is closer to appointment + CRM + billing than a clinical HIS.
- Team: one UX designer (~4 yrs), one product engineer (says he worked on an Apollo IT intranet portal). Small-team / key-person risk.
- Year-1 ≈ ₹6L + 11 × ₹10k ≈ ₹7.1L + GST + Cloudflare usage (likely small). 5-year ≈ ₹6L + ~59 × ₹10k ≈ ₹11.9L + GST.

## Observations for the report writer
- Both are custom builds; neither is an established product with existing customers. Compare against off-the-shelf SaaS (per-doctor/month) in the other notes.
- Quote A at 15–20 patients/day: ₹20L capex is very high for that volume; three cloud environments (dev/pre-prod) are billed monthly forever, which is unusual to pass on to a clinic.
- Quote B is cheap but scope gaps (no EMR/prescription/lab/pharmacy/queue) mean the real comparable cost after add-ons is higher; Cloudflare D1 is a less conventional choice for health records (SQLite-based, size limits per DB, data-residency controls).
