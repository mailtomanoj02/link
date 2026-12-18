# Compliance and integration requirements for clinic software: private multi-specialty outpatient centre, India (as of Dec 2026)

Research note on method: government and regulator sites (abdm.gov.in, pib.gov.in, nabh.co) could not be opened from this session (hosts not on the network allowlist), so everything below comes from search-result extracts of those pages and from secondary commentary. Each item is marked IN FORCE, PHASED (notified, not yet fully in force), PROPOSED/UNCLEAR, or UNVERIFIED. Anything marked UNVERIFIED should be checked against the primary document before it goes into a client-facing recommendation.

## 1. ABDM: ABHA, registries, milestones, DHIS incentive, certified vendors

### Takeaway
ABDM is voluntary for a private clinic, but ABDM-enabled software (M1 + M2 at minimum, ideally M3) is the practical baseline, and the DHIS incentive appears to still be running through at least September 2026 under a "Corrigendum 7" with a Rs 5 crore cap; the per-transaction rates and conditions for 2026 are disputed between sources and I could not open the official text. I could not retrieve the official ABDM partner list, so vendor-by-vendor ABDM status is a gap that must be checked at abdm.gov.in/our-partners/HMIS.

### Cited Findings
Milestones (IN FORCE, definitions consistent across sources)
- M1 = ABHA creation via Aadhaar OTP / mobile OTP, ABHA login/verification, profile fetch, ABHA card generation. — [nirmitee.io](https://nirmitee.io/blog/abdm-integration-milestones-m1-m2-m3-m4-multi-software-guide/)
- M2 = the software acts as Health Information Provider (HIP), sharing records with patient consent; M3 = Health Information User (HIU), requesting and displaying records from other facilities; consent underlies both. — [getastra.com](https://www.getastra.com/blog/compliance/abdm-compliance-checklist/)
- NHA requires any two milestones before sandbox exit / production credentials, so an "M1 only" product cannot be live on its own; hospital/clinic software is typically M1 + M2. (Vendor blog, not an NHA document.) — [nirmitee.io](https://nirmitee.io/blog/abdm-m1-only-certificate-minimum-two-milestones-rule/)
- "M4" is not an official milestone; the label is commonly used for NHCX (claims exchange), a separate onboarding track. — [nirmitee.io](https://nirmitee.io/blog/abdm-integration-milestones-m1-m2-m3-m4-multi-software-guide/)
- A security audit is part of ABDM compliance alongside M1-M3. — [getastra.com](https://www.getastra.com/blog/compliance/abdm-compliance-checklist/)

Where the official vendor list lives
- The ABDM HMIS partner list is at abdm.gov.in/our-partners/HMIS; the full partner list with each partner's integration level is at abdm.gov.in/home/partners. A Health Ministry release names EkaCare (Orbi Health) among HMIS systems. — [PIB PRID 2156603](https://pib.gov.in/PressReleasePage.aspx?PRID=2156603)
- C-DAC's eSushrut@Clinic, an ABDM-enabled lightweight HMIS for outpatient clinics, was launched on 29 June 2026 and is proposed to be opened to government PHCs/HWCs/sub-centres and private clinics. — [PIB PRID 2278996](https://pib.gov.in/PressReleasePage.aspx?PRID=2278996)

DHIS (Digital Health Incentive Scheme)
- June 2024: scheme extended to 30 June 2025 "or until funds are available, whichever is earlier". — [digitalhealthnews.com](https://www.digitalhealthnews.com/new-govt-extends-digital-health-incentive-scheme-by-another-year)
- Corrigendum 6 (NHA PDF dated 20 Nov 2025): incentives for Nov 2025 to Mar 2026; maximum incentive to any health facility or digital solution company restricted to Rs 5 crore. — [NHA Corrigendum 6](https://abdm.gov.in/strapicms/uploads/20_Nov_2025_vf_DHIS_Corrigendum_6_dba5b58a53.pdf)
- A Rajasthan health department letter dated 5 May 2026 reproduces NHA text: cap Rs 5 crore; "this corrigendum is effective from the month of April 2026 till September 2026". — [Rajasthan health dept letter](https://rajswasthya.rajasthan.gov.in/admin/upload/letter/2026/05/40%20Dt.05.05.2026%20NHM%20CSR%20NDHM%20(ABDM)-01779-PART-14.pdf)
- A vendor blog dates this "Corrigendum 7" to 9 April 2026. — [claimslens.com](https://www.claimslens.com/blog/dhis-digital-health-incentive-scheme-hospitals)
- Original rate (March 2023 corrigendum): Rs 20 per transaction to the facility above a base of 100 transactions/month, Rs 5 to the digital solution company; worked example: 500 transactions = Rs 8,000 (400 x 20); 60 transactions = nothing. — [NHA Corrigendum, 2023](https://abdm.gov.in:8081/uploads/Corrigendum_to_Digital_Health_Incentive_Scheme_vf_e4f1ca0b19.pdf)
- UNVERIFIED, 2026 rates: one third-party site says under Corrigendum 7 facilities earn Rs 10 per KYC-verified ABHA-linked record and Rs 5 for other types above 100 transactions/month, plus Rs 200 per AB PM-JAY claim capped at Rs 1 crore. — [claimslens.com](https://www.claimslens.com/blog/dhis-digital-health-incentive-scheme-hospitals)
- UNVERIFIED, v3 condition: another third-party site says from July 2026 no DHIS incentive is payable to a facility or software company unless the software complies with the v3 versions of M1, M2 and M3. — [linkedcare.com](https://www.linkedcare.com/dhis-how-much-can-a-clinic-or-hospital-actually-earn)
- Older Rs 4 crore cap figures still circulating online describe the 2024-era policy and are outdated. — [shankariasparliament.com](https://www.shankariasparliament.com/blogs/pdf/digital-health-incentive-scheme) vs [NHA Corrigendum 6](https://abdm.gov.in/strapicms/uploads/20_Nov_2025_vf_DHIS_Corrigendum_6_dba5b58a53.pdf)
- One source describes an NHCX-related incentive of Rs 500 per claim or 10% of claim amount, whichever is lower (hospital claims). — [vajiramandravi.com](https://vajiramandravi.com/current-affairs/national-health-claim-exchange/)

### Inferences
- Whether DHIS is running in Dec 2026 is not established. The last period I can evidence ended September 2026; the scheme has been extended in roughly six-month blocks (Nov 2025-Mar 2026, Apr-Sep 2026), so a further extension is plausible but unconfirmed.
- Realistic earning for a new OPD centre is small. At the older Rs 20 rate, 1,500 ABHA-linked records a month would be about Rs 28,000/month ((1,500-100) x 20); at the reported 2026 Rs 10 rate about Rs 14,000/month. This is my arithmetic on cited rates, not a quoted figure. DHIS should be treated as a bonus, not a reason to choose a vendor.
- If the v3 condition is real, "ABDM integrated" on a vendor's website is not enough; the question to ask is "are you live on ABDM v3 APIs for M1, M2 and M3, and can you show your NHA certificate?"
- Checklist for vendors: (a) listed on the ABDM partner page with milestone level; (b) ABHA create/verify at reception; (c) scan-and-share QR token for OPD registration; (d) pushes prescriptions/OP consult notes/lab reports as ABHA-linked records (M2); (e) can fetch outside records with consent (M3); (f) helps the clinic register in HFR and doctors in HPR; (g) files DHIS claims on the clinic's behalf.

### Gaps
- The official ABDM partner/HMIS list could not be opened, so I cannot list which vendors (Eka Care beyond the PIB mention, HealthPlix, Practo, Bajaj Finserv Health/Docon, KareXpert, MocDoc, Clinicea etc.) hold M1/M2/M3. Check abdm.gov.in/our-partners/HMIS.
- No source retrieved on Health Facility Registry (HFR) and Healthcare Professionals Registry (HPR) registration steps, or on scan-and-share mechanics and volumes.
- DHIS status after September 2026, and the exact Corrigendum 7 rates, could not be verified from the NHA original.
- Current ABDM headline statistics (ABHA count, facilities registered) not retrieved.

## 2. DPDP Act 2023 and DPDP Rules 2025

### Takeaway
The DPDP Rules were notified in mid-November 2025 with a phased rollout: the core obligations on clinics (notice and consent, security safeguards, breach notification, retention/erasure) become enforceable around 12-13 May 2027, so in December 2026 they are notified but not yet in force. The clinic is the Data Fiduciary and the software vendor is its Data Processor, so the clinic carries the liability and needs a contract that pushes security and breach duties onto the vendor.

### Cited Findings
- Rules notified 13 November 2025 per several sources; PIB and SCC Online say 14 November. — [PIB backgrounder](https://pib.gov.in/PressReleasePage.aspx?PRID=2190655); [SCC Online](https://www.scconline.com/blog/post/2025/12/26/digital-personal-data-protection-rules-2025-key-highlights/)
- PHASED: 18 months to comply; the period ends 13 May 2027. — [YourStory](https://yourstory.com/2025/11/digital-personal-data-protection-dpdp-rules-2025-rollout-over-18-months)
- PHASED: consent manager provisions take effect 12 November 2026; the majority of core obligations on 12 May 2027. — [iPleaders](https://blog.ipleaders.in/dpdp-rules-2025-operational-compliance-guide/)
- Breach notification (Rule 7) commences 18 months after publication. A detailed report goes to the Data Protection Board within 72 hours of becoming aware (extensions possible), covering nature, extent, timing, location and likely impact. — [Legal500](https://www.legal500.com/intelligence/india/privacy/a-closer-look-at-the-dpdp-rules-2025); [Mondaq](https://www.mondaq.com/india/data-protection/1708164/digital-personal-data-protection-rules-2025-notified)
- Affected individuals must be told "without delay"; the Rules give no fixed hour count for that. — [Legal500](https://www.legal500.com/intelligence/india/privacy/a-closer-look-at-the-dpdp-rules-2025)
- One-year minimum retention of personal data, traffic data and processing logs (Rule 8(3)), including data processed through a processor, after which erase unless another law requires longer. Sources disagree on which Schedule it is tied to. — [iPleaders](https://blog.ipleaders.in/dpdp-rules-2025-operational-compliance-guide/); [EY](https://www.ey.com/en_in/insights/cybersecurity/transforming-data-privacy-digital-personal-data-protection-rules-2025)
- Security safeguards described in commentary: encryption, masking or tokenisation, access controls, one-year audit log retention, backups, and contractual security obligations for data processors. — [EY](https://www.ey.com/en_in/insights/cybersecurity/transforming-data-privacy-digital-personal-data-protection-rules-2025)
- Processor contracts with cloud vendors, IT partners and third-party labs must include security obligations; healthcare providers must erase data once the medical purpose is fulfilled unless medico-legal, insurance or regulator requirements apply (single healthcare trade source). — [eHealth Elets](https://ehealth.eletsonline.com/?p=84906)
- Children's data: the Fourth Schedule exempts clinical establishments, mental health establishments and healthcare professionals from certain children's-data restrictions (verifiable parental consent / tracking limits) where needed for the child's health. — [Legal500](https://www.legal500.com/intelligence/india/privacy/a-closer-look-at-the-dpdp-rules-2025)
- Localisation: commentary lists data localisation only among the obligations that can be placed on Significant Data Fiduciaries (citing s.10(2) of the Act); Significant Data Fiduciaries also owe annual DPIAs and audits. — [SCC Online](https://www.scconline.com/blog/post/2025/12/26/digital-personal-data-protection-rules-2025-key-highlights/)

### Inferences
- A single outpatient centre is very unlikely to be designated a Significant Data Fiduciary, so no hard health-data localisation rule appears to bind it under DPDP today. Hosting in an Indian cloud region is still the safe default, because ABDM-integrated software and NABH digital standards are built around it and the government can restrict transfers by notification.
- Because enforcement starts in May 2027, a centre opening in 2027 should be built compliant from day one. Vendor checklist: India-region hosting; encryption at rest and in transit; role-based access with audit logs kept at least one year; a signed data processing agreement; breach notice to the clinic fast enough to meet the 72-hour Board report; data export and deletion on contract exit; consent notice capture at registration (and on the website booking form) in plain language.
- The website itself collects personal data (name, phone, complaint), so the web developer is also a processor: the booking form needs a clear notice, a consent checkbox that is not pre-ticked, and a privacy policy naming a contact for data requests.

### Gaps
- Could not open the Gazette text; rule numbers and the exact commencement dates (12 vs 13 May 2027; 12 vs 13 Nov 2026) vary by a day across sources.
- Cross-border transfer rule (Rule 15 in commentary) not confirmed from any retrieved source.
- Penalty amounts under the Act were not retrieved in this session (as far as I know the Act's schedule goes up to Rs 250 crore for security-safeguard failures; unverified here).
- No source found on a sector-specific health data law (the older DISHA draft); I found nothing indicating one is in force.

## 3. Clinical establishment registration, NABH, e-prescription, GST, pharmacy records

### Takeaway
Registration and record duties depend on the state (the hospital's state was not given), healthcare services are GST-exempt while OPD pharmacy sales are taxable goods (mostly 5% after the September 2025 rate cut), and NABH now runs a dedicated Clinic Management System certification that is the closest thing to an official quality mark for clinic software.

### Cited Findings
Clinical establishment registration (IN FORCE, state-dependent)
- The central Clinical Establishments (Registration and Regulation) Act 2010 applies in 11 states and 5 UTs per a DGHS document (possibly dated); other states, including Karnataka and Tamil Nadu, run their own Acts (Tamil Nadu Clinical Establishments (Regulation) Act 1997, rules 2018). — [DGHS](https://dghs.mohfw.gov.in/mainsitedghs/uploads/assets/qk5XXwQ4wwZEdRVDFweCJAwfM7NX8c80CBpNuqmD.pdf); [Wikipedia](https://en.wikipedia.org/wiki/Clinical_Establishments_(Registration_and_Regulation)_Act,_2010)
- Registration is conditional on minimum standards of facilities and services, personnel, and maintenance of records and reporting. — [PRS, Maharashtra CE Bill 2026](https://prsindia.org/bills/states/the-maharashtra-clinical-establishments-registration-and-regulation-bill-2026)
- PROPOSED: Maharashtra has a Clinical Establishments (Registration and Regulation) Bill, 2026. — [PRS](https://prsindia.org/bills/states/the-maharashtra-clinical-establishments-registration-and-regulation-bill-2026)
- Central minimum standards distinguish mandatory basic standards from desirable ones. — [clinicalestablishments.mohfw.gov.in FAQ](https://clinicalestablishments.mohfw.gov.in/faq)

NABH (voluntary; IN FORCE as programmes)
- NABH Digital Health Standards for Clinic Management Systems (CMS), 1st edition, effective 17 September 2025; certification valid 2 years; two maturity levels (Basic and Advanced); CMS products must first pass NHA evaluation (ABDM interoperability and security testing) before NABH certification. — [NABH CMS programme](https://nabh.co/programmes/digital-health-standards-for-clinic-management-system/); [standards PDF](https://nabh-portal-live.s3.ap-south-1.amazonaws.com/wp-content/uploads/2025/09/26170310/NABH-Digital-Health-Standards-for-Clinic-Management-Systems-CMS-1st-Edition.pdf)
- NABH also certifies HIS/EMR products separately (valid 2 years); a certified product makes the facility's own digital health assessment easier. — [NABH HIS/EMR](https://nabh.co/programmes/digital-health-standards-his-emr-systems/)
- A Digital Health Certification Programme for Entry Level Hospital/SHCO was launched from 1 April 2025; entry-level applicants start at Silver level with the application fee waived, and a 50% first-year subsidy for the first 300 entrants. — [NABH notification](https://testing.nabh.co/wp-content/uploads/2025/07/Notification-for-Launch-of-Digital-Health-Certification-Program.pdf)
- NABH has a 2nd Edition Standard for Allopathic Clinics (facility accreditation, distinct from software certification). — [NABH standards portal](https://portal.nabh.co/NABHStandards.aspx)

E-prescription / telemedicine (Telemedicine Practice Guidelines, March 2020; IN FORCE)
- The doctor must display the State Medical Council registration number on prescriptions, website and electronic communication. — [Telemedicine Practice Guidelines](https://covid19dashboard.mohfw.gov.in/pdf/Telemedicine.pdf)
- A doctor may send a photo, scan or digital copy of a signed prescription, or an e-prescription, by email or messaging platform; records of teleconsultations must be maintained. — [Khaitan & Co](https://www.khaitanco.com/sites/default/files/2021-08/Ergo_31032020.pdf)
- Sources conflict on whether the Annexure prescription format is mandatory (AIIMS FAQ: mandatory, with signature and registration number) or recommended. — [AIIMS FAQ](https://aiims.edu/images/pdf/notice/FAQ_Telemedicine.pdf); contradicted by [PSA Legal](https://psalegal.com/telemedicine-guidelines-2020-faq/)
- Schedule X and abuse-potential drugs cannot be prescribed by teleconsultation (secondary summary). — [Neodocs summary](https://medium.com/neodocs/summary-of-telemedicine-practice-guidelines-in-india-3803ba56a680)

GST (IN FORCE)
- Healthcare services by clinical establishments, authorised medical practitioners and paramedics are exempt (Notification 12/2017, Sl. No. 74); the test is provider status and nature of service, not bill size. — [Patron Accounting](https://www.patronaccounting.com/blog/healthcare-gst-exempt-vs-taxable)
- Medicine sold over the counter to an outpatient or walk-in is a supply of goods taxed at the medicine's own rate (most at 5%). — [Patron Accounting](https://www.patronaccounting.com/blog/healthcare-gst-exempt-vs-taxable)
- After the September 2025 rate changes most medicines are 5% and some life-saving drugs nil; healthcare services by doctors, hospitals and diagnostic centres remain exempt. — [PIB factsheet](https://pib.gov.in/FactsheetDetails.aspx?Id=149278)

Pharmacy (IN FORCE)
- Schedule H1 supplies must be recorded in a separate register (prescriber, patient, drug, quantity), kept 3 years and open to inspection. — [NHSRC](https://www.nhsrcindia.org/sites/default/files/2021-07/Attachment%20A%2C%20Schedule%20H1%20register%20and%20NDPS%20Forms.pdf)
- Retail licence forms: Form 20 (retail allopathic) and Form 21 (Schedule C/C1 retail) (commercial guide). — [Accountune](https://www.accountune.com/pharmacy-billing-batch-expiry-guide)
- State guidance (Telangana): prescription register for Schedule C and H sales; registered pharmacist's certificate displayed; Schedule X prescriptions kept 2 years. — [Telangana Pharmacy Council](https://pharmacycouncil.telangana.gov.in/pdf/Regulations/Guidelines.pdf)

### Inferences
- Software implication of the GST split: the system must produce two kinds of bill, an exempt bill of supply for consultations/procedures/diagnostics and a GST tax invoice with HSN code, batch number and expiry for pharmacy sales. If the pharmacy turnover crosses the GST registration threshold the centre needs a GSTIN even though its clinical income is exempt. Options that only do "clinic billing" without a real pharmacy module (batch/expiry stock, H1 register, GST returns export) fail this test.
- A 5,000 sq ft multi-specialty OPD centre with consultants likely needs: multi-doctor calendars, per-doctor revenue share/payout reports, specialty EMR templates, pharmacy and (if present) lab modules. These are functional, not legal, requirements but separate "solo doctor" apps from "clinic chain" products.
- NABH CMS certification is new (Sept 2025), so few products will hold it yet; treat it as a plus, with ABDM M1-M3 as the hard filter.
- Because registration law is state-specific, the report should ask the client which state the centre is in before stating a registration route.

### Gaps
- State not known, so the applicable clinical-establishment law, fees and record-retention rule could not be pinned down.
- No list of NABH-certified CMS products was retrievable.
- Medical record retention period: not found in retrieved sources (as far as I know the 2002 medical ethics regulations require 3 years from the last visit; unverified here).
- Nothing found specific to drug-licence conditions for an in-house clinic pharmacy (registered pharmacist requirement, premises size); Form 20/21 detail is from a commercial blog only.
- NMC-specific e-prescription or generic-prescribing rules after 2020 not retrieved.

## 4. Integration ecosystem: WhatsApp, payments, labs, insurance, Google, marketplaces

### Takeaway
WhatsApp reminders and UPI payments are the two integrations patients will actually use, and both now carry small per-use costs that changed in late 2026; Google's free "Book Online" button works either through a partner vendor (HealthPlix is a named one) or by pointing at the clinic's own booking page. Cashless OPD insurance and outsourced-lab APIs are immature and should not drive the vendor choice.

### Cited Findings
WhatsApp Business Platform (IN FORCE; pricing is per message since 1 July 2025)
- Meta India rates effective 1 October 2026: Rs 0.8631 per marketing template, Rs 0.115 per utility or authentication template, before GST; marketing rate rose about 10% from Rs 0.7846. — [MyOperator](https://myoperator.com/blog/whatsapp-business-api-pricing-india-2026); official rate card at [Meta pricing docs](https://developers.facebook.com/docs/whatsapp/pricing)
- Resellers (BSPs) add markup, e.g. AiSensy lists Rs 1.09 marketing and Rs 0.145 utility. — [AiSensy](https://m.aisensy.com/blog/whatsapp-business-pricing/)
- Sources conflict on whether utility templates sent inside the 24-hour customer service window are free or charged from 1 October 2026. — [whautomate](https://whautomate.com/whatsapp-business-api-pricing-india); contradicted by [SleekFlow](https://help.sleekflow.io/en_US/whatsapp/pricing)

Payment gateways
- Razorpay standard platform fee is 2% with no setup fee or AMC; 18% GST on the fee makes it effectively 2.36%; healthcare businesses typically pay the standard 2%; custom pricing above Rs 5 lakh/month. — [Razorpay pricing explained](https://razorpay.com/blog/razorpay-payment-gateway-pricing-explained/); [Razorpay by category](https://razorpay.com/blog/payment-gateway-pricing-by-business-category-india/)
- Razorpay states its 2% is a platform fee and still applies to UPI even where bank MDR is zero. — [Razorpay](https://razorpay.com/blog/payment-gateway-pricing-by-business-category-india/)
- UPI MDR change: a finance ministry notification dated 14 September 2026 bars charges on UPI/RuPay debit payments up to Rs 2,000 and leaves room for charges above that. — [The Wire](https://thewire.in/banking/finance-ministry-notification-sets-stage-for-charges-on-upi-transactions-above-rs-2000)
- Reported: 0.4% MDR on person-to-merchant UPI payments above Rs 2,000 from 15 October 2026, capped at Rs 300 for payments of Rs 75,000 and above. — [Business Today](https://www.businesstoday.in/personal-finance/story/upi-mdr-of-0-4-on-transactions-above-rs2000-from-october-15-what-you-need-to-know-555709-2026-09-15); [Deccan Herald](https://www.deccanherald.com/india/india-payments-authority-sets-04-fee-on-upi-merchant-payments-above-2000-rupees-4147062); earlier coverage called the rate a proposal: [National Herald](https://www.nationalheraldindia.com/business/upi-payments-above-rs-2000-are-not-automatically-chargeable-what-the-new-rules-mean)

Google Search / Maps booking
- Google's healthcare appointment feature shows a "Book Online" button on Search and Maps at no charge; booking completes on the provider's or a third-party booking site; Google partners with practices and scheduling data providers. — [Google support](https://support.google.com/reserve/answer/11577185); [health.google registration](https://health.google/consumers/search/appointment-availability/register/); developer spec at [Google Actions Center](https://developer.google.com/actions-center/verticals/healthcare/appointments/overview)
- HealthPlix announced a Google integration letting patients book doctors who use its software and have a Google Business Profile. — [BioSpectrum India](https://www.biospectrumindia.com/public/news/100/25321/healthplix-announces-integration-with-google-to-simplify-healthcare-access-.html)
- Max Healthcare partnered with Google for direct appointment booking from Search and Maps (January 2026). — [Indian Pharma Post](https://www.indianpharmapost.com/hospitals/max-healthcare-teams-up-with-google-to-enable-direct-appointment-bookings-18885)

Insurance / OPD cover
- NHCX is a national claims exchange (Health Ministry and IRDAI) standardising claims data exchange between insurers, TPAs and providers; stated aims include OPD and pharmacy claim types. — [Vajiram & Ravi](https://vajiramandravi.com/current-affairs/national-health-claim-exchange/)
- OPD cover is growing (about one in five policies include it), but very few clinics have real-time network billing for small consultations, so most OPD claims are reimbursed after the patient pays. — [Businessworld](https://www.businessworld.in/article/one-in-five-policies-now-include-opd-cover-in-india-policybazaa-571260); [Niva Bupa](https://www.nivabupa.com/health-insurance-articles/how-to-file-claim-for-opd-ipd-treatment.html)
- Hospital participation in NHCX has been slow even though insurers are on it (Dec 2025 report). — [Financial Express via Magzter](https://www.magzter.com/hi/stories/newspaper/Financial-Express-Delhi/CLAIMS-EXCHANGE-WILL-END-INSURERHOSPITAL-FRICTION)

Labs
- Thyrocare offers a business-partner app to manage orders and download reports; no public developer API documentation was found for Thyrocare or Metropolis. — [Thyrocare partner app listing](https://apps.apple.com/in/app/thryocare/id1117762349)
- Lab software vendors such as CrelioHealth advertise HL7, FHIR and API connections (vendor claim). — [CrelioHealth](https://creliohealth.com/integrations/)

### Inferences
- Reminder cost is negligible: at Rs 0.115 per utility message, 3 messages per visit for 3,000 visits a month is roughly Rs 1,035 plus GST and reseller markup (my arithmetic). The real cost is the BSP/vendor's monthly platform fee. Templates must be approved as "utility"; anything promotional (health camp offers) is billed at the marketing rate, about 7.5 times higher.
- For an insured or corporate OPD patient the practical need today is a properly itemised bill with doctor registration number, diagnosis and GST details the patient can submit for reimbursement, plus corporate/credit billing (company-wise price lists, monthly invoices). NHCX readiness is a future-proofing item, not a day-one requirement for an outpatient centre.
- Outsourced lab workflow will most likely be: order raised in clinic software, sample collected, report PDF uploaded or pulled via the lab partner's portal. Ask each vendor which lab chains they have a working two-way interface with rather than assuming one exists.
- For a typical Rs 500-1,500 consultation fee paid by UPI, the new 0.4% MDR does not bite (below Rs 2,000); it matters for procedure and package payments.

### Gaps
- Practo and other marketplace listing terms (subscription/commission, lead ownership, whether Practo Ray data can be exported) were not found in this session.
- PhonePe and Paytm gateway pricing not retrieved; only Razorpay's own figures are cited.
- Whether the 0.4% UPI MDR actually went live on 15 October 2026 is not confirmed by any post-date report I found.
- No confirmed 2026 IRDAI rule on cashless OPD; no data on corporate tie-up platforms.
- No primary source on Thyrocare/Metropolis integration APIs.

## 5. Website integration patterns: widget vs REST API vs FHIR

### Takeaway
For a custom hospital website the realistic choice is between embedding the vendor's booking widget/link (fast, vendor carries the payment and data risk) and building against the vendor's REST API with webhooks (full control of design, more work and more liability); FHIR matters for ABDM record exchange between systems, not for website booking. Only some Indian clinic products publish an API at all, and several gate it to higher tiers, so "does it have a documented API, sandbox and webhooks" should be an explicit selection criterion.

### Cited Findings
- Clinicea documents a REST API returning JSON and XML, and markets converting the clinic's website into an online booking tool. — [Clinicea API](https://clinicea.com/api); [Clinicea](https://clinicea.com/)
- OneAid advertises a versioned REST API with API keys or OAuth client credentials, sandbox test keys and HMAC-signed webhooks (vendor claim). — [OneAid](https://oneaid.in/)
- MedKlix lists API access and webhooks only on its Max and Custom tiers (vendor claim). — [MedKlix](http://medklix.com/)
- ClinicZeo lists open API and webhooks plus Google Calendar sync (vendor claim). — [ClinicZeo](https://clinic.zeohq.com/)
- Google's booking button can send the patient to the clinic's own website to complete the booking, so a well-built booking page on the custom site can be the destination. — [health.google](https://health.google/consumers/search/appointment-availability/register/)
- ABDM record exchange (M2/M3) is consent-based HIP/HIU data sharing handled by the clinic software, not the website. — [getastra.com](https://www.getastra.com/blog/compliance/abdm-compliance-checklist/)

### Inferences
(Engineering judgement, not sourced facts.)
- Three patterns, in increasing effort:
  1. Link or iframe widget: website "Book appointment" button opens the vendor's hosted booking page. A day's work; schedules and payments are always in sync; branding is limited and the patient leaves the site.
  2. Vendor REST API + webhooks: the website shows doctors and live slots from the API, creates the appointment, takes the advance through the payment gateway, and receives webhooks for cancellations and reschedules. Best experience; needs a small backend.
  3. No API: the website form only sends an enquiry (WhatsApp/email) and reception books manually. Acceptable for launch, but causes double bookings as volume grows.
- What the web developer should ask each vendor for before the client signs: API documentation and a sandbox account; API keys or OAuth credentials scoped per clinic; endpoints for doctors, specialties, schedules/slots, appointment create/cancel/reschedule and patient lookup by phone; webhooks for appointment and payment events with signature verification; rate limits; whether API access costs extra; whether the vendor's own payment link can be used or the clinic's gateway account is required; and data export terms on exit.
- Good practice for the booking flow: never call the vendor API from the browser (keep keys on a server); hold the slot for a few minutes while payment is in progress, and confirm the appointment only from the gateway's server-side webhook, not the browser redirect; make booking creation idempotent so a retried payment does not double-book; verify the phone by OTP before showing any existing patient data; collect the minimum fields and show the consent notice (DPDP); publish a refund and cancellation policy (gateways require it for onboarding); do not cache schedules for long; send confirmation and reminders by WhatsApp utility template; show each doctor's medical council registration number on profile pages (required by the telemedicine guidelines if teleconsults are offered).
- Advance payments for an exempt healthcare service do not attract GST, but the receipt should come from the clinic software so the billing ledger stays in one place.

### Gaps
- No API documentation was retrieved for the larger Indian products (Eka Care, HealthPlix, Practo Ray, MocDoc, KareXpert, Bajaj Finserv Health); their API availability needs to be confirmed with each vendor or from the companion vendor research.
- Vendor API claims above are from marketing pages and were not tested.
- No independent source found comparing widget versus API adoption among Indian clinics.
