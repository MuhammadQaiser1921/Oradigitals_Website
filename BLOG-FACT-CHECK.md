# Blog fact check

Claims in the blog posts that could not be confirmed from a primary source during research (15 Dec 2026). Check each before launch; fix the post in src/data/blog-posts.js if anything is wrong. All sample JSON/XML/SQL values in the posts are illustrative.

---

## /blog/zatca-e-invoicing-fatoora-erp

### ZATCA post: unverified claims / human checks
- Waves 1-24 table: taken from EY tax alert (10 Aug 2026) summary of ZATCA announcements. Checked against ZATCA's own pages only for waves 3, 20, 22, 25. Waves 1-2, 4-19, 21, 23, 24 not checked individually on zatca.gov.sa (window start dates in particular).
- Clearance-Status: 1 header: from integrator docs (Qoyod) and the developer-portal Swagger as reported; ZATCA's PDF manuals don't state it, and a ZATCA community thread says it can be omitted. Post says "check current Swagger".
- Response JSON field names (validationResults, clearanceStatus CLEARED/NOT_CLEARED, clearedInvoice, reportingStatus REPORTED/NOT_REPORTED, message fields incl. category): from developer portal Swagger as reproduced by integrators; ZATCA's Developer Portal Manual FAQ shows a simplified/different example ("status": "Reported"). NOT_REPORTED is confirmed in the Detailed Technical Guidelines FAQ.
- Penalties: only the 16 Nov 2021 ZATCA announcement verified (SAR 5,000 / 10,000 / warnings). Current escalation schedule (notice, then SAR 1,000 ... up to 40,000/50,000) only from secondary sources; post says to confirm.
- PDF/A-3: Implementation Resolution wording verified via search snippet, not the full PDF read.
- "Invoices must be in Arabic, may be bilingual": from guideline FAQ (VAT Regulations reference); confirm exact rule.
- CSID validity "multiple years" seen in FAQ; post says only that certificates expire.
- Saudi national address field list in ERP section is general knowledge of BR-KSA rules, not checked line by line.
- XML sample element layout (ICV/PIH/QR AdditionalDocumentReference) follows the XML Implementation Standard as we recall it; ProfileID reporting:1.0, invoice type codes/names and first-PIH value verified in the standard text.

---

## /blog/uae-e-invoicing-fta-erp

### UAE post: unverified claims / human checks
- ASP deadline 30 Oct 2026: verified on MoF news + Decision 66 of 2026 (search snippet of PDF text) + Guidelines v2.1 table. Not verified whether any later extension exists after 30 Oct 2026.
- Penalties: only items in the MoF 30 Oct 2026 news item used. New Cabinet Decision number and full schedule not found; read the decision.
- "91 ASPs on 15 Dec 2026": from fetching MoF list page; named examples taken from that list. Re-check before publishing.
- TIN = first 10 digits of the Corporate Tax TRN (Mandatory Fields v1.1). Guidelines v1.1 said "TRN"; confirm wording in Guidelines v2.1.
- Record retention periods taken from Guidelines v1.1 (June 2026); not rechecked in v2.1.
- "Considerations for selecting an ASP" linked to the MoF eInvoicing page rather than the PDF directly.
- XML sample: CustomizationID, ProfileID, ProfileExecutionID 00000000, EndpointID scheme 0235, ItemPriceExtension AED fields verified on PINT AE syntax page/Guidelines. NOT verified: emirate code value "DXB" for CountrySubentity, how the seller legal registration identifier type is expressed (schemeAgencyID or similar - omitted), payment means code 30 usage, whether StreetName is the right element for "address line 1", required cbc:UUID position. Run the sample through the PINT AE validator / ask the ASP.
- Comparison table Pakistan column: FBR QR code and Tier-1 POS from our existing FBR post; "No per-system certificate" for FBR is our understanding, not verified against FBR docs.
- Intercompany exclusion end "31 December 2028" is our arithmetic from "24 months starting 1 January 2027".
- InvestMenter reference limited to case-study write-up (VAT 201, Corporate Tax, bank feeds); explicitly says it was not an e-invoicing project.

---

## /blog/fbr-digital-invoicing-erp

### fbr-digital-invoicing-erp: unverified claims and checks

Read directly (primary): FBR DI API technical documentation v1.12 (endpoints, fields, scenarios SN001-SN028, error codes, 180-day credit note rule, QR spec, statl/Get_Reg_Type); STGO 01 of 2026 (multiple integrators, 72-hour window, recital of SRO 1413(I)/2025 dated 1 Aug 2025); FBR licensed integrator page (10 names and licence numbers, checked 15 Dec 2026).

Secondary only, human should check against the SRO text:
- SRO 709(I)/2025 content and date (EY/KPMG). Original 2025 deadlines deliberately not stated.
- SRO 1852(I)/2025 timetable (Dawn 26 Sep 2025). Whether any later SRO in 2026 gave further relief: not found.
- Penalty: section 33 serial 25A, Rs500k / 1m / 2m / 3m from 1 Sep 2025 (Profit). Input tax disallowance for non-system invoices is "experts say".
- Sales Tax Circular 1 of 2025 and PRAL free of charge (Profit).
- Tier-1: 60% input tax reduction (ProPakistani 2021); SRO 164(I)/2025 sealing/software audit wording (search snippet of the FBR PDF, not fully read). Tier-1 definition summary in section 2(43A) is paraphrased.
- Rules 150Q onwards, Chapter XIV of Sales Tax Rules: from KPMG brief title/search, not read.
- EBS "descriptive flexfields" suggestion is our design advice, not an FBR rule.
- Further tax rate deliberately not stated.
- Kept from old post as written: "We have connected Oracle ERP to FBR through Haball." and caseStudies treet-corporation.
- Error table "usual cause" column is our experience-style guidance, not from FBR.
- Some error code numbering in the PDF table is jumbled by text extraction; 0001, 0002, 0005 messages are clear; 0046 and 0052 taken from FBR's sample responses.

---

## /blog/provincial-sales-tax-services-pra-srb-kpra-bra

### provincial-sales-tax-services-pra-srb-kpra-bra: unverified claims and checks

Read directly (primary or near-primary): PRA software fiscal device spec 1.2 (localhost:8524, PRAL cloud URLs, JSON fields, QR verification); KPRA RIMS vendor docs (pos_id/key, fields, 201, credit note API, Windows utility); KPMG Brief of Provincial Tax Laws 2026 (Punjab 16% standard, restaurant 8% card, other reduced-rate moves, Punjab ATL rule, penalties; Sindh 2026 rate moves and software-vendor penalty; KP POS definition, s.34A, s.53 penalty table; Balochistan restaurant 2% -> 4%, consultants, commission agents).

Unverified / human must check:
- KP and Balochistan standard rate 15%: secondary only (lookuptax, old summaries).
- Sindh restaurant 15%/8% and the "58 permitted restaurants" rule: news (2024-25); check SRB circular still current for FY2026-27.
- KPRA 5% for RIMS restaurants (vs 8%): KPRA news page, date unclear; check current KP schedule.
- Punjab 8% card rate: KPMG table heading says "Proposed Change" though the brief covers enacted Acts; Geo also reported 5%->8%. Confirm with PRA.
- PRA eIMS sector list and threshold: news only (APP Oct 2026, Daily Pakistan Nov 2026); threshold figure not found.
- SRB integration list: Customs Today report of SRB-3-4/44/2025, partial table.
- BRA: no public technical spec or notified list found; 2019 rules PDF linked but not read.
- No public SRB API spec found.
- Return due dates deliberately not stated; provincial withholding mentioned generally.
- Place-of-supply section is general; each Act's rules not checked.
- Draft SRO 288(I)/2026 final status unknown.
- PRA JSON sample: PCTCode "98010000" and PaymentMode value 2 = card are illustrative guesses, not checked against PRA codes. Reply invoice number illustrative.
- Tax code names (PB-REST-8-CARD etc.) are our suggestions.
- Islamabad services taxed federally under a separate ordinance: from general knowledge, not sourced.

---

## /blog/daraz-oracle-integration

### Notes: daraz-oracle-integration
Unverified or needs human check:
- Daraz Open Platform docs are JS-rendered/behind login; could not read them. API call names in the table are described generically and inferred from Lazada's public process flow, a third-party PHP SDK (easydaraz: getOrders, updatePriceQuantity, setStatusToPackedByMarketplace, setStatusToReadyToShip, getTransactionDetails, getPayoutStatus) and dltHub (api.daraz.pk/rest, HMAC-SHA256 sign, access_token via OAuth). Confirm paths in Daraz API Explorer.
- "Daraz API closely follows Lazada's": inference, not stated by Daraz.
- Lazada batch limit for UpdatePriceQuantity (20 SKUs) not stated in post; only "limited number". Check Daraz's limit.
- No webhook claim ("no webhook you can rely on"): Daraz may offer push messages; verify.
- Order status names (pending, packed, ready_to_ship, delivered) and the "seller fulfilled" vs FBD split, dropship naming: not verified on Daraz. FBD eligibility (2 months) from a Daraz help PDF on alicdn.
- Fee types (commission by category, payment fee, shipping, tax on fees) from a dated Daraz finance guide on Scribd and third-party blogs. All worked figures illustrative. Daraz withholding tax position: unverified, advises tax adviser.
- Seller-funded vs Daraz-funded voucher treatment: standard practice, check against actual statement fields.
- Treet Daraz case study is itself marked DRAFT in case-studies-data.js (to be confirmed by delivery team); post only repeats its text, but if the case study changes, update section 5, 6, 9.

---

## /blog/connect-online-store-to-oracle-ebs

### Notes: connect-online-store-to-oracle-ebs
Unverified or needs human check:
- OE_ORDER_PUB.PROCESS_ORDER: cited to the 11i Order Management APIs manual PDF and Oracle Support note 869085.1 (login, not read). R12.2 API guide page not found publicly.
- OE_LINES_IFACE_ALL confirmed only in Oracle's Functional Testing Interfaces Reference (e89328), not in the implementation guide text. Customer interface table name (OE_CUSTOMER_INFO_IFACE_ALL) deliberately not named.
- INV_QUANTITY_TREE_PUB.QUERY_QUANTITIES and MTL_ONHAND_QUANTITIES_DETAIL: from community/blog sources only; post says so.
- Sample SQL column list (org_id, order_type_id, sold_to_org_id, price_list_id, unit_selling_price, calculate_price_flag) from common knowledge of the interface; check against the eTRM for the client's release.
- Oracle error text "Validation failed for the field - Inventory Item" is typical but not quoted from a doc.
- WooCommerce signature header name (X-WC-Webhook-Signature) deliberately not named; docs only say a hash is in headers. per_page max not stated in docs.
- FBR section: assumes POS/digital invoicing coverage; defers detail to existing FBR post.
- Courier list (TCS, Leopards, Trax, DHL) from company facts and Primmeshiper case study.
- Sync frequencies, buffers, worked COD numbers: our recommended practice / illustrative.
- Primmeshiper case study does not say its ERP is Oracle EBS; post avoids claiming it.

---

## /blog/oracle-ebs-12-2-upgrade-checklist

### oracle-ebs-12-2-upgrade-checklist: unverified / check
- 12.2.15 patch number 37182900 and readme MOS note 3072818.1: from search snippets of Oracle blog (blog page 403 to fetcher). Confirm, and confirm 12.2.15 is still the latest RUP.
- AD/TXK Delta 17 (Oct 2025) as latest: from search snippet of Oracle EBS blog newsletter; confirm current Delta and RUP prerequisite.
- 19c certified for 12.1.3 and 12.2; "19c only direct path to 23ai"; 23ai renamed 26ai: from Oracle blog snippets via search; confirm in MOS certification and Note 2655839.2.
- Development standards MOS note 1577661.1, AD_ZD_TABLE, Online Patching Readiness reports, gscc.pl invocation syntax (perl $FND_TOP/bin/gscc.pl -f '...'): from memory, NOT verified against Oracle docs. Check before publishing.
- adop phase syntax (prepare/apply/finalize/cutover/cleanup/abort,cleanup cleanup_mode=full/fs_clone) verified against Maintenance Guide page. apply_mode=downtime is from memory; check.
- actualize_all at 25+ editions: from Maintenance Guide.
- Phase durations, 180-object example: illustrative, labelled as such.

---

## /blog/oracle-ebs-or-fusion-cloud

### oracle-ebs-or-fusion-cloud: unverified / check
- Oracle PDF "EBS 12.2 Premier Support through at least 2037" and oracle.com/support/premier/software/ebs returned HTTP 403 to the fetcher; claim taken from the existing post's source and Oracle's title. A human should open the PDF and confirm wording.
- "Oracle has moved this date out several times before" - from memory of prior announcements; confirm.
- Market Driven Support for 12.1.3 "to end of 2025": from search snippet of Oracle blog (last updated Jan 2025); confirm whether extended (MOS Doc 2829137.1).
- Fusion quarterly update: "test first, production about two weeks later" - cited to Fusion Insider blog (not fetched); confirm interval.
- Fusion native ZATCA / UAE e-invoicing: no Oracle Fusion doc found; post says so and tells reader to ask Oracle. Re-check Fusion Financials for EMEA localisation guide (Saudi/UAE) - Oracle may have shipped something.
- EBS support priced as percentage of licence; Fusion priced per user/metric: general Oracle pricing knowledge, not cited to a price list.
- EBS 11i in Sustaining Support: not separately cited.
- Treet case study described per case-studies-data.js (OMS, EBS DB backend).
