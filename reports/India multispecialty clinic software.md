# Rent proven clinic software; decline the ₹20 lakh build

For a bedless multi-specialty outpatient centre in Anna Nagar seeing 15–20 patients a day, the client should rent an established Indian clinic system and let the web developer connect the hospital website to it. **Quote A (Gratsys) is too expensive: about ₹24.1 lakh in year one and ₹36.6 lakh over five years before GST**, against roughly **₹1.0–1.2 lakh a year (about ₹5.0–6.1 lakh over five years)** for Eka Care Clinic Pro, a product that already covers appointments, queue tokens, EMR, e-prescription, billing and WhatsApp, with pharmacy and lab as add-ons. Quote A is six to seven times the five-year cost of the recommended option, and its written scope still omits billing, pharmacy stock, ABDM, source-code ownership and application maintenance. Quote B (the independent two-person team) is fairly priced at about ₹7.1 lakh in year one and ₹11.9 lakh over five years, but it is an appointment, patient-database and billing system with no clinical records, prescriptions, lab, pharmacy or queue. The recommendation is **Eka Care Clinic Pro first, MocDoc second**: Eka because its booking APIs were read first-hand and let the website show live slots and create appointments, MocDoc because it has the strongest pharmacy, lab and GST-invoice coverage and the best review base. No independent data shows which product is "most trusted" for outpatient clinics; every adoption figure is a vendor's own claim. **Only two things in this report are confirmed from primary material: the figures in the client's two quote documents and Eka Care's developer API. Every vendor price is snippet-grade (read from search summaries of vendor or listing pages, not the pages themselves) and must be reconfirmed by written quote before the client decides.**

## How to read the numbers in this report

Evidence here comes in four grades, and each figure below carries one. **Confirmed** means the source was read in full: the client's two quote PDFs, and Eka Care's public developer-documentation repository and published SDK packages, inspected on 18 December 2026. **Snippet** means the figure came from a search-result summary of the cited page; vendor and regulator websites (eka.care, mocdoc.com, healthray.com, practo.com, abdm.gov.in, nabh.co) could not be opened from the research environment, so no pricing page, ABDM list or NABH listing was read in full. **Third-party** means a listing site, press report or competitor wrote it. **Estimate** means arithmetic or judgement built on those inputs. All costs exclude 18% GST unless stated, and exclude WhatsApp message charges, payment-gateway fees and hardware, which apply equally to every option. Five-year figures assume today's prices hold.

## Five-year cost: ₹36.6 lakh for Quote A against about ₹5–6 lakh for the recommended product

| Option | Year 1 | 5 years | Grade | What is not in the figure |
|---|---|---|---|---|
| Quote A (Gratsys), custom build | ₹24.1 lakh | ₹36.6 lakh | Confirmed (quote document) | GST; application maintenance; billing, pharmacy stock and ABDM modules. With those, about ₹50–55 lakh (estimate) |
| Quote B (two-person team), custom build | ₹7.1 lakh | ₹11.9 lakh | Confirmed (quote document) | GST; EMR, prescription, lab, pharmacy, queue, WhatsApp, payments, ABDM. With those, about ₹17–22 lakh (estimate) |
| MocDoc | ₹1–3 lakh | ₹5–15 lakh | Estimate; no published price | Everything: needs a written quote |
| Eka Care Clinic Pro | ₹1.0–1.22 lakh | ₹5.0–6.1 lakh | Snippet (vendor pricing page) | Sixth and later doctor licences; WhatsApp or storage add-ons if charged |
| Healthray | ₹36,000–96,000 | ₹1.8–4.8 lakh | Snippet; plan labels conflict | Eleventh login onwards; API access unknown |
| Marley Health (open source) | ₹20,000–43,000 hosting | ₹1.0–2.2 lakh hosting | Snippet (hosting price) | Implementation and all ongoing support, which fall on the developer and are not priced anywhere |
| eSushrut@Clinic (government) | ₹7,200–9,600 | ₹36,000–48,000 | Third-party press | Pharmacy, lab, queue and website integration, none of which are evidenced |

The quote figures are straightforward. Quote A charges a one-time ₹20,00,000 (core system ₹13.25 lakh, queue management with TV display ₹3.5 lakh, WhatsApp ₹1.75 lakh, pharmacy and payment integration ₹1.5 lakh), a ₹1 lakh cloud set-up fee, and an estimated ₹26,000 a month, made up of ₹14,000 for three cloud environments (production ₹7,300, pre-production ₹3,900, development ₹2,800) and ₹12,000 for infrastructure management. That is ₹20 lakh + ₹1 lakh + ₹3.12 lakh = **₹24.1 lakh in year one**, and ₹21 lakh + 60 × ₹26,000 = **₹36.6 lakh over five years**. Quote B asks ₹6,00,000 plus GST over 10–14 weeks, then ₹10,000 a month after a 30-day support period, giving about **₹7.1 lakh in year one and ₹11.9 lakh over five years**.

The SaaS figures rest on weaker ground. Eka's Clinic Pro plan is listed at **₹1,00,000 a year (struck through from ₹1,25,000) for five doctor licences and 15 staff, yearly billing only, exclusive of 18% GST**, which is ₹1,18,000 with tax ([Eka pricing](https://www.eka.care/practice-management/plan-pricing)). The in-clinic pharmacy add-on price is not settled: an earlier search summary showed ₹10,999 a year and a third-party page shows a ₹21,999 "Pro + Pharmacy" tier of unclear application ([TrustRadius](https://www.trustradius.com/products/eka-care/pricing)), so the table carries ₹1.0 lakh without it and ₹1.22 lakh with the higher figure. Healthray's page shows ₹36,000 a year per care centre for up to ten users, with the same entry also labelled per user per month, and a ₹96,000 per-centre figure whose tier could not be matched ([Healthray pricing](https://healthray.com/pricing/)). MocDoc publishes nothing; the only anchors are a listing at ₹15,000 with no stated period ([Techjockey](https://www.techjockey.com/detail/mocdoc-clinic-management-system)) and a vendor-authored guide that puts MocDoc at ₹3–15 lakh a year for mid-size hospitals ([CodingClave](https://codingclave.com/guides/hospital-management-software-cost-india-2026)), so ₹1–3 lakh a year for an outpatient set-up is an extrapolation. The government's eSushrut@Clinic lists at ₹499 a month for five users, ₹299 after an NHA subsidy, with ₹50 per extra user and the first three months free ([Digital Health News](https://www.digitalhealthnews.com/govt-launches-e-sushrut-clinic-hmis-for-small-healthcare-facilities-at-inr-299-month), [PIB](https://pib.gov.in/PressReleasePage.aspx?PRID=2278996)); for 11 logins that is ₹599–799 a month. Marley Health is free under GPL v3 ([Frappe Cloud marketplace](https://cloud.frappe.io/marketplace/apps/marley_health)) and its Mumbai hosting runs about US$20–40 a month ([Frappe price comparison](https://docs.frappe.io/cloud/new/servers/price-comparison)), converted here at an assumed ₹85–90 per dollar.

## Quote A is too expensive on four separate tests

**The price sits in hospital territory.** Published Indian ranges for custom hospital software run from about ₹3 lakh to ₹50 lakh ([CodingClave](https://codingclave.com/guides/hospital-management-software-cost-india-2026)), and one Bangalore vendor associates ₹12–50 lakh and upward with 100–500 bed hospitals ([OneCity](https://onecity.co.in/blog/hospital-management-software-cost-india/)). The same vendor-authored guide puts a one-time build for a small facility at ₹3–8 lakh. These are vendor blogs, not audited data, but Quote A is 2.5 times the top of that small-facility band for a centre with no beds. The hourly arithmetic is not absurd: at the US$25–49 an hour that Indian agencies list ([GoodFirms Chennai](https://www.goodfirms.co/directory/city/top-software-development-companies/chennai)), ₹20 lakh buys roughly 450–950 hours (estimate). The problem is fit. Spread over an assumed 300 working days, Quote A's first year costs about **₹400–535 per patient visit, against about ₹17–22 on a ₹1 lakh subscription** (estimate).

**The running cost alone is three times a full subscription.** ₹26,000 a month is ₹3.12 lakh a year, against Eka's ₹1.0 lakh. A workload this small needs the smallest AWS sizes: a managed database in Mumbai runs about US$15 a month ([Bytebase](https://www.bytebase.com/dbcost/rds/instance/db.t4g.micro/)) and a basic production stack about ₹1,800–4,000 a month, rising to ₹7,000–9,000 only with high-availability components (estimate from aggregator prices). So ₹7,300 for production is defensible if it is built that way, but billing a clinic ₹6,700 a month indefinitely for development and pre-production servers is unusual (my judgement; no industry norm was found), and it adds about ₹4 lakh over five years. The ₹12,000 infrastructure-management fee is larger than the infrastructure it manages and, by the quote's own wording, does not cover application fixes.

**Two modules are priced at several times their off-the-shelf cost.** Ready-made clinic token and queue systems with TV display are listed at about ₹15,000–95,000 one-time ([IndiaMART clinic token software](https://m.indiamart.com/proddetail/clinic-smart-token-queue-management-software-2852943365612.html), [IndiaMART TV-based system](https://m.indiamart.com/healthmacro-technologies/queue-management-token-system.html)); Quote A asks ₹3.5 lakh, with TV hardware extra. WhatsApp platforms cost about ₹1,500–2,800 a month ([AiSensy pricing](https://aisensy.com/pricing), [Interakt pricing](https://www.interakt.shop/whatsapp-business-api/whatsapp-business-api-pricing/)) with utility messages at ₹0.115 each ([Meta pricing](https://developers.facebook.com/docs/whatsapp/pricing)); Quote A asks ₹1.75 lakh for the integration code and leaves provider and message charges to the client. Together these two lines are ₹5.25 lakh, 26% of the quote. The listing prices are unverified seller figures, so treat the multiple as indicative.

**The written scope has gaps that push the true cost higher.** The addendum lists no billing or GST-invoicing module, treats pharmacy only as an integration to "your pharmacy system", and is silent on GST, source-code and IP ownership, ABDM, uptime commitments, data export, timeline and application maintenance after four weeks of hypercare. Maintenance for custom software is commonly budgeted at 15–20% of build cost a year ([Space-O](https://www.spaceo.ca/blog/software-maintenance-cost/), a planning rule of thumb that is not India-specific), which on ₹20 lakh is ₹3–4 lakh a year from year two. Adding that and an ABDM integration, which one Indian shop prices from ₹2 lakh ([CodingClave ABDM guide](https://codingclave.com/guides/abdm-integration-cost-india-2026)), puts Quote A at roughly **₹50–55 lakh over five years** (estimate).

Quote B fails differently. Two people for 10–14 weeks is about 800–1,100 hours, which implies roughly ₹550–750 an hour, far below agency rates (estimate); it is a freelancer-level price and reasonable for what is listed. It hands over source code at final settlement and promises role-based access, audit logs and daily backups. What is listed, though, is appointment booking, a patient-relationship database, billing with GST configuration, dashboards, staff management and a patient booking portal. Clinical EMR, e-prescription, lab reports, pharmacy, queue and TV display, WhatsApp automation, a payment gateway and ABDM are absent, and adding them at the team's own per-module price level brings the five-year figure to roughly **₹17–22 lakh** (estimate). Its ₹20,000 line for all integration, testing and QA suggests thin security testing. Its database, Cloudflare D1, is generally available and cheap, but it is capped at 10 GB per database and offers only EU, US and FedRAMP jurisdictions, with no India option ([Cloudflare D1 limits](https://developers.cloudflare.com/d1/platform/limits/), [D1 data location](https://developers.cloudflare.com/d1/configuration/data-location/)), so the team cannot contractually pin patient records to India at the database level. The project also depends on two individuals with no company behind them.

Custom builds shift compliance onto the clinic as well. A National Medical Commission circular says that where software is vendor-supplied the vendor registers with ABDM, but with custom software the hospital itself must register ([NMC circular](https://nmc.org.in/whats-new/download/950)), and vendor guides estimate six to nine months for a greenfield ABDM build ([Nirmitee](https://nirmitee.io/blog/abdm-integration-milestones-m1-m2-m3-m4-multi-software-guide)). The documented Indian health-data incidents also cluster around small or self-managed set-ups: patient data from a Tamil Nadu medical centre was offered for sale in 2022 and traced, with low confidence, to a small Chennai software vendor ([Business Standard](https://business-standard.com/amp/article/current-affairs/hackers-now-selling-150k-patients-data-of-tn-hospital-on-dark-web-report-122120200647_1.html)), and a misconfigured storage bucket on an open-source Bahmni deployment exposed records of 197,497 people ([Heimdal](https://heimdalsecurity.com/blog/pii-breach-discovered-on-bahmni-hospital-management-system/)). No confirmed breach surfaced for Practo, Eka Care, HealthPlix or MocDoc, which reflects a limited search and is not proof of none.

## Ranked options: Eka Care first, MocDoc second, custom builds last

| Rank | Option | Type | Year 1 | 5 years | Why it sits here |
|---|---|---|---|---|---|
| 1 | Eka Care Clinic Pro | Multi-doctor clinic SaaS | ₹1.0–1.22 lakh | ₹5.0–6.1 lakh | Only product whose slot and booking APIs were read first-hand; queue, WhatsApp, ABDM M1–M3; small company, support complaints |
| 2 | MocDoc | Clinic and hospital suite, quote-only | ₹1–3 lakh (estimate) | ₹5–15 lakh (estimate) | Broadest vendor-stated features (token display, pharmacy batch and expiry, GST invoices, lab); best reviews; API documents unseen |
| 3 | Insta by Practo, outpatient tier | Hospital-grade HIS with a clinic tier | ₹1.2–3 lakh plus unknown set-up (estimate) | ₹6–15 lakh plus set-up (estimate) | Choose only if beds are a firm plan; most stable parent company |
| 4 | Practo Ray | Clinic SaaS from the largest vendor | ₹12,000–60,000 (third-party) | ₹0.6–3 lakh | Cheap and ABDM M1–M3, but its API is partner-only, so booking runs through Practo, not the hospital's site |
| 5 | Healthray | Clinic SaaS with published prices | ₹36,000–96,000 | ₹1.8–4.8 lakh | Budget option; ABDM M1 and M2 only; no API evidence |
| 6 | Clinicea | Clinic SaaS priced in US dollars | ₹3.5–4.8 lakh | ₹17.6–24 lakh | The only other documented booking API, at three to four times Eka's price |
| 7 | eSushrut@Clinic | Government light clinic system | ₹7,200–9,600 | ₹36,000–48,000 | Price floor; built for small clinics; module depth unproven |
| 8 | Marley Health | Open source on ERPNext | ₹20,000–43,000 hosting | ₹1.0–2.2 lakh hosting | The developer becomes the vendor, with uptime, security and ABDM registration to carry |
| 9 | Quote B | Custom appointment, patient-database and billing build | ₹7.1 lakh | ₹11.9 lakh | Not a clinical system; two-person dependency |
| 10 | Quote A | Custom outpatient system build | ₹24.1 lakh | ₹36.6 lakh | Price, scope gaps, no track record shown |

Clinicea's figures are US$69–89 per practitioner per month for five practitioners ([Clinicea pricing](https://clinicea.com/pricing)) at an assumed ₹85–90 per dollar. Insta's are built from a listed US$25 per user per month with a five-user minimum ([Capterra](https://www.capterra.com/p/130501/Insta-HMS/pricing/)). Practo Ray's come from third-party listings of ₹999–1,999 a month ([FitGap](https://us.fitgap.com/products/ray-by-practo)) and an estimate of ₹1,500–5,000 a month ([CodingClave](https://codingclave.com/blog/best-hospital-management-software-india-2026)); Practo itself publishes no price ([G2](https://www.g2.com/products/ray-by-practo/pricing)).

### Eka Care Clinic Pro fits the website plan best

Eka's pricing page describes queue management for online and walk-in patients, front-desk software for multi-doctor clinics, schedule management with WhatsApp integration, doctor-wise and clinic-wise analytics, and ABHA onboarding, with in-clinic pharmacy (through eVitalRx) and lab integration as add-ons ([Eka pricing](https://www.eka.care/practice-management/plan-pricing)). What sets it apart for a web developer is that its API was read first-hand and does what the website needs, as the integration section below sets out. The risks are real. Eka's revenue was about US$3 million a year in late 2025 and its last disclosed funding round was in 2022 ([YourStory](https://yourstory.com/2025/11/healthtech-startup-eka-care-ai-standardise-medical-records-doctor-patient)). Public reviews are almost absent, and the few that exist complain of unresponsive support ([SoftwareFinder](https://softwarefinder.com/emr-software/eka-care)). Competitor pages claim that Eka bills per doctor and charges extra for storage, WhatsApp and forms ([CuraVerto](https://curaverto.com/compare/ekacare)), which conflicts with the flat five-doctor plan on Eka's own page and needs a written answer. The plan covers five doctor licences, and a centre built around many visiting consultants will exceed that; the price of the sixth licence was not found. Eka advertises a full refund within two weeks ([Eka Care](https://eka.care/s/for-doctors/ai-enhanced-emr)), which makes a trial cheap.

### MocDoc is the stronger choice if pharmacy and lab run in-house from day one

MocDoc is the only product with vendor statements covering all of a real-time token display for outpatient departments ([MocDoc](https://mocdoc.com/india/hr/hospital-management-software-panipat)), WhatsApp reminders ([MocDoc Chennai](https://mocdoc.com/india/tn/cloud-hms-chennai)), and pharmacy batches and expiry, GST-compliant invoices and a lab system from sample collection to report delivery ([MocDoc](https://mocdoc.com/india/mh/hospital-software-mumbai)). It claims more than 1,500 institutions ([MocDoc](https://mocdoc.com/india)) and has the largest and most positive review base of the group at 4.9 out of 5 from 44 Capterra reviews ([Capterra](https://www.capterra.com/p/161290/MocDoc-HMS/reviews/)). It says it offers public APIs for client websites ([MocDoc](https://mocdoc.com/util/external-integration)), but no documentation surfaced, so the developer should ask for the API document before the client commits. Its hospital modules give a growth path if beds are added. All of this is marketing copy seen through search summaries; none of it was tested.

### "Most trusted" cannot be proven for outpatient clinics

The independent analyst reports that name vendors cover inpatient hospital systems; a KLAS and CHIME India survey found TrioTree most used and KareXpert most considered among hospitals ([KLAS](https://klasresearch.com/report/india-emr-2025-an-initial-look-at-adoption-in-a-rapidly-evolving-market/3650)). For clinic software, every "top 10" list found was written by a vendor. The defensible proxies point in different directions. On financial stability Practo leads, with its first full-year operating profit in FY25 on revenue of ₹234 crore ([YourStory](https://yourstory.com/2025/08/practo-turns-profitable-fy25-expand-global-footprint)) and a claim that Ray is used by more than 10,000 clinics ([Practo](https://www.practo.com/company/about)). On reviews MocDoc leads, on small samples. On app-store evidence, Practo's doctor app scores 3.7 from about 7,600 reviews ([Google Play](https://play.google.com/store/apps/details?id=com.practo.droid&hl=en_IN)) and MocDoc's 4.3 from 134 ([Google Play](https://play.google.com/store/apps/details?id=com.mocdocdrapps&hl=en_GB&gl=US)); no rating was captured for Eka's doctor app. On ABDM standing, the National Health Authority named Eka among top performers under its incentive scheme in 2023 ([PIB](https://pib.gov.in/PressReleasePage.aspx?PRID=1945911)). The client should ask each shortlisted vendor for two or three multi-specialty outpatient customers in Chennai and call them.

### Feature fit against what the client asked for

In this matrix ✓ means stated by the vendor or listed in the quote's written scope, partial means a paid add-on or a limited version, ✗ means absent from the written scope, and unknown means no evidence was found, which is not the same as no. Entries for the four products are snippet-grade except where marked confirmed; entries for the two quotes are confirmed from the quote documents and describe software that does not yet exist.

| Need | Eka Care Clinic Pro | MocDoc | Practo Ray | Healthray | Quote A | Quote B |
|---|---|---|---|---|---|---|
| Booking from the hospital's own website | ✓ API (confirmed) | partial (API claimed, documents unseen) | partial (Practo widget only) | unknown | ✓ | ✓ |
| Token and queue | ✓ (token field confirmed) | ✓ | unknown | unknown | ✓ | ✗ |
| TV token display | unknown | ✓ | unknown | unknown | ✓ (hardware extra) | ✗ |
| EMR and e-prescription | ✓ | ✓ | ✓ | ✓ | ✓ | ✗ |
| Billing | ✓ | ✓ | ✓ | ✓ | ✗ | ✓ |
| GST invoices | unknown | ✓ | unknown | unknown | ✗ | ✓ |
| Pharmacy stock with batch and expiry | partial (paid add-on) | ✓ | partial (inventory only) | ✓ | ✗ (integration only) | ✗ |
| Lab orders and reports | partial (add-on) | ✓ | unknown | ✓ | partial (reports only) | ✗ |
| WhatsApp messages | ✓ (may be a paid add-on) | ✓ | unknown (SMS stated) | unknown | ✓ (charges extra) | partial (notifications only) |
| Online payment | ✓ (payment link confirmed) | ✓ (gateway unnamed) | ✓ | unknown | ✓ | ✗ |
| ABDM | ✓ M1–M3 | partial (vendor claim) | ✓ M1–M3 | partial (M1, M2) | ✗ | ✗ |
| Consultant revenue-share payouts | partial (doctor-wise analytics) | unknown | unknown | unknown | unknown | unknown |

Little feature evidence was found for eSushrut@Clinic, Clinicea or Marley Health, so they are left out of the matrix. Consultant revenue-share and payout reporting was not evidenced for any product, and for a centre run on visiting consultants it is a must-demo item for every vendor.

## ABDM and NABH status favours Eka Care and MocDoc

ABDM is voluntary for a private clinic, but software holding milestones M1 (ABHA creation and verification) and M2 (sharing records with consent), and ideally M3 (fetching outside records), is the practical baseline ([getastra](https://www.getastra.com/blog/compliance/abdm-compliance-checklist/)). NABH has certified clinic management software at Basic and Advanced levels since September 2025, with certificates valid for two years ([NABH](https://nabh.co/programmes/digital-health-standards-for-clinic-management-system/)). Every entry below is snippet-grade: the NHA list and nabh.co pages were not read first-hand, the list entries carry 2023 dates, and one third-party source says software must now be live on version 3 of the ABDM interfaces ([linkedcare](https://www.linkedcare.com/dhis-how-much-can-a-clinic-or-hospital-actually-earn), unverified). Ask each vendor for its current NHA certificate and NABH certificate number and validity date.

| Product | ABDM milestones on the NHA integrator list | NABH clinic-software certification | Still to verify |
|---|---|---|---|
| Eka Care | M1, M2, M3 (entry dated 19 May 2023) | Listing page exists; a market report says an Advanced certificate was issued in March–April 2026 | NABH certificate number and validity; live on current ABDM version |
| MocDoc | Not in the excerpts retrieved; the vendor claims milestone certification | Listed with certificate DH-CMS-A-2026-0002, Advanced | ABDM milestone level |
| Practo (Ray) | M1, M2, M3 (production key 3 April 2023) | No evidence found | Whether the entry covers Ray and Insta separately |
| Healthray | M1, M2 only (production key 20 September 2023) | Vendor's own claim only | Certificate number; absence of M3 |
| eSushrut@Clinic | M1, M2, M3 (C-DAC entry, February 2023) | No evidence found | Private-clinic onboarding route |
| Clinicea | Not in the excerpts retrieved | No evidence found | Both |
| Marley Health | ABHA functions documented; a conference talk claims M2 and M3; no NHA listing found | None found | The clinic or developer would have to register |
| Quote A and Quote B | Not mentioned in either quote | Not applicable | The clinic itself must register and pass a security audit |

Sources: [ABDM integrator list](https://sandbox.abdm.gov.in/applications/Integrators/production_approved), [ABDM integrator list, private](https://sandbox.abdm.gov.in/applications/Integrators/production_approved/private), [NABH MocDoc listing](https://nabh.co/software/mocdoc/), [NABH Eka Care listing](https://nabh.co/software/eka-care/), [Credence Research](https://www.credenceresearch.com/report/india-electronic-health-records-ehr-market), [Marley ABDM docs](https://marley.frappe.cloud/docs/v14/user/manual/en/healthcare/abdm).

Three other rules shape the purchase. The data protection rules were notified in November 2025 with an 18-month compliance period ending around 13 May 2027 ([YourStory](https://yourstory.com/2025/11/digital-personal-data-protection-dpdp-rules-2025-rollout-over-18-months)); the clinic is the data fiduciary and the software vendor its processor, breaches must be reported to the Data Protection Board within 72 hours ([Legal500](https://www.legal500.com/intelligence/india/privacy/a-closer-look-at-the-dpdp-rules-2025)), and penalties for weak security safeguards reach ₹250 crore ([PIB explainer](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf)). Billing must handle two tax treatments, because healthcare services by a clinical establishment are GST-exempt while medicines sold to outpatients are taxable goods, mostly at 5% ([Patron Accounting](https://www.patronaccounting.com/blog/healthcare-gst-exempt-vs-taxable), [PIB](https://pib.gov.in/FactsheetDetails.aspx?Id=149278)), and a Schedule H1 register must be kept for three years ([NHSRC](https://www.nhsrcindia.org/sites/default/files/2021-07/Attachment%20A%2C%20Schedule%20H1%20register%20and%20NDPS%20Forms.pdf)). Tamil Nadu regulates clinics under its own 1997 Act, not the central one ([Wikipedia](https://en.wikipedia.org/wiki/Clinical_Establishments_(Registration_and_Regulation)_Act,_2010)); its fees and record-retention rules were not retrieved and should be confirmed locally. The ABDM incentive scheme pays only above 100 transactions a month ([NHA corrigendum](https://abdm.gov.in:8081/uploads/Corrigendum_to_Digital_Health_Incentive_Scheme_vf_e4f1ca0b19.pdf)) and is evidenced only to September 2026, so it is a bonus and not a selection criterion.

## The website books through Eka's API and takes payment through its own Razorpay

The website should treat the clinic software as the single record of schedules, patients and bills. With Eka Care this is confirmed as feasible: the developer documentation repository and its OpenAPI files, read in full on 18 December 2026, document slot availability, appointment creation, cancellation, rescheduling and webhooks ([Eka API spec](https://github.com/eka-care/eka-docs/blob/main/api-reference/doc-tool/doc-tool.yaml), [Get slots](https://github.com/eka-care/eka-docs/blob/main/api-sdk/emr/appointment-api/get-slots.mdx), [Book appointment](https://github.com/eka-care/eka-docs/blob/main/api-sdk/emr/appointment-api/book-appointment-slot.mdx), [Webhooks](https://github.com/eka-care/eka-docs/blob/main/api-reference/doc-tool/post_webhooks/post_webhook.yaml)).

```
Eka Care API — confirmed from the public docs repository (18 Dec 2026)

Servers
  Production   https://api.eka.care
  Sandbox      https://api.dev.eka.care

Auth
  Create a client in the Eka Developer Console ("Manage API Credentials")
  to get client_id and client_secret, then obtain a token from
  /connect-auth/v1/account/login

Doctors and clinic (for the "Our doctors" pages)
  GET   /cdr/v1/doctor/                          list doctors
  GET   /dr/v1/doctor/{doctor_id}                doctor profile
  GET   /dr/v1/doctor/service/{doctor_id}        doctor's services
  GET   /dr/v1/business/entities                 clinic and doctor details
  GET   /dr/v1/business/clinic/{clinic_id}       clinic details

Slots
  GET   /dr/v1/slots
        required: doc_id, startTime, endTime (ISO, with Z)
        optional: cid, bookable_by=patient, mode=in-clinic|tele,
                  schedule_id, service_id, duration
        header:   time-zone (defaults to Asia/Kolkata)

Appointments
  POST  /dr/v1/appointment                       book a slot, returns 201
        body: appointment_details {start_time (epoch), end_time, mode},
              patient_details {name, mobile, gender, dob or age},
              token, partner_appointment_id, partner_meta, notes
  GET   /dr/v1/appointment/{id}                  appointment details
  GET   /dr/v1/appointment                       appointments by date
  PUT   /dr/v1/appointment/{id}/cancel           cancel
  PUT   /dr/v1/appointment/{id}/reschedule       reschedule

Patients
  GET   /dr/v1/business/patients/search?mobile=  find by phone
  POST  /dr/v1/patient                           add a patient

Payment (read-only)
  GET   /dr/v1/payment/transaction_status/{transaction_id}

Webhooks
  appointment.created
  appointment.updated
  appointment.statuschange
  receipt_payment.requested                      carries a checkout url
  receipt created / updated / deleted
  prescription created

Avoid
  GET /dr/v1/doctor/{doctor_id}/clinic/{clinic_id}/appointment/slot
  (marked legacy, to be deprecated)
```

The cancel and reschedule paths are written in the notes in shortened form, so check their exact spelling against the spec file before coding. The recommended flow is for the website's backend to list doctors, fetch slots with `bookable_by=patient`, take the advance through the clinic's own Razorpay checkout, confirm payment from Razorpay's server-side webhook, then call `POST /dr/v1/appointment` and store the returned id. Subscribing to the appointment webhooks keeps the site in step with changes made at the front desk, and Eka's `@eka-care/webhook-sdk` package verifies webhook signatures in Node ([npm](https://www.npmjs.com/package/@eka-care/webhook-sdk)). Call the REST endpoints directly: the `@eka-care/eka-care-core` package dates from a 2025 hackathon and still uses the legacy slot path ([npm](https://www.npmjs.com/package/@eka-care/eka-care-core)).

Payment is the one part Eka does not expose. The only payment endpoint is a read-only transaction status, and the booking request has no payment fields, so money taken on the website will not appear automatically as a paid receipt in Eka. The practical design is to pass the Razorpay payment id in `partner_meta` or `notes` and have the front desk reconcile it, unless Eka confirms another route. Razorpay's standard fee is 2% with no set-up charge, 2.36% with GST ([Razorpay](https://razorpay.com/blog/razorpay-payment-gateway-pricing-explained/)).

Four questions remain open and belong in the first email to Eka: whether API credentials and these endpoints are included in the Clinic Pro subscription or need a separate agreement, what rate limits or per-call fees apply, whether a normal clinic account can use the sandbox host, and whether the website can trigger Eka's payment link. No hosted appointment widget was found in the docs. If MocDoc is chosen instead, the same design applies once its API document is in hand; with Practo Ray the realistic integration is a widget or a link to the Practo profile ([RapidDev guide](https://www.rapidevelopers.com/lovable-integration/practo)). Where no API exists, the fallback is an enquiry form that sends the request to reception for manual booking, which works at launch volume and causes double bookings as the centre grows.

Sound practice for the booking flow, as engineering judgement: keep Eka and Razorpay keys on the server and never in the browser, hold a slot for a few minutes during payment, make booking creation idempotent so a retried payment cannot double-book, verify the patient's phone by OTP before showing any existing record, collect minimal data with a plain-language consent notice and an unticked checkbox, and publish privacy and refund policies. WhatsApp reminders for this centre come to roughly 2,100 utility messages a month, about ₹240–300 in Meta fees plus the provider's plan, or ₹2,000–3,500 a month in total (estimate). Google's free "Book Online" button on Search and Maps can send patients to the clinic's own booking page ([health.google](https://health.google/consumers/search/appointment-availability/register/)), which makes a well-built booking page a patient-acquisition asset.

## If the client still wants a custom build: what to cut and what to pay

The honest position to put to the client is that a fairly negotiated custom build still costs about three to four times the recommended subscription over five years and carries the ABDM, security and key-person burden. If the client prefers ownership regardless, the counter-offer below brings Quote A toward the market. The counter figures are my judgement, anchored on the benchmarks cited above; they are not sourced prices.

| Quote A line | Quoted | Counter-offer | Basis |
|---|---|---|---|
| Core system | ₹13.25 lakh | ₹6–8 lakh, with billing and GST invoicing added to scope | Top of the ₹3–8 lakh vendor-published band for a one-time small-facility build |
| Queue management and TV display | ₹3.5 lakh | ₹0.5–1.0 lakh, or drop and buy off the shelf | Ready-made systems listed at ₹15,000–95,000 |
| WhatsApp integration | ₹1.75 lakh | ₹0.75–1.0 lakh | Template set-up and webhook wiring to a provider that charges ₹1,500–2,800 a month |
| Pharmacy and payment integration | ₹1.5 lakh | ₹1.0–1.5 lakh, only if it includes pharmacy stock with batch, expiry and H1 register | The quoted line covers integration to a pharmacy system the clinic does not have |
| Cloud set-up fee | ₹1 lakh | ₹0.25–0.5 lakh | No market benchmark found; a small stack is normally scripted |
| One-time total | ₹21 lakh | ₹8.5–12 lakh | Sum of the lines above |
| Monthly charge | ₹26,000 | ₹12,000–15,000 | Production cloud at actuals with invoices; development and pre-production switched off after go-live (saves ₹6,700 a month); one retainer covering application fixes and infrastructure |
| Year 1 | ₹24.1 lakh | ₹9.9–13.8 lakh | |
| 5 years | ₹36.6 lakh | ₹15.7–21 lakh | |

A script the client can use with Quote A's supplier: "Thank you for the proposal. For a centre of 15–20 patients a day we have subscription quotes at about ₹1 lakh a year that include queue, WhatsApp and ABDM. To consider a custom build we need the following. First, a one-time price in the ₹8.5–12 lakh range, with billing and GST invoicing and pharmacy stock in scope. Second, the queue and WhatsApp modules repriced against off-the-shelf alternatives, or removed. Third, cloud billed at actual cost with the invoices shared, no development or pre-production charges after go-live, and a single monthly retainer of ₹12,000–15,000 that covers application fixes as well as infrastructure. Fourth, written terms on source-code and IP ownership, ABDM scope and who pays for certification, data location in India, uptime, a 90-day warranty, and a delivery timeline with milestones. Fifth, two live clinical deployments we can call." One vendor guide says quoted and finally paid prices for hospital software in India typically differ by 25–40% ([OneCity](https://onecity.co.in/blog/hospital-management-software-cost-india/), a secondary citation), so both quotes should be treated as opening positions.

For Quote B the price needs no cutting; the scope needs completing. Ask for a revised quote that adds consultation records and e-prescription, lab reports, queue and TV display, WhatsApp automation and a payment gateway, which at the team's own per-module level of ₹25,000–1,00,000 adds roughly ₹3–6 lakh, for a one-time total near ₹9–12 lakh (estimate). Also require written answers on India data location, backups exported to storage the clinic owns, and a named substitute engineer. A third route gives ownership without a build: Marley Health is open source, so the client would own the database, provided someone accepts the support liability.

### Contract checklist for whichever route is chosen

| Clause | What to require | Applies to |
|---|---|---|
| Price | Year-one and renewal totals in writing: set-up, training, migration, per-doctor and per-staff fees, add-ons, GST, and a cap on renewal increases | All |
| Licences | Whether visiting and part-time consultants each need a full licence, and the price of each licence beyond those included | SaaS |
| Data ownership and export | Complete export of patients, visits, prescriptions and bills in open formats (CSV or SQL plus files) on demand and at exit, at no charge; retention period after termination | All |
| Data location and protection | India-region hosting in writing; a data-processing agreement covering security safeguards, audit logs kept at least a year, and breach notice to the clinic within a fixed number of hours | All |
| ABDM and NABH | Current NHA certificate showing M1, M2 and M3; NABH certificate number and validity; help with facility and doctor registry enrolment | All |
| API access | Documentation, sandbox, slot and appointment endpoints, webhooks, rate limits and any charge, all named in the order form | SaaS |
| Service levels | Uptime target, support hours, response and fix times by severity, a named account manager, on-site training in Chennai | All |
| Intellectual property | Written assignment of all project-specific code, designs and documentation on payment of each milestone, with a perpetual licence to background code and a list of open-source components; Indian law has no automatic work-for-hire rule ([Jurigram](https://jurigram.com/blog/corporate-law/software-development-agreement-with-an-indian-company-key-clauses-for-us-firms)) | Custom |
| Repository and accounts | Code in a repository the clinic owns from day one; cloud account and domain in the clinic's name; build and infrastructure scripts handed over at each milestone | Custom |
| Acceptance and payment | Measurable acceptance criteria per module, a defined acceptance period, milestone payments released on written acceptance ([Rest The Case](https://restthecase.com/knowledge-bank/business-and-compliance/software-development-agreement-key-clauses)) | Custom |
| Warranty and maintenance | At least 90 days of free defect fixes after go-live, separate from a paid maintenance agreement with a monthly cap and a rate card for changes | Custom |
| Cloud costs | Billed at actuals with invoices; no development or pre-production charges after go-live | Custom |
| Exit | 30–60 days of handover support at a pre-agreed rate; termination rights | All |

This is not legal advice, and Indian counsel should review the final contract.

### Questions to put to every vendor in the demo

| Area | Ask for |
|---|---|
| Queue | Live demonstration of token issue, room-wise calling and the TV display |
| Consultants | Revenue-share and payout reports per consultant; room-wise scheduling across floors |
| Billing | Exempt bill for consultations and GST invoice for pharmacy; package billing |
| Pharmacy | Batch and expiry tracking, reorder alerts, Schedule H1 register |
| Lab | Which lab chains have a working two-way interface, and how outsourced reports reach the patient record |
| WhatsApp | Whether it is the official Business API on the clinic's own number, which provider, the monthly fee, and who pays Meta's per-message charge |
| Payments | Whether the clinic's own Razorpay account can be used, and how a website payment is recorded against the appointment |
| References | Two or three multi-specialty outpatient customers in Chennai to call |
| Growth | Cost and process of adding inpatient modules later |

## A 30-day plan from quotes on the table to a system in use

| Days | Client | Web developer |
|---|---|---|
| 1–5 | Pause both custom quotes without rejecting them. Fix the facts that drive price: number of consultants who need logins, whether pharmacy and lab are in-house from opening. Request written quotes from Eka Care and MocDoc, and one from Practo for price leverage | Create an Eka developer client and test the slots and appointment endpoints on the sandbox; email Eka the four open API questions; ask MocDoc for its API document |
| 6–12 | Sit through demos using the question table as a scoring sheet. Call the reference customers. Collect ABDM and NABH certificates | Build a booking prototype against whichever API is available; open the clinic's Razorpay account and start its verification; choose a WhatsApp provider |
| 13–20 | Run a real-workflow trial at the front desk with the leading product, inside Eka's two-week refund window if Eka leads. Have reception, one consultant and the pharmacist each try a full patient journey | Wire payment confirmation and appointment webhooks; add consent notice, privacy and refund pages; test double-booking and failed-payment cases |
| 21–30 | Choose. Negotiate against the contract checklist and sign. Register the facility and doctors on the ABDM registries with the vendor's help. Train staff and load doctor schedules, fees and pharmacy stock | Launch the booking page, connect Google's "Book Online" button, and run a dry day with test patients before opening |

If Eka answers no on API access for ordinary customers, switch the lead to MocDoc at day 5 and keep the same plan. If the client insists on custom, use days 1–12 for the counter-offer and still run one SaaS trial in parallel so the comparison is real.

## Conclusion

The decision turns less on which vendor is best than on which costs the client is willing to own. A subscription puts hosting, security, ABDM certification and data-protection upkeep on a vendor that spreads them across thousands of clinics; a custom build puts all of them on a centre of 15–20 patients a day, which is why even a well-negotiated build lands at three to four times the subscription. The research changed one thing materially since the first pass: Eka's slot and booking endpoints are now confirmed, so the website plan no longer depends on an unanswered question about whether the API exists, only on whether Clinic Pro customers get access to it.

For the web developer, the valuable work is the layer the vendors do not supply: a fast, branded booking and payment experience, Google booking and WhatsApp journeys, all writing into a system someone else maintains and secures. That scope is deliverable in weeks, and it keeps the client free to change vendors provided the contract guarantees data export. The main residual uncertainty is price. Every vendor figure here is indicative until it arrives as a written quote, and the licence count for visiting consultants is the number most likely to move it.
