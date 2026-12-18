# Live verification (18 Dec 2026): pricing, website-integration APIs and product quality of the shortlisted clinic software

Method note for the writer. Research date 18 Dec 2026. Direct fetches of vendor and regulator hosts (eka.care, developer.eka.care, mocdoc.com, healthray.com, clinicea.com, practo.com, abdm.gov.in, nabh.co, play.google.com, techjockey.com, frappe.io) were again refused by the session's network allowlist, so NO vendor pricing page, Play Store page, ABDM page or NABH page was read in full. What WAS read in full, first-hand:

- Eka Care's public developer-docs source repository `github.com/eka-care/eka-docs` (cloned at commit f01be1d, committed 18 Dec 2026 10:02 IST), including its OpenAPI spec files.
- Eka Care's published SDK packages on npm (`@eka-care/eka-care-core` 0.2.2) and PyPI (`ekacare` 0.1.3), downloaded and inspected.

Every figure below is labelled either **CONFIRMED (source read)** or **SNIPPET / THIRD-PARTY** (search-result summary of the cited page; not read in full). Nothing on price is better than SNIPPET grade. Treat all prices as indicative until a written quote is in hand.

## 1. Current price for a 5-doctor + ~6 staff OPD centre (setup fee, GST, add-ons)

### Takeaway
No vendor price could be read first-hand; on search-snippet evidence the published prices are Eka Clinic Pro Rs 1,00,000/yr + 18% GST (5 doctors, 15 staff), Healthray Rs 36,000/yr per care centre (up to 10 users, labelling inconsistent), eSushrut@Clinic Rs 499/month list (Rs 299 after NHA subsidy) for 5 users plus Rs 50 per extra user, and Clinicea USD 59/69/89 per practitioner per month. MocDoc, Practo Ray and Insta by Practo do not publish prices; Marley Health is free software whose cost is hosting plus an implementer.

### Cited Findings
- Eka Care, SNIPPET of official page: Clinic Pro listed at Rs 1,25,000 struck through to Rs 1,00,000 per year, for 5 doctors and 15 staff; all prices exclusive of 18% GST; Clinic Pro is yearly billing only; Eka Doc Plus from Rs 16,999 (struck from Rs 19,999) — [Eka plan pricing](https://www.eka.care/practice-management/plan-pricing)
- Eka Care add-ons, SNIPPET: the pricing page lists queue management for online and walk-in patients, schedule management with WhatsApp integration, and doctor- and clinic-wise analytics; in-clinic pharmacy (linked to "e-vital") and lab integration are described as add-ons — [Eka plan pricing](https://www.eka.care/practice-management/plan-pricing); [Eka add-ons guide](https://www.eka.care/services/one-platform-for-clinic-management-a-simple-guide-to-eka-care-add-ons)
- Eka pharmacy add-on price is NOT settled. This run's search found no add-on price on the official page; TrustRadius shows a separate "Pro + Pharmacy" tier at Rs 21,999/yr (third-party, unclear whether it applies to Clinic Pro). The earlier notes' Rs 10,999/yr figure came from a snippet and was not reproduced — [TrustRadius](https://www.trustradius.com/products/eka-care/pricing)
- Eka billing basis conflict, THIRD-PARTY: a competitor comparison says Eka is generally billed per doctor, while the official page presents Clinic Pro as a flat 5-doctor plan; another competitor page says storage, WhatsApp, website and forms are paid add-ons without prices — [CuraVerto](https://curaverto.com/compare/ekacare); [MedAppz](https://medappz.com/compare/eka-care)
- Healthray, SNIPPET of official page: all plans billed annually per care centre; entry "Starter" plan Rs 36,000 / year / per care centre for clinic management with EHR, up to 10 users; the same entry is also labelled "per month/user, billed annually" (inconsistent); higher tier on quote; charges subject to annual revision for inflation; "Start Free Trial" button shown — [Healthray pricing](https://healthray.com/pricing/)
- Healthray, THIRD-PARTY: a May 2026 snapshot describes pricing as sales-led with no advertised free tier; Software Advice shows a "starting price 100" with unclear unit — [xpay snapshot](https://www.xpay.sh/saas-pricing/healthray/); [Software Advice](https://www.softwareadvice.com/hospital-management/healthray-profile)
- MocDoc, THIRD-PARTY: no published rupee price (quote-only behind a demo form); Techjockey lists the clinic system at Rs 15,000 excluding GST (period/unit not stated) and the HMS from Rs 3,00,000 excluding GST; ITQlick/Crozdesk "from $50/month" figures are estimates — [Patient Square](https://patientsquare.com/in/blog/mocdoc-pricing-india/); [Techjockey CMS](https://www.techjockey.com/detail/mocdoc-clinic-management-system); [Techjockey HMS](https://www.techjockey.com/detail/mocdoc-hospital-management-system); [ITQlick](https://www.itqlick.com/mocdoc-hms)
- Practo Ray, THIRD-PARTY: Practo has not published pricing (G2, SpotSaaS); Techjockey shows an India starting price of Rs 1,499 with "8000 free SMS and 20 GB storage"; Capterra regional pages show about USD 15/month per clinic or per user (conflicting basis) — [G2](https://www.g2.com/products/ray-by-practo/pricing); [Techjockey](https://www.techjockey.com/detail/practo-ray); [Capterra](https://www.capterra.com/p/167778/Ray/)
- Clinicea, SNIPPET of official page: three tiers at USD 59, 69 and 89 per practitioner per month; the USD 69 tier includes turning the website into a booking tool. THIRD-PARTY: Techjockey and SaaSTrac list an India starting price of Rs 1,999 with no stated basis — [Clinicea pricing](https://clinicea.com/pricing); [Techjockey](https://www.techjockey.com/detail/clinicea-clinic-medical-management-software)
- eSushrut@Clinic, THIRD-PARTY press (consistent across outlets): launched 29 June 2026; list price Rs 499/month for up to five users; Rs 200 NHA subsidy brings it to Rs 299/month; free for the first three months; Rs 50 per additional user per month; NHA bears cloud hosting cost; only HPR-registered doctors can use it; 800+ facilities onboarded per the Ministry — [Digital Health News](https://www.digitalhealthnews.com/govt-launches-e-sushrut-clinic-hmis-for-small-healthcare-facilities-at-inr-299-month); [PIB](https://pib.gov.in/PressReleasePage.aspx?PRID=2278996); [Medical Dialogues](https://medicaldialogues.in/news/health/hospital-diagnostics/centre-launches-cloud-based-hmis-for-small-healthcare-facilities-173885)
- Marley Health, SNIPPET: listed as "Free" on the Frappe Cloud marketplace, licence GNU GPL v3 — [Frappe Cloud marketplace](https://cloud.frappe.io/marketplace/apps/marley_health)
- Frappe Cloud hosting, SNIPPET: Mumbai VM plans about USD 20/month (1 vCPU, 4 GB), USD 40 (2 vCPU, 8 GB), USD 80 (4 vCPU, 16 GB), prices verified by Frappe on 24 Nov 2026, local taxes extra; the USD 5/month Tiny site plan was closed to new customers on 1 Dec 2026 — [Frappe price comparison](https://docs.frappe.io/cloud/new/servers/price-comparison); [Frappe blog](https://frappe.io/blog/frappe-cloud/an-update-on-frappe-cloud-5-month-plan)

### Inferences
All arithmetic below is mine, built on SNIPPET-grade inputs. Year-1 software subscription only, for 5 doctors + 6 staff (11 logins):

| Product | Basis used | Ex-GST per year | With 18% GST | Caveat |
|---|---|---|---|---|
| Eka Clinic Pro | flat plan, 5 doctors + 15 staff | Rs 1,00,000 | Rs 1,18,000 | Pharmacy add-on extra (Rs 10,999 to 21,999, unsettled); WhatsApp/storage may be extra; a 6th doctor's cost is unknown |
| Healthray Starter | per care centre, up to 10 users | Rs 36,000 | Rs 42,480 | 11 logins exceeds the 10-user cap; label conflict could mean the real basis is per user |
| eSushrut@Clinic | Rs 499 + 6 x Rs 50 = Rs 799/month list; Rs 599/month if subsidy applies | Rs 9,588 list / Rs 7,188 subsidised | GST treatment not found | First 3 months free; no evidence of pharmacy/lab/queue depth |
| Clinicea | 5 practitioners x USD 69 or 89 x 12 | USD 4,140 to 5,340 | n/a | Roughly Rs 3.5 to 4.8 lakh at Rs 85-90 per USD (my assumed rate); staff logins appear not to be charged, unconfirmed |
| MocDoc | quote only | unknown | unknown | Only anchor is Techjockey's Rs 15,000 with no unit |
| Practo Ray | quote only | unknown | unknown | Only anchor is Techjockey's Rs 1,499 with no unit |
| Marley Health | free licence + Frappe Cloud Mumbai VM USD 20-40/month | about USD 240-480 hosting | taxes extra | Real cost is the implementation partner and ongoing support, not priced anywhere |

- If "5+ consultants" means more than five named doctors, Eka's flat 5-licence plan and Clinicea's per-practitioner price are the two most exposed to the licence count. Ask each vendor in writing how visiting/part-time consultants are licensed.
- The client's two received quotes (in client_quotes_received.md) should be compared against the Rs 0.4 to 1.2 lakh/year band that the published SaaS prices imply for an OPD-only centre.

### Gaps
- No pricing page was read first-hand. Hosts that need to be allowed to close this: eka.care, healthray.com, clinicea.com, mocdoc.com, practo.com, techjockey.com.
- Setup/onboarding fee, data-migration fee: not published by any vendor in any source found.
- Insta by Practo price: nothing found this run (earlier note had one unconfirmed blog figure of about Rs 25,000/month).
- Price of add-ons specifically requested (WhatsApp message credits, queue/TV display, lab module): no rupee figure found for any vendor.
- Marley Health implementation-partner pricing: not found.
- GST treatment of eSushrut@Clinic subscription: not found.

## 2. Eka Care developer platform: can an external website fetch slots, create an appointment, take payment?

### Takeaway
CONFIRMED from Eka's own docs source and SDK code: an external backend can (a) fetch slot availability and (b) create, reschedule and cancel appointments through documented REST endpoints, and receive webhooks. (c) Payment is only partly exposed: there is a read-only transaction-status endpoint and a "payment link requested" webhook that hands over a checkout URL, but no documented endpoint for the website to create a payment order, so the website should run its own Razorpay/UPI checkout or use Eka's payment link.

### Cited Findings
All items in this section are CONFIRMED (source read) from the docs repository or the published packages.

- Servers: production `https://api.eka.care`, stage/sandbox `https://api.dev.eka.care` — [doc-tool.yaml](https://github.com/eka-care/eka-docs/blob/main/api-reference/doc-tool/doc-tool.yaml)
- (a) Slots: `GET /dr/v1/slots` ("Get Slots"), required query keys `doc_id`, `startTime`, `endTime` (ISO with Z); optional `cid` (clinic), `bookable_by` (`patient`, `front_desk`, `ipd`), `schedule_id`, `service_id`, `mode` (`in-clinic` or `tele`), `duration`; header `time-zone` defaults to Asia/Kolkata — [get-slots.mdx](https://github.com/eka-care/eka-docs/blob/main/api-sdk/emr/appointment-api/get-slots.mdx)
- The older `GET /dr/v1/doctor/{doctor_id}/clinic/{clinic_id}/appointment/slot` is marked "Legacy. Will be deprecated soon"; the npm core SDK's `getSlotsForDoctor` still calls this legacy path — [get-appointment-slots.mdx](https://github.com/eka-care/eka-docs/blob/main/api-sdk/emr/appointment-api/get-appointment-slots.mdx); [@eka-care/eka-care-core](https://www.npmjs.com/package/@eka-care/eka-care-core)
- (b) Create: `POST /dr/v1/appointment` ("Book Appointment Slot"), described as booking a slot from those returned by the slots API. Body fields: `appointment_details` (`start_time` epoch required, `end_time`, `mode` INCLINIC/PHONE/VIDEO, `custom_attributes`, `video_connect`), `patient_details` (name, mobile, gender, dob or age, address), `token` ("a unique number given to each patient to indicate their position in the queue"), `partner_appointment_id`, `partner_meta`, `display_meta`, `notes`. Returns 201 — [doc-tool.yaml](https://github.com/eka-care/eka-docs/blob/main/api-reference/doc-tool/doc-tool.yaml); [book-appointment-slot.mdx](https://github.com/eka-care/eka-docs/blob/main/api-sdk/emr/appointment-api/book-appointment-slot.mdx)
- Other appointment endpoints in the same spec: `GET /dr/v1/appointment` (by date), `GET /dr/v1/appointment/{id}`, `PATCH /dr/v1/appointment/{id}` and `PATCH /dr/v2/appointment/{id}`, `PUT .../cancel`, `PUT .../reschedule`, `POST .../complete`, `POST .../parked`, `POST .../change-status` (no-show), `PUT .../follow-up/confirm`, `GET /dr/v1/appointment/patient/{patient_id}`; schedule management `POST /schedule`, `PATCH/DELETE /schedule/{scheduleId}`, `GET /schedule/resolved`; services `GET /schedule/service-conf/{entityId}` — [doc-tool.yaml](https://github.com/eka-care/eka-docs/blob/main/api-reference/doc-tool/doc-tool.yaml)
- Doctor/clinic directory for the website's "our doctors" page: `GET /dr/v1/business/entities` (clinic and doctor details), `GET /cdr/v1/doctor/` (list doctors), `GET /dr/v1/doctor/{doctor_id}` (profile), `GET /dr/v1/doctor/service/{doctor_id}` (services), `GET /dr/v1/business/clinic/{clinic_id}` — [doc-tool.yaml](https://github.com/eka-care/eka-docs/blob/main/api-reference/doc-tool/doc-tool.yaml)
- Patients: `POST /dr/v1/patient` (add to directory), `GET/PATCH /dr/v1/patient/{patient_id}`, `GET /dr/v1/business/patients/search?mobile=`; prescriptions `GET /dr/v1/prescription/{prescription_id}` — [doc-tool.yaml](https://github.com/eka-care/eka-docs/blob/main/api-reference/doc-tool/doc-tool.yaml)
- (c) Payment: the only payment endpoint is `GET /dr/v1/payment/transaction_status/{transaction_id}` (returns amount, payment_gateway e.g. "Ezetap", payment_mode e.g. "UPI", payment_status, RRN). The payments concept page says Core EMR is "gateway-agnostic" and "records payment outcomes while actual processing may be handled by external payment gateways" — [payment-api.yml](https://github.com/eka-care/eka-docs/blob/main/api-reference/doc-tool/payment-api/payment-api.yml); [payments.mdx](https://github.com/eka-care/eka-docs/blob/main/docs/billing/payments.mdx)
- Payment-link webhook: event `receipt_payment.requested` fires when a payment link is requested against an appointment and carries `appointment_id`, `doctor_id`, `patient_id`, `net_amount` and a checkout `url` to share with the patient. A "Receipt Events" webhook fires when a receipt is created/updated/deleted — [post_webhook.yaml](https://github.com/eka-care/eka-docs/blob/main/api-reference/doc-tool/post_webhooks/post_webhook.yaml)
- Other webhooks documented: `appointment.created`, `appointment.updated`, `appointment.statuschange`, prescription created and "Send Rx" communication, Google-review request (automatic and manual), consent form, instant appointment and follow-up reminders, `appointment.tele.dr_joined`, vaccination reminder, IPD admission events — [post_webhook.yaml](https://github.com/eka-care/eka-docs/blob/main/api-reference/doc-tool/post_webhooks/post_webhook.yaml)
- Access model: sign up for an Eka workspace, then create a client in the Eka Developer Console under "Manage API Credentials" to get `client_id` and `client_secret`; token via `/connect-auth/v1/account/login`; another workspace can be accessed with a "Sharing Key" issued by that workspace's owner from the Hub — [auth getting-started.mdx](https://github.com/eka-care/eka-docs/blob/main/api-sdk/auth/getting-started.mdx); [ekacare on PyPI](https://pypi.org/project/ekacare/)
- SDK status: `@eka-care/eka-care-core` 0.2.2 (published 1 July 2025, README says "Built for Ekathon", the Eka hackathon) exposes `appointments.getSlotsForDoctor`, `bookAppointmentSlotForDoctor`, `getAllAppointmentsByDate`, `getAppointmentDetailsById`, `parkAppointment`, `completeAppointment`, `cancelAppointment` and patient add/search/get; it must run server-side or behind an auth proxy because it needs `client_secret` and `api_key` — [@eka-care/eka-care-core](https://www.npmjs.com/package/@eka-care/eka-care-core)
- `@eka-care/webhook-sdk` 1.0.7 (June 2026) verifies webhook signatures and processes appointment events in Node; Python `ekacare` 0.1.3 (18 Dec 2025) only covers get-appointment, get-clinic/doctor, get-patient, webhooks, records and ABDM, not slot fetch or booking — [@eka-care/webhook-sdk](https://www.npmjs.com/package/@eka-care/webhook-sdk); [ekacare on PyPI](https://pypi.org/project/ekacare/)
- Activity signal: the Eka GitHub organisation has 72 public repositories; the docs repo and several SDKs were pushed in the week of 15-18 Dec 2026; Eka also publishes an MCP server (`eka_mcp_server`, `eka-mcp-sdk`) — [eka-care on GitHub](https://github.com/eka-care)

### Inferences
- Recommended website flow on Eka: backend lists doctors (`/cdr/v1/doctor/`), fetches `GET /dr/v1/slots?bookable_by=patient`, takes the advance through the site's own Razorpay/UPI checkout, then calls `POST /dr/v1/appointment` and stores the returned id; subscribe to `appointment.updated`/`statuschange` webhooks to keep the site in step with front-desk changes. Call the REST endpoints directly rather than depending on the hackathon-era core SDK, which still uses the legacy slot path.
- Because the booking request has no payment fields, a payment taken on the website will not automatically appear as a paid receipt in Eka; the reference would have to travel in `partner_meta`/`notes` and be reconciled by the front desk, unless Eka confirms another route. This is the main open design question.
- The earlier research gap ("no evidence of a create-appointment/slot API") is closed: both exist and are documented.

### Gaps
- Whether API credentials and these endpoints are included in the Clinic Pro subscription or need a separate partner/commercial agreement, and any rate limits or per-call fees: not stated in the docs read. Must be asked of Eka in writing.
- The docs contain an unresolved internal TODO about whether a console client works against the sandbox host, so sandbox access for a normal clinic account is unconfirmed.
- No endpoint found for creating a payment order/link from outside; whether the website can trigger Eka's payment link by API is unknown.
- No hosted booking widget/iframe for appointments was found in the docs repo (the embeddable widgets published are for MedAssist chat, medical records and ABHA).

## 3. MocDoc, Practo, Healthray, Clinicea: public API docs, booking widget/embed, webhooks

### Takeaway
After Eka, Clinicea is the only other vendor with publicly documented booking APIs and webhooks (help-centre articles, Postman collection, base URL api.clinicea.com/api/v3); MocDoc claims public APIs but no documentation surfaced; Practo's API is partner-only and its website option is a booking widget; nothing verifiable was found for Healthray.

### Cited Findings
- Clinicea, SNIPPET of vendor help centre: the API covers patient creation and lookup, service and slot availability, appointment booking, rescheduling and cancelling, provider and schedule access, appointment history and billing data; a Postman collection and Swagger reference are published; base URL `https://api.clinicea.com/api/v3`; access needs an admin login and an API key from organisation settings — [Clinicea API FAQ](https://help.clinicea.com/en/article/clinicea-api-faq-for-online-booking-appointment-integration-196weec/); [Clinicea API & Integrations](https://help.clinicea.com/en/category/api-integrations-1yafzxw/); [Postman collection](https://documenter.gw.postman.com/view/metadata/2s8Z72WBqR)
- Clinicea webhooks, SNIPPET: a "Getting started with webhooks" article says actions can be triggered and data sent to a target URL when operations occur, with appointment creation as the test trigger; article last updated 5 Dec 2024 — [Clinicea webhooks](https://help.clinicea.com/en/article/getting-started-with-webhooks-1sq4sw8/)
- Clinicea website booking, SNIPPET: the USD 69 tier includes turning the clinic website into a booking tool — [Clinicea pricing](https://clinicea.com/pricing)
- Practo, THIRD-PARTY (integration-agency guides, not Practo): Practo's API is not a self-serve public developer API but a partner programme API for businesses enrolled with Practo Ray; endpoints are not publicly documented; one directory states Ray "does not provide API" — [RapidDev guide](https://www.rapidevelopers.com/lovable-integration/practo); [FitGap](https://us.fitgap.com/products/ray-by-practo)
- Practo widget, SNIPPET: a WordPress plugin readme describes a "Practo Instant Appointment Booking Widget for your website"; current status not verified — [Practo WP plugin readme](https://cdn.jsdelivr.net/wp/practo/trunk/readme.txt)
- MocDoc, SNIPPET (from earlier notes, not re-verified this run): MocDoc states it provides "comprehensive Public APIs" for third-party software and client websites and uses Mirth Connect — [MocDoc external integration](https://mocdoc.com/util/external-integration)
- Healthray, THIRD-PARTY: listing sites include "API" in the feature list with no detail — [Capterra](https://www.capterra.com/p/10014971/Healthray/)

### Inferences
- Integration ranking for a custom website, on evidence strength: Eka (spec read first-hand) > Clinicea (vendor help docs, snippet) > MocDoc (one-line vendor claim) > Practo (partner-only, widget) > Healthray (nothing).
- With Practo the realistic integration is a widget or a link to the Practo profile, not a native booking flow in the client's site.
- No npm or PyPI SDK packages were found for MocDoc, Practo Ray, Healthray or Clinicea in the registry searches run for Eka; I did not search each by name, so this is weak evidence.

### Gaps
- MocDoc API documentation, auth model, webhook support and whether API access costs extra: not found. Needs a direct request for the API document.
- Healthray: no API docs, widget or webhook information found.
- Clinicea: whether API access is restricted to the top (USD 89) tier, as the earlier notes recorded, was not re-verified.
- Insta by Practo and eSushrut@Clinic: no API or widget information found. Marley Health inherits the Frappe framework's REST API (as far as I know; not verified this run).

## 4. Feature support matrix (queue/TV display, WhatsApp, payment links, pharmacy, LIS, specialty EMR, consultant payout)

### Takeaway
MocDoc has the broadest set of vendor-stated features for this centre (token display, WhatsApp reminders, batch/expiry pharmacy, GST invoices, LIS with report delivery); Eka covers queue, WhatsApp, online payments and analytics with pharmacy and lab as add-ons; consultant revenue-share/payout reporting and a TV token display were not confirmed for anyone except MocDoc's token display claim.

### Cited Findings
- MocDoc token/queue, SNIPPET of vendor city pages: "automates queue management with real-time token display for OPD and diagnostic departments"; smart queue management and token system in the clinic software — [MocDoc Panipat page](https://mocdoc.com/india/hr/hospital-management-software-panipat); [MocDoc Visakhapatnam page](https://mocdoc.com/india/ap/hms-software-visakhapatnam)
- MocDoc WhatsApp, SNIPPET: integrated SMS and WhatsApp reminders for appointment confirmations, lab report notifications and follow-ups — [MocDoc Chennai page](https://mocdoc.com/india/tn/cloud-hms-chennai)
- MocDoc pharmacy/GST/LIS, SNIPPET: pharmacy module tracks expiry dates, manages batches, reorder levels and stock alerts; billing is GST-ready with GST-compliant invoices; LIS covers sample collection to report generation and delivery, with NABL-oriented features — [MocDoc Mumbai page](https://mocdoc.com/india/mh/hospital-software-mumbai)
- MocDoc payments, SNIPPET: telemedicine lets doctors collect payments online; no gateway named — [MocDoc Nellore page](https://mocdoc.com/india/ap/hospital-management-system-nellore)
- Eka, SNIPPET: queue management for online bookings and walk-ins; schedule management with WhatsApp integration; doctor- and clinic-wise analytics; reports of appointments and revenue; a payments gateway that collects online and tracks dues; in-clinic pharmacy (stock and patient billing, via e-vital) and lab integration as add-ons — [Eka plan pricing](https://www.eka.care/practice-management/plan-pricing); [Eka for doctors](https://www.eka.care/s/for-doctors); [Eka add-ons](https://info.eka.care/services/stop-the-app-switching-one-clinic-management-software-time-saved-daily)
- Eka, CONFIRMED (docs source read): the booking API carries a queue `token` number; payment-link (`receipt_payment.requested`) and receipt webhooks exist; transaction status shows gateway "Ezetap" and mode "UPI" as examples; a Google-review request event exists; the same platform now has IPD, bed, rate-plan and in-house pharmacy ("Dawakhana", eVital billing config) APIs — [doc-tool.yaml](https://github.com/eka-care/eka-docs/blob/main/api-reference/doc-tool/doc-tool.yaml); [post_webhook.yaml](https://github.com/eka-care/eka-docs/blob/main/api-reference/doc-tool/post_webhooks/post_webhook.yaml)
- Healthray, SNIPPET of vendor FAQ/blog: modules include registration, appointments, billing, EMR, pharmacy (stock tracking, expiry alerts, billing), lab (sample tracking, test management, diagnostic integration), insurance and analytics; appointment reminders — [Healthray CMS FAQ](https://healthray.com/?p=74969); [Healthray clinic software](https://healthray.com/clinic-management-software/)
- Practo Ray, THIRD-PARTY: plan descriptions list advanced calendar, professional billing, patient charting and unlimited appointment SMS — [SpotSaaS](https://www.spotsaas.com/product/ray-by-practo/pricing)
- eSushrut@Clinic, THIRD-PARTY press: patient care, records, telemedicine, ABHA lookup, Scan & Share, CDSS and speech-to-text; described as a lighter version of the e-Sushrut HMIS — [Medical Dialogues](https://medicaldialogues.in/news/health/hospital-diagnostics/centre-launches-cloud-based-hmis-for-small-healthcare-facilities-173885)

### Inferences
Matrix. Y = vendor-stated (snippet), Y* = confirmed in source read, add-on = paid extra, ? = no evidence found (not the same as "no").

| Capability | Eka Clinic Pro | MocDoc | Practo Ray | Healthray | Clinicea | eSushrut@Clinic | Marley Health |
|---|---|---|---|---|---|---|---|
| Token / queue | Y (token field Y*) | Y | ? | ? | ? | ? | ? |
| TV token display | ? | Y ("real-time token display") | ? | ? | ? | ? | ? |
| WhatsApp messages | Y (possibly paid add-on) | Y | ? (SMS stated) | ? | ? (earlier note: SMS/email only) | ? | ? |
| Online payment / payment link | Y (payment link webhook Y*) | Y (gateway unnamed) | Y (Ray payments, earlier note) | ? | Y (Razorpay, earlier note) | ? | ? |
| Pharmacy with batch/expiry | add-on (eVital) | Y | inventory only (earlier note) | Y (expiry alerts) | ? | ? | ? |
| GST invoices | ? | Y | ? | ? | ? | ? | ? |
| LIS with report delivery | add-on (lab integration) | Y | ? | Y (sample tracking) | ? | ? | ? |
| Specialty EMR templates | Y (earlier note) | ? | ? | ? | ? | ? | ? |
| Consultant revenue-share / payout | ? (doctor-wise analytics only) | ? | ? | ? | ? | ? | ? |

- Doctor-wise revenue analytics (Eka) is not the same as a payout/settlement report with a share percentage per consultant. For a centre run on visiting consultants this is a must-demo item for every vendor.
- MocDoc is the only product with vendor statements covering pharmacy batch/expiry, GST invoicing, LIS and token display together, which matches a centre that will run its own pharmacy and lab from day one.

### Gaps
- Consultant revenue-share/payout reports: not evidenced for any vendor.
- TV display for Eka, Healthray, Practo, Clinicea: not evidenced.
- Whether WhatsApp is the official WhatsApp Business API with the clinic's own number, and who pays Meta's per-message fee: not stated by any vendor source found.
- Named payment gateway (Razorpay/UPI) for MocDoc, Healthray, Practo Ray: not found.
- All MocDoc and Healthray feature evidence is vendor marketing copy seen through snippets; none was tested or read in full.

## 5. ABDM integration and NABH clinic-software certification

### Takeaway
On snippets of the NHA sandbox integrator list, Eka Care (M1, M2, M3), Practo (M1, M2, M3), eSushrut (M1, M2, M3) and Healthray (M1, M2) appear; MocDoc and Clinicea did not appear in the excerpts retrieved. On NABH, MocDoc CMS and Eka Care both appear on nabh.co software listings, MocDoc with an Advanced clinic-management certificate number.

### Cited Findings
- ABDM, SNIPPET of NHA sandbox list: "Orbi Health Private Limited | Healthcare Solution Provider | 2023-05-19 | Eka-Care HMIS | M1,M2,M3"; CDAC Noida eSushrut M1, M2, M3 with production key Feb 2023 — [ABDM sandbox integrators](https://sandbox.abdm.gov.in/applications/Integrators/production_approved)
- ABDM, SNIPPET of NHA sandbox list (private category): Practo's main product M1, M2, M3 with production key 3 Apr 2023 (a separate Practo PHR entry shows no level); Healthray Technologies M1 and M2 with production key 20 Sep 2023 — [ABDM sandbox integrators, private](https://sandbox.abdm.gov.in/applications/Integrators/production_approved/private)
- MocDoc and Clinicea were not in the retrieved excerpts of that list; vendor blogs claim MocDoc ABDM support (marketing, not NHA record) — [ABDM sandbox integrators, private](https://sandbox.abdm.gov.in/applications/Integrators/production_approved/private)
- Marley Health, SNIPPET: Frappe Health supports ABHA number discovery, creation and verification; a Frappe event talk says the app added ABDM M2 and M3 compliance; no NHA listing found — [Marley ABDM docs](https://marley.frappe.cloud/docs/v14/user/manual/en/healthcare/abdm); [Frappeverse talk](https://frappe.io/frappeverse/talk/b8qebh2ith)
- Eka developer side, CONFIRMED (package/registry read): Eka publishes ABDM SDKs, including `@eka-care/abdm` ("ABDM M1 (ABHA) client for Node.js") and `@eka-care/abdm-dashboard` (HPR/HFR onboarding for new clinics and ABHA dashboard) — [@eka-care/abdm-dashboard](https://www.npmjs.com/package/@eka-care/abdm-dashboard); [@eka-care/abdm](https://www.npmjs.com/package/@eka-care/abdm)
- NABH, SNIPPET: MocDoc CMS (Yro Systems) is listed on nabh.co with certificate DH-CMS-A-2026-0002, described as ABDM-compliant; a market report says MocDoc and Eka Care received Advanced clinic management certificates in March and April 2026; an Eka Care listing page exists on nabh.co — [NABH MocDoc listing](https://nabh.co/software/mocdoc/); [NABH Eka Care listing](https://nabh.co/software/eka-care/); [Credence Research](https://www.credenceresearch.com/report/india-electronic-health-records-ehr-market)
- NABH, SNIPPET: other CMS listings include OneGlance (DH-CMS-A-2026-0006, Advanced with diabetes module) and MediXcel Clinic (valid 25 Mar 2026 to 25 Mar 2027); Healthray says on its own site that it is NABH-certified and listed on the NABH portal (vendor claim) — [NABH OneGlance](https://nabh.co/software/oneglance/); [NABH MediXcel Clinic](https://nabh.co/software/medixcel-clinic/); [Healthray](https://healthray.com/clinic-management-software/); full list at [NABH certified healthcare software](https://nabh.co/nabh-certified-healthcare-software/)

### Inferences
- Eka Care and MocDoc are the two shortlisted products with evidence of BOTH an ABDM footprint and an NABH clinic-management certificate, though MocDoc's ABDM milestone level is unverified and Eka's NABH certificate number/level was not seen.
- The sandbox list entries carry 2023 production-key dates. The earlier compliance notes flag a possible requirement to be live on ABDM v3 APIs, so each vendor should be asked for its current NHA certificate rather than relying on the 2023 entry.
- Healthray showing M1 and M2 only (no M3) means it could share records but not fetch them from other facilities, if the list is current.

### Gaps
- The NHA list and nabh.co pages were not read first-hand (hosts blocked); certificate validity dates for MocDoc and Eka were not seen.
- MocDoc's and Clinicea's ABDM milestone levels: not found. Insta by Practo: not checked separately from Practo.
- Healthray's NABH certificate number: not found (vendor claim only).
- Clinicea, Practo Ray, eSushrut@Clinic NABH CMS certification: no evidence found.

## 6. Google Play ratings and review counts

### Takeaway
Only two doctor-app ratings were recoverable, both from search snippets: Practo Pro 3.7 stars from about 7.6K reviews, and MocDoc 4.3 from 134 reviews; Eka's doctor app (EkaDoc) shows 50K+ downloads with no rating captured, and no Healthray or Clinicea Play listing surfaced.

### Cited Findings
- Practo Pro - For Doctors (com.practo.droid), SNIPPET: 3.7 stars, 7.63K reviews (another crawl 7.44K), 100K+ (1L+) downloads; App Store about 4.4 from about 5.3K ratings with complaints of crashes and support — [Google Play](https://play.google.com/store/apps/details?id=com.practo.droid&hl=en_IN); [App Store](https://apps.apple.com/in/app/practo-pro-for-doctors/id592116111)
- MocDoc (com.mocdocdrapps), SNIPPET: 4.3 average from 134 reviews, 10K+ downloads; MocDoc Patient Connect 3.7 from 22 reviews, 1K+ downloads — [Google Play MocDoc](https://play.google.com/store/apps/details?id=com.mocdocdrapps&hl=en_GB&gl=US); [ApkCombo](https://apkcombo.com/mocdoc/com.mocdocdrapps/)
- EkaDoc: EMR/EHR, EkaScribe, AI (eka.care.doctor), SNIPPET: 50K+ downloads; no star rating captured; AppBrain shows about 78 thousand installs with rating blank — [Google Play EkaDoc](https://play.google.com/store/apps/details?id=eka.care.doctor&hl=en_IN); [AppBrain](https://www.appbrain.com/app/ekadoc-emr-ehr-ekascribe-ai/eka.care.doctor)
- Eka Care patient app (eka.care), SNIPPET: 4.7 stars, 91.1K reviews, 10M+ downloads; this is the patient-side records app, not the clinic tool — [Google Play Eka Care](https://play.google.com/store/apps/details?id=eka.care&hl=en_IN)
- Practo patient app (com.practo.fabric), SNIPPET: about 4.5 stars, roughly 280K reviews, 10M+ downloads — [Google Play Practo](https://play.google.com/store/apps/details?id=com.practo.fabric&hl=en_IN)
- Healthray: no Play listing found; a single 5.0 review on GetApp — [GetApp](https://www.getapp.ca/software/2073697/healthray)

### Inferences
- Practo Pro has by far the largest review base and the weakest score (3.7); MocDoc's 4.3 rests on only 134 reviews. Neither is a strong quality signal by itself.
- These products are used mainly in a desktop browser at the front desk, so app-store scores reflect the doctors' mobile experience more than reception, billing or pharmacy workflows.

### Gaps
- Play Store pages were not read first-hand; counts are from crawls of unknown date and should be rechecked on a phone.
- EkaDoc star rating and review count: not captured. Healthray, Clinicea, Insta by Practo, eSushrut@Clinic and Marley Health doctor apps: no Play data found.

## 7. Data hosting location and data-export terms

### Takeaway
No vendor source read or retrieved states an India hosting region or export terms outright; the usable facts are that Eka runs on AWS and offers API read access to the clinic's own data, eSushrut@Clinic is hosted on government-funded cloud, and Marley Health on Frappe Cloud can be placed in the Mumbai region with full database ownership.

### Cited Findings
- Eka, SNIPPET: operated by Orbi Health Private Limited; security page says it does not rent or sell user data or use it for ad targeting; site claims "ABDM & HIPAA compliant" (marketing claim) — [Eka security](https://eka.care/security)
- Eka, SNIPPET: hosted on AWS using managed services; an AWS case study describes a HIPAA-eligible setup and an aim to meet DPDP Act requirements; the AWS region is not named — [AWS case study](https://aws.amazon.com/solutions/case-studies/generative-ai-ekacare); [YourStory, Jun 2022](https://yourstory.com/2022/06/ekacare-aws-ndhm-take-huge-strides-creating-connected-care)
- Eka, CONFIRMED (docs source read): patients, appointments, prescriptions and records are readable through documented APIs (`GET /dr/v1/patient/{id}`, `GET /dr/v1/appointment`, `GET /dr/v1/prescription/{id}`, records APIs with FHIR retrieval in the Python SDK), which gives a programmatic export route — [doc-tool.yaml](https://github.com/eka-care/eka-docs/blob/main/api-reference/doc-tool/doc-tool.yaml); [ekacare on PyPI](https://pypi.org/project/ekacare/)
- eSushrut@Clinic, THIRD-PARTY press: cloud-based, with NHA bearing the cloud hosting cost — [Digital Health News](https://www.digitalhealthnews.com/govt-launches-e-sushrut-clinic-hmis-for-small-healthcare-facilities-at-inr-299-month)
- Frappe Cloud, SNIPPET: "Available in Mumbai today", plans offer full VM access — [Frappe Cloud pricing](https://frappe.io/cloud/new/pricing)
- Clinicea, SNIPPET: API gives access to appointment and billing data with an organisation API key — [Clinicea API & Integrations](https://help.clinicea.com/en/category/api-integrations-1yafzxw/)

### Inferences
- Exit risk is lowest with Marley Health (open-source, the clinic owns the database) and next lowest with Eka and Clinicea (documented read APIs); it is unknown for MocDoc, Healthray and Practo Ray.
- India-region hosting, export format (CSV/PDF/FHIR), export fee and retention after termination should be written into the order form for whichever vendor is chosen, since none publishes them in a form this research could retrieve.

### Gaps
- Hosting region for Eka (AWS region), MocDoc, Healthray, Practo Ray, Clinicea: not found.
- Data export and exit terms: not found for any vendor; privacy policies and terms of service could not be opened (hosts blocked).
- Uptime SLA and support hours: not found.
