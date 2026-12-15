// Blog posts (/blog and /blog/<slug>). Each post is one entry: the listing card, the article page, the HTML sitemap
// and sitemap.xml entries and its structured data all come from it. `body` is HTML written by us (never visitor
// input). `sources` lists where facts come from; every regulatory fact needs one, and the post says when it was
// last checked. Newest first.
const posts = [
  {
    slug: "zatca-e-invoicing-fatoora-erp",
    title: "ZATCA e-invoicing (Fatoora): a guide for your ERP",
    seoTitle: "ZATCA E-Invoicing Guide: Phase 2 Waves, Clearance, APIs, ERP",
    category: "Tax & e-invoicing",
    date: "2026-12-15",
    author: "OraDigitals team",
    summary: "How Saudi e-invoicing works in practice: Phase 1 and Phase 2, all 25 integration waves with their thresholds and deadlines, clearance and the 24-hour reporting rule, onboarding and CSIDs, the hash chain and QR code, the real Fatoora API endpoints, penalties and the changes your ERP needs.",
    services: ["tax-e-invoicing/zatca-integration","tax-e-invoicing","oracle-erp"],
    caseStudies: [],
    ctaTitle: "Need your ERP connected to ZATCA?",
    sources: [{"label":"ZATCA: E-invoicing roll-out phases (checked 15 Dec 2026)","url":"https://zatca.gov.sa/en/E-Invoicing/Introduction/Pages/Roll-out-phases.aspx"},{"label":"ZATCA: Twenty-fifth wave announcement, 24 Jul 2026","url":"https://zatca.gov.sa/en/MediaCenter/News/Pages/Wave25-E-invoicing.aspx"},{"label":"ZATCA: Twenty-second wave announcement, 21 Mar 2025","url":"https://www.zatca.gov.sa/en/MediaCenter/News/Pages/e-invoicing-wave-22-2025.aspx"},{"label":"ZATCA: Twentieth wave announcement, 2025","url":"https://zatca.gov.sa/en/MediaCenter/News/Pages/e-invoicing-wave-20-2025.aspx"},{"label":"ZATCA: Third wave integration criteria, 2023","url":"https://zatca.gov.sa/en/MediaCenter/News/Pages/news_1023.aspx"},{"label":"EY tax alert: Saudi Arabia announces 25th wave, with table of waves 1 to 24 (10 Aug 2026)","url":"https://taxnews.ey.com/news/2026-1705-saudi-arabia-announces-25th-wave-of-phase-2-e-invoicing-integration"},{"label":"ZATCA: E-invoicing Detailed Technical Guidelines (checked 15 Dec 2026)","url":"https://zatca.gov.sa/en/E-Invoicing/Introduction/Guidelines/Documents/E-invoicing-Detailed-Technical-Guideline.pdf"},{"label":"ZATCA: Electronic Invoice XML Implementation Standard, 19 May 2023","url":"https://zatca.gov.sa/ar/E-Invoicing/SystemsDevelopers/Documents/20230519_ZATCA_Electronic_Invoice_XML_Implementation_Standard_%20vF.pdf"},{"label":"ZATCA: E-invoicing Implementation Resolution, 19 May 2023","url":"https://zatca.gov.sa/en/E-Invoicing/Introduction/LawsAndRegulations/Documents/20230519_E-Invoicing%20Implementation%20Resolution%20English.pdf"},{"label":"ZATCA: Fatoora Portal User Manual (API endpoint list, checked 15 Dec 2026)","url":"https://zatca.gov.sa/en/E-Invoicing/Introduction/Guidelines/Documents/Fatoora_Portal_User_Manual_English.pdf"},{"label":"ZATCA: Developer Portal Manual (checked 15 Dec 2026)","url":"https://zatca.gov.sa/en/E-Invoicing/Introduction/Guidelines/Documents/DEVELOPER-PORTAL-MANUAL.pdf"},{"label":"ZATCA: E-invoicing violations and fines, 16 Nov 2021","url":"https://zatca.gov.sa/en/MediaCenter/News/Pages/E-invoicing-Violations-Fines.aspx"},{"label":"ZATCA: E-invoicing system failure notification service","url":"https://zatca.gov.sa/en/E-Invoicing/FailureNotifications/Pages/VerifyTaxpayer.aspx"}],
    body: `
<p>If you sell in Saudi Arabia and are registered for VAT, your invoicing system now has to talk to the tax authority. A B2B invoice your ERP produces is not a valid tax invoice until ZATCA, the Zakat, Tax and Customs Authority, has checked and stamped it. A till receipt has to reach ZATCA within 24 hours. Each document carries a counter, a hash of the one before it and a cryptographic signature, so a missing or edited invoice shows up.</p>
<p>ZATCA has been pulling businesses into this regime in waves since January 2023, starting with the largest. With <a href="https://zatca.gov.sa/en/MediaCenter/News/Pages/Wave25-E-invoicing.aspx">Wave 25, announced on 24 July 2026</a>, the threshold has fallen to SAR 187,500 of VAT-able revenue, which brings in most VAT-registered small businesses. This guide covers what the rules say, what your system has to produce, the APIs it calls, and the work inside an ERP such as Oracle E-Business Suite or Oracle Fusion Cloud.</p>

<div class="blog-callout"><p><strong>In short:</strong> standard tax invoices (B2B) are <strong>cleared</strong>: sent to ZATCA's Fatoora platform, validated and stamped before the buyer gets them. Simplified tax invoices (B2C) are <strong>reported</strong>: given to the customer at once and sent to ZATCA within 24 hours. Both are UBL 2.1 XML, signed with a certificate (CSID) that ZATCA issues to each invoicing unit, and both carry a QR code.</p></div>

<h2>1. Phase 1 and Phase 2</h2>
<p>Saudi e-invoicing has two phases, both set out on <a href="https://zatca.gov.sa/en/E-Invoicing/Introduction/Pages/Roll-out-phases.aspx">ZATCA's roll-out page</a>.</p>
<h3>Phase 1: Generation, from 4 December 2021</h3>
<p>Since 4 December 2021, every resident VAT-registered taxpayer, and anyone issuing tax invoices on behalf of one, has had to generate and store invoices and credit and debit notes in a compliant electronic solution. Handwritten invoices and invoices typed in Word or Excel stopped counting. Simplified invoices had to carry a QR code with five pieces of data: seller name, VAT number, time stamp, invoice total and VAT total. Phase 1 did not require any connection to ZATCA.</p>
<h3>Phase 2: Integration, from 1 January 2023 in waves</h3>
<p>Phase 2 connects the invoicing solution to Fatoora. Invoices must be produced as XML in ZATCA's format, signed with a cryptographic stamp, chained by hash, and either cleared or reported through ZATCA's API. ZATCA does not switch everyone on at once. It selects taxpayers by VAT-able revenue in given reference years and tells each group directly, <a href="https://zatca.gov.sa/en/MediaCenter/News/Pages/Wave25-E-invoicing.aspx">at least six months before its integration date</a>.</p>

<h2>2. The integration waves and their deadlines</h2>
<p>The table below lists every wave announced so far. A business falls into a wave if its revenue subject to VAT exceeded the threshold in <em>any one</em> of the reference years. Waves 1 to 24 are taken from <a href="https://taxnews.ey.com/news/2026-1705-saudi-arabia-announces-25th-wave-of-phase-2-e-invoicing-integration">EY's summary table of ZATCA's announcements</a>; we checked waves 3, 20, 22 and 25 against ZATCA's own notices (<a href="https://zatca.gov.sa/en/MediaCenter/News/Pages/news_1023.aspx">Wave 3</a>, <a href="https://zatca.gov.sa/en/MediaCenter/News/Pages/e-invoicing-wave-20-2025.aspx">Wave 20</a>, <a href="https://www.zatca.gov.sa/en/MediaCenter/News/Pages/e-invoicing-wave-22-2025.aspx">Wave 22</a>, <a href="https://zatca.gov.sa/en/MediaCenter/News/Pages/Wave25-E-invoicing.aspx">Wave 25</a>).</p>
<table>
  <thead><tr><th>Wave</th><th>VAT-able revenue above</th><th>Reference years</th><th>Integration window</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>SAR 3 billion</td><td>2021</td><td>1 Jan 2023 to 30 Jun 2023</td></tr>
    <tr><td>2</td><td>SAR 500 million</td><td>2021</td><td>1 Jul 2023 to 31 Dec 2023</td></tr>
    <tr><td>3</td><td>SAR 250 million</td><td>2021 or 2022</td><td>1 Oct 2023 to 31 Jan 2024</td></tr>
    <tr><td>4</td><td>SAR 150 million</td><td>2021 or 2022</td><td>1 Nov 2023 to 29 Feb 2024</td></tr>
    <tr><td>5</td><td>SAR 100 million</td><td>2021 or 2022</td><td>1 Dec 2023 to 31 Mar 2024</td></tr>
    <tr><td>6</td><td>SAR 70 million</td><td>2021 or 2022</td><td>1 Jan 2024 to 30 Apr 2024</td></tr>
    <tr><td>7</td><td>SAR 50 million</td><td>2021 or 2022</td><td>1 Feb 2024 to 31 May 2024</td></tr>
    <tr><td>8</td><td>SAR 40 million</td><td>2021 or 2022</td><td>1 Mar 2024 to 30 Jun 2024</td></tr>
    <tr><td>9</td><td>SAR 30 million</td><td>2021 or 2022</td><td>1 Jun 2024 to 30 Sep 2024</td></tr>
    <tr><td>10</td><td>SAR 25 million</td><td>2022 or 2023</td><td>1 Oct 2024 to 31 Dec 2024</td></tr>
    <tr><td>11</td><td>SAR 15 million</td><td>2022 or 2023</td><td>1 Nov 2024 to 31 Jan 2025</td></tr>
    <tr><td>12</td><td>SAR 10 million</td><td>2022 or 2023</td><td>1 Dec 2024 to 28 Feb 2025</td></tr>
    <tr><td>13</td><td>SAR 7 million</td><td>2022 or 2023</td><td>1 Jan 2025 to 31 Mar 2025</td></tr>
    <tr><td>14</td><td>SAR 5 million</td><td>2022 or 2023</td><td>1 Feb 2025 to 30 Apr 2025</td></tr>
    <tr><td>15</td><td>SAR 4 million</td><td>2022 or 2023</td><td>1 Mar 2025 to 31 May 2025</td></tr>
    <tr><td>16</td><td>SAR 3 million</td><td>2022 or 2023</td><td>1 Apr 2025 to 30 Jun 2025</td></tr>
    <tr><td>17</td><td>SAR 2.5 million</td><td>2022 or 2023</td><td>1 May 2025 to 31 Jul 2025</td></tr>
    <tr><td>18</td><td>SAR 2 million</td><td>2022 or 2023</td><td>1 Jun 2025 to 31 Aug 2025</td></tr>
    <tr><td>19</td><td>SAR 1.75 million</td><td>2022 or 2023</td><td>1 Jul 2025 to 30 Sep 2025</td></tr>
    <tr><td>20</td><td>SAR 1.5 million</td><td>2022 or 2023</td><td>1 Aug 2025 to 31 Oct 2025</td></tr>
    <tr><td>21</td><td>SAR 1.25 million</td><td>2022, 2023 or 2024</td><td>1 Sep 2025 to 30 Nov 2025</td></tr>
    <tr><td>22</td><td>SAR 1 million</td><td>2022, 2023 or 2024</td><td>1 Oct 2025 to 31 Dec 2025</td></tr>
    <tr><td>23</td><td>SAR 750,000</td><td>2022, 2023 or 2024</td><td>1 Jan 2026 to 31 Mar 2026</td></tr>
    <tr><td>24</td><td>SAR 375,000</td><td>2022, 2023 or 2024</td><td>1 Apr 2026 to 30 Jun 2026</td></tr>
    <tr><td>25</td><td>SAR 187,500</td><td>2022, 2023, 2024 or 2025</td><td>By 1 Feb 2027</td></tr>
  </tbody>
</table>
<p>Two things in that table catch people out. First, the test is "any one year", so a business whose revenue dipped in 2024 is still in the wave its 2022 figure put it in. Second, the reference years move: Wave 25 is the first to count 2025 revenue. If your 2025 VAT-able revenue passed SAR 187,500 for the first time, you are in Wave 25 and your deadline is 1 February 2027. ZATCA tells selected taxpayers directly, and the Fatoora portal shows your wave, but do not wait for the letter to start planning. The window between notice and deadline is six months, and the ERP work described below rarely fits in less.</p>

<h2>3. Clearance and reporting</h2>
<p>Phase 2 treats the two kinds of tax invoice differently. The difference decides how your sales process behaves when ZATCA is slow or rejects a document.</p>
<figure class="blog-split" aria-label="Clearance and reporting">
<div class="split-from"><strong>Your ERP or POS issues a document</strong></div>
<div class="split-branches split-2">
<div><span class="split-tag">Standard tax invoice (B2B, B2G)</span><strong>Clearance</strong><span>Sent to Fatoora first. ZATCA validates it, applies its own cryptographic stamp and QR code and returns it. Only the cleared invoice is valid and may go to the buyer.</span></div>
<div><span class="split-tag">Simplified tax invoice (B2C)</span><strong>Reporting</strong><span>Signed by your own system with its QR code and handed to the customer straight away, then reported to Fatoora within 24 hours.</span></div>
</div><figcaption>Credit and debit notes follow the route of the invoice type they adjust.</figcaption></figure>
<h3>The 24-hour reporting rule</h3>
<p>ZATCA's <a href="https://zatca.gov.sa/en/E-Invoicing/Introduction/Guidelines/Documents/E-invoicing-Detailed-Technical-Guideline.pdf">Detailed Technical Guidelines</a> state that the regulations allow sellers to submit simplified documents (B2C) within 24 hours of the transaction being completed. In practice this means a till or webshop can keep selling through a short network outage, queue the signed XML locally and send it later, but the queue must drain within a day. A reporting job that runs once a night is cutting it fine; one that runs every few minutes is safer.</p>
<h3>What ZATCA sends back</h3>
<p>Every submission ends in one of three outcomes: accepted, accepted with warnings, or rejected with errors. The guidelines are clear on the difference: an error is a validation failure on a rejected document, a warning is a validation failure on an accepted one, and a single error rejects the whole document. Warnings should still be fixed, because the same rule can become an error in a later version of the validation set.</p>
<table>
  <thead><tr><th></th><th>Standard tax invoice (B2B)</th><th>Simplified tax invoice (B2C)</th></tr></thead>
  <tbody>
    <tr><td>Buyer</td><td>A business or government entity</td><td>A consumer</td></tr>
    <tr><td>ZATCA route</td><td>Clearance, before the buyer receives it</td><td>Reporting, within 24 hours</td></tr>
    <tr><td>Who stamps it</td><td>ZATCA, on clearance</td><td>Your system, with its own CSID</td></tr>
    <tr><td>QR code</td><td>Generated by ZATCA on clearance</td><td>Generated by your system, tags 1 to 9</td></tr>
    <tr><td>If rejected</td><td>Not a valid tax invoice; fix and submit a new document</td><td>Already with the customer; fix the cause and submit a corrected document</td></tr>
    <tr><td>Invoice type code</td><td><code>388</code> with name <code>0100000</code></td><td><code>388</code> with name <code>0200000</code></td></tr>
  </tbody>
</table>
<p>One more case is worth knowing. If ZATCA turns clearance off, the clearance API answers with HTTP 303 and a message telling you to send standard invoices through the reporting API instead, according to the guidelines. Your integration should handle that response rather than treat it as a failure.</p>

<h2>4. What a Phase 2 invoice contains</h2>
<h3>XML based on UBL 2.1</h3>
<p>The invoice itself is an XML file following the OASIS Universal Business Language (UBL) 2.1 schema, restricted and extended by ZATCA's <a href="https://zatca.gov.sa/ar/E-Invoicing/SystemsDevelopers/Documents/20230519_ZATCA_Electronic_Invoice_XML_Implementation_Standard_%20vF.pdf">XML Implementation Standard</a>. Fatoora validates each document against the UBL 2.1 XSD, a subset of the European EN 16931 business rules, and a set of KSA-specific rules that override EN 16931 where the two overlap, as the <a href="https://zatca.gov.sa/en/E-Invoicing/Introduction/Guidelines/Documents/DEVELOPER-PORTAL-MANUAL.pdf">Developer Portal Manual</a> describes. It then checks the QR code and the cryptographic stamp.</p>
<p>The document type sits in <code>cbc:InvoiceTypeCode</code>. The code is <code>388</code> for a tax invoice, <code>381</code> for a credit note, <code>383</code> for a debit note and <code>386</code> for a prepayment invoice. The <code>name</code> attribute is a seven-character flag string whose first two characters say standard (<code>01</code>) or simplified (<code>02</code>). Credit and debit notes must carry the reason for issue and a reference to the original invoice.</p>
<h3>PDF/A-3 for people</h3>
<p>ZATCA's <a href="https://zatca.gov.sa/en/E-Invoicing/Introduction/LawsAndRegulations/Documents/20230519_E-Invoicing%20Implementation%20Resolution%20English.pdf">Implementation Resolution</a> allows invoices to be generated as XML or as PDF/A-3 with the XML embedded. PDF/A-3 is an archival PDF format that can carry attachments, so the buyer gets a readable page and the legally relevant XML in one file. What goes to ZATCA is always the XML, never the PDF. The guidelines also note that invoices must be in Arabic; they may be bilingual.</p>
<h3>The integrity fields: UUID, ICV and PIH</h3>
<ul>
  <li><strong>UUID</strong> (<code>cbc:UUID</code>): a unique identifier generated by your system for every document.</li>
  <li><strong>Invoice counter value, ICV</strong> (KSA-16): a number your invoicing unit increments for every document it produces. ZATCA's FAQ in the guidelines says an ICV may never be reused, including after a rejection.</li>
  <li><strong>Previous invoice hash, PIH</strong> (KSA-13): the SHA-256 hash of the previous document from the same unit, Base64 encoded. For the first document the standard gives a fixed value, the Base64 of the SHA-256 hash of "0", which begins <code>NWZlY2ViNjZm</code>.</li>
  <li><strong>Invoice hash</strong>: the SHA-256 hash of the canonicalised invoice, which goes into the signature, the QR code and the API request.</li>
  <li><strong>Cryptographic stamp</strong>: an ECDSA signature over the invoice hash, made with the private key that matches your CSID.</li>
</ul>
<p>The chain has a subtlety that trips up many first builds. ZATCA tracks the hash of rejected documents too. If document 2 is rejected, document 3 still carries document 2's hash as its PIH, and the corrected resubmission of document 2 becomes document 4, with document 3's hash. The guidelines spell this out with exactly that example. The corrected document gets a new UUID, a new ICV and a new time stamp. For a B2B invoice the date is also updated, because an uncleared invoice was never a valid tax invoice; for a B2C invoice the date stays as the date of the sale.</p>
<figure class="blog-code"><figcaption>Key elements of a simplified tax invoice (illustrative values, signature and lines omitted)</figcaption><pre><code>&lt;Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" ...&gt;
  &lt;cbc:ProfileID&gt;reporting:1.0&lt;/cbc:ProfileID&gt;
  &lt;cbc:ID&gt;SME00062&lt;/cbc:ID&gt;
  &lt;cbc:UUID&gt;6f4d20e0-6bfe-4a80-9389-7dabe6620f12&lt;/cbc:UUID&gt;
  &lt;cbc:IssueDate&gt;2026-12-15&lt;/cbc:IssueDate&gt;
  &lt;cbc:IssueTime&gt;10:42:00&lt;/cbc:IssueTime&gt;
  &lt;cbc:InvoiceTypeCode name="0200000"&gt;388&lt;/cbc:InvoiceTypeCode&gt;
  &lt;cbc:DocumentCurrencyCode&gt;SAR&lt;/cbc:DocumentCurrencyCode&gt;
  &lt;cbc:TaxCurrencyCode&gt;SAR&lt;/cbc:TaxCurrencyCode&gt;
  &lt;cac:AdditionalDocumentReference&gt;
    &lt;cbc:ID&gt;ICV&lt;/cbc:ID&gt;
    &lt;cbc:UUID&gt;62&lt;/cbc:UUID&gt;
  &lt;/cac:AdditionalDocumentReference&gt;
  &lt;cac:AdditionalDocumentReference&gt;
    &lt;cbc:ID&gt;PIH&lt;/cbc:ID&gt;
    &lt;cac:Attachment&gt;
      &lt;cbc:EmbeddedDocumentBinaryObject mimeCode="text/plain"&gt;NWZlY2ViNjZm...&lt;/cbc:EmbeddedDocumentBinaryObject&gt;
    &lt;/cac:Attachment&gt;
  &lt;/cac:AdditionalDocumentReference&gt;
  &lt;cac:AdditionalDocumentReference&gt;
    &lt;cbc:ID&gt;QR&lt;/cbc:ID&gt;
    ...
  &lt;/cac:AdditionalDocumentReference&gt;
  ...
  &lt;cac:TaxTotal&gt;
    &lt;cbc:TaxAmount currencyID="SAR"&gt;150.00&lt;/cbc:TaxAmount&gt;
  &lt;/cac:TaxTotal&gt;
  &lt;cac:LegalMonetaryTotal&gt;
    &lt;cbc:TaxExclusiveAmount currencyID="SAR"&gt;1000.00&lt;/cbc:TaxExclusiveAmount&gt;
    &lt;cbc:TaxInclusiveAmount currencyID="SAR"&gt;1150.00&lt;/cbc:TaxInclusiveAmount&gt;
    &lt;cbc:PayableAmount currencyID="SAR"&gt;1150.00&lt;/cbc:PayableAmount&gt;
  &lt;/cac:LegalMonetaryTotal&gt;
&lt;/Invoice&gt;</code></pre></figure>

<h2>5. The QR code, field by field</h2>
<p>The QR code is a Base64 string of up to 700 characters. Inside, each field is encoded as TLV: one byte for the tag, one byte for the length of the UTF-8 value, then the value itself, with no separators. The <a href="https://zatca.gov.sa/en/E-Invoicing/Introduction/Guidelines/Documents/E-invoicing-Detailed-Technical-Guideline.pdf">technical guidelines</a> define nine tags.</p>
<table>
  <thead><tr><th>Tag</th><th>Content</th><th>Required since</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>Seller's name</td><td>4 Dec 2021 (Phase 1)</td></tr>
    <tr><td>2</td><td>Seller's VAT registration number</td><td>4 Dec 2021</td></tr>
    <tr><td>3</td><td>Time stamp of the invoice (date and time)</td><td>4 Dec 2021</td></tr>
    <tr><td>4</td><td>Invoice total including VAT</td><td>4 Dec 2021</td></tr>
    <tr><td>5</td><td>VAT total</td><td>4 Dec 2021</td></tr>
    <tr><td>6</td><td>Hash of the XML invoice</td><td>Phase 2, in waves</td></tr>
    <tr><td>7</td><td>ECDSA signature</td><td>Phase 2</td></tr>
    <tr><td>8</td><td>ECDSA public key</td><td>Phase 2</td></tr>
    <tr><td>9</td><td>For simplified invoices and their notes: ZATCA's signature of the stamp's public key</td><td>Phase 2</td></tr>
  </tbody>
</table>
<p>Here is how the first five tags look for a SAR 1,000 sale with 15% VAT. The seller name "Example Trading Co" is 18 bytes, so the first TLV group is <code>01 12</code> followed by those 18 bytes; the VAT number is 15 bytes, so the next group starts <code>02 0f</code>.</p>
<figure class="blog-code"><figcaption>Tags 1 to 5 encoded as TLV and Base64 (illustrative seller and VAT number)</figcaption><pre><code>Tag 1  Seller name   Example Trading Co
Tag 2  VAT number    399999999900003
Tag 3  Time stamp    2026-12-15T10:42:00
Tag 4  Total         1150.00
Tag 5  VAT           150.00

Hex start: 01 12 45 78 61 6d 70 6c 65 20 54 72 61 64 69 6e 67 20 43 6f 02 0f ...
Base64:    ARJFeGFtcGxlIFRyYWRpbmcgQ28CDzM5OTk5OTk5OTkwMDAwMwMTMjAyNi0xMi0xNVQxMDo0MjowMAQHMTE1MC4wMAUGMTUwLjAw</code></pre></figure>
<p>A common bug is computing the length in characters rather than bytes. Arabic seller names take two bytes per letter in UTF-8, so a 20-letter Arabic name has a length byte of about 40, not 20. The guidelines list "not using UTF-8 encoding for Arabic text" among the usual QR errors.</p>

<h2>6. Onboarding: OTP, CSR and CSIDs</h2>
<p>Each e-invoice generation solution unit (EGS unit) must be onboarded separately. An EGS unit can be an ERP instance, a branch's billing server or a single POS terminal. Onboarding gives each unit its own certificate, the Cryptographic Stamp Identifier (CSID).</p>
<figure class="blog-flow" aria-label="Onboarding an invoicing unit to Fatoora"><ol>
<li><strong>Generate an OTP</strong><span>on the Fatoora portal, for one or more EGS units</span></li>
<li><strong>Create a key pair and CSR</strong><span>on the EGS unit, with your VAT number and unit details</span></li>
<li><strong>Get a compliance CSID</strong><span>by sending the CSR and OTP to the compliance API</span></li>
<li><strong>Pass compliance checks</strong><span>sample standard and simplified invoices, credit and debit notes</span></li>
<li><strong>Get a production CSID</strong><span>from the production CSID API; the unit can go live</span></li>
</ol><figcaption>Source: ZATCA Detailed Technical Guidelines and Developer Portal Manual.</figcaption></figure>
<p>A few rules from the guidelines matter for planning. OTPs are issued only through the portal (there is no API for them), are valid for one hour, and can be requested up to 100 at a time, which helps a retailer with many tills. The CSR is a standard certificate signing request generated with your private key; the private key never leaves your system. The compliance CSID returns a <code>binarySecurityToken</code> and a <code>secret</code>, which are used as the username and password (HTTP Basic authentication) on the later calls. Production CSIDs expire, and the portal has a separate renewal flow that starts with a new OTP. Put the expiry date of every unit's certificate in someone's calendar: an expired CSID stops that unit from clearing or reporting.</p>

<h2>7. The Fatoora API endpoints</h2>
<p>ZATCA runs three environments: the developer portal sandbox, a simulation environment that mirrors production, and production itself (called <code>core</code>). The <a href="https://zatca.gov.sa/en/E-Invoicing/Introduction/Guidelines/Documents/Fatoora_Portal_User_Manual_English.pdf">Fatoora Portal User Manual</a> lists the production and simulation endpoints:</p>
<table>
  <thead><tr><th>Purpose</th><th>Production endpoint</th></tr></thead>
  <tbody>
    <tr><td>Request a compliance CSID (CSR + OTP)</td><td><code>https://gw-fatoora.zatca.gov.sa/e-invoicing/core/compliance</code></td></tr>
    <tr><td>Submit compliance-check documents</td><td><code>.../e-invoicing/core/compliance/invoices</code></td></tr>
    <tr><td>Request or renew a production CSID</td><td><code>.../e-invoicing/core/production/csids</code></td></tr>
    <tr><td>Report a simplified document</td><td><code>.../e-invoicing/core/invoices/reporting/single</code></td></tr>
    <tr><td>Clear a standard document</td><td><code>.../e-invoicing/core/invoices/clearance/single</code></td></tr>
  </tbody>
</table>
<p>The simulation endpoints are the same with <code>simulation</code> in place of <code>core</code>. All calls carry an <code>Accept-Version: V2</code> header; the Developer Portal Manual notes that V2 is currently the only valid version. The clearance call also takes a <code>Clearance-Status</code> header set to <code>1</code>, according to the portal's API documentation as reproduced by integrators; check the current Swagger page before you build. The request body for both reporting and clearance has three fields: <code>invoiceHash</code>, <code>uuid</code> and <code>invoice</code>, the last being the signed XML in Base64.</p>
<figure class="blog-code"><figcaption>Clearance request (illustrative values, Base64 shortened)</figcaption><pre><code>POST https://gw-fatoora.zatca.gov.sa/e-invoicing/core/invoices/clearance/single
Accept-Version: V2
Accept-Language: en
Clearance-Status: 1
Authorization: Basic &lt;base64(binarySecurityToken:secret)&gt;
Content-Type: application/json

{
  "invoiceHash": "PEbWrjf0wL4sQ1x7lXQm2Yb0cN8aZs0R4nK6Qv1Hk3E=",
  "uuid": "8e6000cf-1a98-4174-b3e7-b5d5954bc10d",
  "invoice": "PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4..."
}</code></pre></figure>
<figure class="blog-code"><figcaption>Clearance response: cleared (illustrative)</figcaption><pre><code>HTTP/1.1 200 OK
{
  "validationResults": {
    "infoMessages": [
      { "type": "INFO", "code": "XSD_ZATCA_VALID", "category": "XSD validation",
        "message": "Complied with UBL 2.1 standards in line with ZATCA specifications",
        "status": "PASS" }
    ],
    "warningMessages": [],
    "errorMessages": [],
    "status": "PASS"
  },
  "clearanceStatus": "CLEARED",
  "clearedInvoice": "PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4..."
}</code></pre></figure>
<p>A rejected clearance comes back with HTTP 400, <code>"clearanceStatus": "NOT_CLEARED"</code>, a validation status of <code>ERROR</code> and the reasons in <code>errorMessages</code>; there is no cleared invoice. The reporting endpoint returns <code>"reportingStatus": "REPORTED"</code> or <code>"NOT_REPORTED"</code> in the same structure. The Developer Portal Manual lists the reporting response codes as 200 (accepted), 202 (accepted with warnings), 303 (a standard invoice sent while clearance is active), 400 (invalid request) and 500 (server error). Your integration should store the full response against each invoice: the cleared XML is the legal invoice for B2B, and the messages are your audit trail.</p>

<h2>8. A worked example</h2>
<p>A Riyadh distributor sells 40 cartons of cleaning products to a hotel at SAR 25 each and sells a mop to a walk-in customer for SAR 40. Both are standard-rated at 15%.</p>
<p><strong>The hotel invoice (B2B).</strong> Net SAR 1,000.00, VAT SAR 150.00, total SAR 1,150.00. The ERP builds the XML with type <code>388</code>, name <code>0100000</code>, the hotel's VAT number and address, ICV 1,041 and the PIH of invoice 1,040. It signs the document, hashes it and calls the clearance API. ZATCA returns <code>CLEARED</code> with its stamp and QR code in the XML. The ERP stores the cleared XML, renders a PDF/A-3 with it embedded and only then emails the hotel. If ZATCA had returned an error, say a missing buyer street name, the invoice would never have been valid: the clerk fixes the customer record and the ERP issues a fresh document with ICV 1,042, a new UUID and today's date.</p>
<p><strong>The till receipt (B2C).</strong> Net SAR 34.78, VAT SAR 5.22, total SAR 40.00 (VAT-inclusive pricing, 40 / 1.15, rounded to the halala). The POS builds the XML with name <code>0200000</code>, signs it with its own CSID, prints the receipt with a QR code holding all nine tags and queues the XML. Two minutes later the background job calls the reporting API and gets <code>REPORTED</code>. Had the shop's internet been down, the job would retry, and the deadline would be 24 hours from the sale.</p>
<p>Note the rounding. ZATCA's business rules check that line amounts, VAT per category and document totals agree to two decimals. An ERP that rounds VAT per line and another that rounds per document can differ by a halala on a long invoice, and that halala is enough for a rejection. Decide your rounding method once and test it on invoices with many lines.</p>

<h2>9. Penalties</h2>
<p>ZATCA's <a href="https://zatca.gov.sa/en/MediaCenter/News/Pages/E-invoicing-Violations-Fines.aspx">announcement of 16 November 2021</a> set out the e-invoicing violations: SAR 5,000 for not issuing electronic invoices, SAR 10,000 for deleting or amending an electronic invoice after issue, and a warning (not a fine) for a missing QR code on a simplified invoice, a missing buyer VAT number, or failing to tell ZATCA about a malfunction that stops invoicing. Fines depend on the type of violation and how often it is repeated. ZATCA has since revised its VAT field-violation schedule, and current practice is reported to start with a notice and escalate on repeat; confirm the amounts that apply to you with ZATCA or your tax adviser before relying on any figure.</p>
<p>If your solution breaks down, ZATCA expects you to report it through its <a href="https://zatca.gov.sa/en/E-Invoicing/FailureNotifications/Pages/VerifyTaxpayer.aspx">failure notification service</a>, and once the system is back, to clear or report every transaction from the downtime in compliant XML.</p>

<h2>10. What changes inside your ERP</h2>
<h3>Billing waits for ZATCA</h3>
<p>For B2B, the invoice is not final until clearance returns. In Oracle EBS Receivables or Fusion Receivables that usually means a status between "complete" and "sent to customer", a transmission job, and a step that stores the cleared XML and PDF. Your process needs an answer for a rejection (who fixes it, how fast) and for an outage (do you hold the delivery, or hold the invoice?).</p>
<h3>Sequences belong to the invoicing unit</h3>
<p>The ICV and the hash chain are per EGS unit, and they must never fork. Two application servers writing invoices for the same unit in parallel will break the chain. Either onboard each server as its own unit or serialise signing through one service.</p>
<h3>Master data is checked</h3>
<p>Buyer VAT numbers, Saudi national address fields (building number, street, district, city, postal code), item names, VAT category codes and exemption reason codes all go through validation. Data that was tolerated on a printed invoice now causes a rejection. Clean customer records before go-live, not after the first week of errors.</p>
<h3>No cancellations</h3>
<p>An issued invoice cannot be deleted or edited. Corrections go through credit and debit notes that reference the original invoice and state the reason, which also clears and reports like any other document.</p>
<h3>Archive the XML</h3>
<p>Keep the signed or cleared XML for every document, together with ZATCA's response. The PDF is a convenience copy; the XML is what an auditor will ask for.</p>
<h3>Watch the queues</h3>
<p>Someone should look every day at documents that are pending, rejected or carrying warnings, and at certificate expiry dates. A small dashboard on those four numbers prevents most surprises.</p>

<h2>11. Ways to connect</h2>
<p>There are two common routes. You can build the integration into the ERP: the ERP generates the XML, signs it and calls Fatoora itself, which gives full control and no per-invoice fees but puts the cryptography, the chain and the upkeep of ZATCA's rule changes on your side. Or you can place a middleware or e-invoicing provider between ERP and ZATCA: the ERP sends clean invoice data, the provider builds, signs and submits. That is quicker to start, but the ERP still has to produce complete data, store the result and handle rejections. For Oracle EBS and Fusion Cloud both routes are used; the right one depends on volumes, how many invoicing units you have and who will maintain the integration.</p>

<h2>12. Questions to answer before you start</h2>
<ul>
  <li>Which wave are you in, and what is your integration deadline?</li>
  <li>How many EGS units do you have: ERP instances, branches, POS terminals, webshops?</li>
  <li>Which documents are standard and which are simplified, and where is each one issued?</li>
  <li>Where do the counter and the previous hash live, and can two processes ever write them at once?</li>
  <li>Who fixes a rejected invoice, and within what time?</li>
  <li>What happens to B2B deliveries and B2C sales when Fatoora cannot be reached?</li>
  <li>Who renews the certificates, and when do they expire?</li>
</ul>

<h2>Where to start</h2>
<p>List every place your business issues an invoice, credit note or debit note, and mark each one standard or simplified. That list tells you how many units must be onboarded, which route each document takes and where the ERP work sits. Then pull twenty recent B2B invoices and check each buyer's VAT number and national address against what ZATCA requires; the gaps you find there are the first rejections you would otherwise meet in production.</p>
`,
  },
  {
    slug: "uae-e-invoicing-fta-erp",
    title: "UAE e-invoicing: what the rules require and how to prepare your ERP",
    seoTitle: "UAE E-Invoicing Guide: Decisions 243/244, ASPs, PINT AE, ERP",
    category: "Tax & e-invoicing",
    date: "2026-12-15",
    author: "OraDigitals team",
    summary: "From 1 January 2027, UAE businesses with revenue of AED 50 million or more must exchange invoices as PINT AE XML over Peppol through an Accredited Service Provider. The decisions, the amended deadlines, exclusions, the five-corner model, mandatory fields, penalties and the changes your ERP needs, with a sample invoice.",
    services: ["tax-e-invoicing/dubai-fta-integration","tax-e-invoicing","oracle-erp"],
    caseStudies: ["investmenter-dubai"],
    ctaTitle: "Preparing your ERP for UAE e-invoicing?",
    sources: [{"label":"UAE Ministry of Finance: eInvoicing programme page (checked 15 Dec 2026)","url":"https://mof.gov.ae/en/about-us/initiatives/einvoicing/"},{"label":"Ministerial Decision No. 243 of 2025 on the Electronic Invoicing System","url":"https://mof.gov.ae/wp-content/uploads/2025/09/Ministerial-Decision-no.-243-of-2025-on-the-Electronic-Invoicing-System.pdf"},{"label":"Ministerial Decision No. 244 of 2025 on the Implementation of the Electronic Invoicing System","url":"https://mof.gov.ae/wp-content/uploads/2025/09/Ministerial-Decision-No.-244-of-2025-on-the-Implementation-of-the-Electronic-Invoicing-System.pdf"},{"label":"Ministerial Decision No. 66 of 2026 amending Decision 244 of 2025 (ASP deadline), May 2026","url":"https://mof.gov.ae/wp-content/uploads/2026/05/Ministerial-Resolution-No.-66-of-2026-Amending-Certain-Provisions-of-Ministerial-Resolution-No.-244-of-2025-Regarding-the-Implementation-of-the-Electronic-Invoicing-System-En-20260514.pdf"},{"label":"Ministry of Finance: targeted amendments to eInvoicing decisions (news)","url":"https://mof.gov.ae/en/news/ministry-of-finance-announces-targeted-amendments-to-einvoicing-system-decisions/"},{"label":"Ministerial Decision No. 197 of 2026 amending Decision 243 of 2025, in force 1 Oct 2026","url":"https://mof.gov.ae/wp-content/uploads/2026/10/Ministerial-Decision-No.-197-of-2026-%E2%80%93-Amending-Certain-Provisions-of-Ministerial-Decision-No.-243-of-2025-on-the-Electronic-Invoicing-System_En.pdf"},{"label":"Ministry of Finance: Decision No. 168 of 2026 on accreditation of service providers (news, 9 Oct 2026)","url":"https://mof.gov.ae/en/news/ministry-of-finance-issues-decision-on-accreditation-of-einvoicing-service-providers-under-updated-regulatory-framework/"},{"label":"Ministry of Finance: list of Accredited Service Providers (checked 15 Dec 2026)","url":"https://mof.gov.ae/en/about-us/initiatives/einvoicing/einvoicing-accredited-service-providers-asps/"},{"label":"Ministry of Finance: UAE Electronic Invoicing Guidelines, v2.1, 25 Nov 2026","url":"https://mof.gov.ae/wp-content/uploads/2026/10/UAE-Electronic-Invoicing-Guidelines_En.pdf"},{"label":"Ministry of Finance: UAE Electronic Invoice Mandatory Fields, v1.1, 28 Oct 2026","url":"https://mof.gov.ae/wp-content/uploads/2026/10/UAE-Electronic-Invoice-Mandatory-Field-Requirements.pdf"},{"label":"Ministry of Finance: updated administrative penalties for eInvoicing (news, 30 Oct 2026)","url":"https://mof.gov.ae/en/news/mof-announces-updated-administrative-penalties-related-to-the-uae-einvoicing-system-to-enhance-clarity-and-support-business-compliance/"},{"label":"OpenPeppol: PINT AE billing specification, syntax (v1.0.4, checked 15 Dec 2026)","url":"https://docs.peppol.eu/poac/ae/pint-ae/trn-invoice/syntax/"}],
    body: `
<p>Until now a UAE tax invoice could be a PDF attached to an email. For larger businesses that ends on 1 January 2027. From that date, a business with revenue of AED 50 million or more must issue its B2B and B2G invoices as structured XML, send them through an Accredited Service Provider over the Peppol network, and have the tax data reported to the Federal Tax Authority (FTA). Smaller businesses follow on 1 July 2027 and government entities on 1 October 2027.</p>
<p>The rules have also moved since they were first published. The deadline for appointing a provider was pushed back, the issuing window changed from 14 days to 14 business days, intra-group transactions got a two-year exclusion, and the penalty decision was replaced. This guide is based on the decisions and Ministry of Finance documents as they stood on 15 December 2026, and every date links to its source.</p>

<div class="blog-callout"><p><strong>In short:</strong> you will not connect to the FTA yourself. You appoint one <strong>Accredited Service Provider (ASP)</strong> for both sending and receiving. Your ERP sends each invoice to the ASP, which validates it, converts it to PINT AE XML if needed, delivers it to the buyer's ASP over Peppol and reports the tax data to the FTA. There is no QR code and no FTA approval before delivery. Sales to consumers are outside the system for now.</p></div>

<h2>1. The legal basis</h2>
<p>Four instruments set the rules, all published on the <a href="https://mof.gov.ae/en/about-us/initiatives/einvoicing/">Ministry of Finance eInvoicing page</a>:</p>
<ul>
  <li><strong><a href="https://mof.gov.ae/wp-content/uploads/2025/09/Ministerial-Decision-no.-243-of-2025-on-the-Electronic-Invoicing-System.pdf">Ministerial Decision No. 243 of 2025</a></strong> on the Electronic Invoicing System: who is covered, what must be issued, exclusions, storage. Amended by <a href="https://mof.gov.ae/wp-content/uploads/2026/10/Ministerial-Decision-No.-197-of-2026-%E2%80%93-Amending-Certain-Provisions-of-Ministerial-Decision-No.-243-of-2025-on-the-Electronic-Invoicing-System_En.pdf">Ministerial Decision No. 197 of 2026</a>, in force from 1 October 2026.</li>
  <li><strong><a href="https://mof.gov.ae/wp-content/uploads/2025/09/Ministerial-Decision-No.-244-of-2025-on-the-Implementation-of-the-Electronic-Invoicing-System.pdf">Ministerial Decision No. 244 of 2025</a></strong> on implementation: pilot, voluntary phase and the mandatory timeline. Amended by <a href="https://mof.gov.ae/wp-content/uploads/2026/05/Ministerial-Resolution-No.-66-of-2026-Amending-Certain-Provisions-of-Ministerial-Resolution-No.-244-of-2025-Regarding-the-Implementation-of-the-Electronic-Invoicing-System-En-20260514.pdf">Ministerial Decision No. 66 of 2026</a>.</li>
  <li><strong>Ministerial Decision No. 168 of 2026</strong> on accrediting service providers, which <a href="https://mof.gov.ae/en/news/ministry-of-finance-issues-decision-on-accreditation-of-einvoicing-service-providers-under-updated-regulatory-framework/">replaced Decision No. 64 of 2025 from 1 October 2026</a>.</li>
  <li><strong>A Cabinet Decision on administrative penalties</strong>, which <a href="https://mof.gov.ae/en/news/mof-announces-updated-administrative-penalties-related-to-the-uae-einvoicing-system-to-enhance-clarity-and-support-business-compliance/">replaced Cabinet Decision No. 106 of 2025</a> (announced 30 October 2026).</li>
</ul>
<p>The VAT Decree-Law was also amended so that a tax invoice includes an electronic invoice. The Ministry's <a href="https://mof.gov.ae/wp-content/uploads/2026/10/UAE-Electronic-Invoicing-Guidelines_En.pdf">Electronic Invoicing Guidelines</a> (version 2.1, 25 November 2026) explain how it all fits together, and the <a href="https://mof.gov.ae/wp-content/uploads/2026/10/UAE-Electronic-Invoice-Mandatory-Field-Requirements.pdf">Mandatory Fields document</a> (version 1.1, 28 October 2026) lists the data each invoice must carry.</p>

<h2>2. Who is covered, and when</h2>
<p>E-invoicing applies to any person doing business in the UAE, in respect of every business transaction, whether or not they are registered for VAT and whether or not they are established in the UAE, unless a transaction is specifically excluded. That is wider than many expect. A business below the VAT registration threshold, or one making only exempt supplies, is still in scope for its B2B sales; its invoices are "commercial invoices" rather than tax invoices, but they still go through the system.</p>
<table>
  <thead><tr><th>Who</th><th>Appoint an ASP by</th><th>Go live by</th></tr></thead>
  <tbody>
    <tr><td>Pilot (Taxpayer Working Group, by invitation and written agreement)</td><td>n/a</td><td>From 1 July 2026</td></tr>
    <tr><td>Any business, voluntarily</td><td>n/a</td><td>From 1 July 2026</td></tr>
    <tr><td>Revenue of AED 50 million or more</td><td>30 October 2026 (was 31 July 2026)</td><td>1 January 2027</td></tr>
    <tr><td>Revenue below AED 50 million</td><td>31 March 2027</td><td>1 July 2027</td></tr>
    <tr><td>Government entities</td><td>31 March 2027</td><td>1 October 2027</td></tr>
  </tbody>
</table>
<p>The original Decision 244 set 31 July 2026 for large businesses to appoint an ASP. <a href="https://mof.gov.ae/en/news/ministry-of-finance-announces-targeted-amendments-to-einvoicing-system-decisions/">Decision 66 of 2026 moved that to 30 October 2026</a> and left the 1 January 2027 go-live date unchanged. If you are in the first group and have not appointed a provider yet, you are already late.</p>
<p>"Revenue" is defined in Decision 244 as gross income in the most recent accounting period, based on financial statements, or on other documentation acceptable to the FTA where there are none. Voluntary adopters must meet all the technical requirements, but penalties only apply from the date the business is mandatorily required to comply.</p>

<h2>3. What is excluded</h2>
<p>As amended by Decision 197 of 2026, Article 4 of Decision 243 excludes:</p>
<ul>
  <li>Transactions by government entities in a sovereign capacity that do not compete with the private sector.</li>
  <li>International passenger air transport where an electronic ticket is issued, and ancillary airline services where an electronic miscellaneous document is issued.</li>
  <li>International air transport of goods where an airway bill is issued, for 24 months from the date the system becomes effective.</li>
  <li>Financial services that are exempt from VAT, or zero-rated, under Article 42 of the VAT Executive Regulation.</li>
  <li>Transactions between members of the same VAT tax group, for 24 months from 1 January 2027.</li>
  <li>Anything else the Minister decides.</li>
</ul>
<p>Sales to consumers are handled separately. Decision 244 says business-to-consumer transactions are not subject to the system, and a business making only such sales is not subject to it, until the Minister decides otherwise. The Guidelines add that supplies to natural persons not in business are out of scope even when a billing agent invoices them. There is no B2C date yet. Any business can still opt in for excluded transactions, in which case the rules apply to them except the penalties.</p>

<h2>4. The five-corner model</h2>
<p>The UAE uses a decentralised model the Guidelines call the five-corner model: supplier (corner 1), supplier's ASP (corner 2), buyer's ASP (corner 3), buyer (corner 4), and the FTA (corner 5).</p>
<figure class="blog-flow" aria-label="The five-corner model"><ol>
<li><strong>1. Supplier's ERP</strong><span>sends invoice data to its ASP in an agreed format</span></li>
<li><strong>2. Supplier's ASP</strong><span>validates, converts to PINT AE XML, sends over Peppol, reports tax data to the FTA</span></li>
<li><strong>3. Buyer's ASP</strong><span>validates, confirms to corner 2, reports tax data to the FTA</span></li>
<li><strong>4. Buyer's ERP</strong><span>receives the invoice in the format agreed with its ASP</span></li>
<li><strong>5. FTA</strong><span>confirms receipt of the tax data to both ASPs</span></li>
</ol><figcaption>Confirmations flow back to the supplier and buyer through their ASPs. Source: UAE Electronic Invoicing Guidelines.</figcaption></figure>
<p>Two details from the Guidelines matter for system design. First, if the buyer's ASP finds the invoice invalid, it tells the supplier's ASP and the FTA, and reports no tax data; your ERP must be able to receive that rejection and act on it. Second, a business must appoint <em>one</em> ASP for both sending (receivables) and receiving (payables). You cannot use one provider for sales and another for purchases.</p>
<p>Each participant is identified on Peppol by an electronic address: the scheme <code>0235</code> followed by its 10-digit Tax Identification Number (TIN). The Mandatory Fields document states the TIN is the first 10 digits of the Corporate Tax TRN, and that a member of a tax group uses its own number, not the group representative's. A business in scope that has no TIN must register with the FTA to get one. Onboarding with an ASP is started by the business through EmaraTax, the FTA's portal, not by the ASP.</p>
<p>What if your buyer is not on the system yet? The Guidelines say you still issue the electronic invoice, using the predefined endpoint <code>0235:9900000098</code> as the buyer's address, and also give the buyer a regular tax invoice (for example a PDF) so it can recover input tax.</p>

<h2>5. Timing rules</h2>
<ul>
  <li><strong>Issuing.</strong> Where the issuer is VAT-registered, the electronic invoice or credit note must be issued and transmitted within the timeline in the VAT Law. Otherwise, Decision 243 (as amended by Decision 197) sets <strong>14 business days</strong> from the date of the business transaction. The original text said 14 days.</li>
  <li><strong>Credit notes.</strong> An electronic credit note must be issued when a transaction is cancelled, the price is reduced, consideration is returned in full or part, or an administrative or numerical error has occurred.</li>
  <li><strong>Reporting to the FTA.</strong> Issuer and recipient report through their ASPs "within the timeline prescribed by the Minister". The decisions do not put a number on it.</li>
  <li><strong>Changes to your registration.</strong> You must notify your ASP in writing within 5 business days of the FTA confirming a change to your registered data.</li>
  <li><strong>System failures.</strong> The original Decision 243 required notifying the FTA of a system failure within 2 business days. Decision 197 repealed that article, and the replacement penalty decision dropped the matching fine.</li>
</ul>
<p>Records must be kept for the periods in the Tax Procedures Law: generally five years after the tax period for taxable persons, and seven years for real estate records, according to the Guidelines. Decision 197 rewrote the storage article: the requirement to store data "within the State" was replaced by one to retain it and be able to produce it to the FTA on request.</p>

<h2>6. Choosing an Accredited Service Provider</h2>
<p>Only providers accredited by the Ministry may connect businesses to the system. Under Decision 64 of 2025 there was a pre-approval stage; <a href="https://mof.gov.ae/en/news/ministry-of-finance-issues-decision-on-accreditation-of-einvoicing-service-providers-under-updated-regulatory-framework/">Decision 168 of 2026 removed it</a> from 1 October 2026 and gave pre-approved providers 30 days to complete full accreditation. The Ministry's <a href="https://mof.gov.ae/en/about-us/initiatives/einvoicing/einvoicing-accredited-service-providers-asps/">list of Accredited Service Providers</a> held 91 names when we checked it on 15 December 2026. They range from global e-invoicing networks (for example Pagero, EDICOM, Comarch, Avalara, Fonoa, ecosio) and ERP vendors (SAP, Zoho, Tally) to the Big 4 (Deloitte, EY) and local software houses. The list is updated periodically, so check it on the day you sign.</p>
<p>The Ministry also publishes a short guide, <a href="https://mof.gov.ae/en/about-us/initiatives/einvoicing/">Considerations for Selecting an Accredited Service Provider</a>. The questions we would add from the ERP side:</p>
<ul>
  <li>Does the ASP have a tested connector for your ERP version (Oracle EBS 12.2, Oracle Fusion Cloud, or other), or will you build the link to its API?</li>
  <li>What input format does it accept: PINT AE XML from you, or its own JSON or CSV that it converts?</li>
  <li>Will it deliver incoming supplier invoices into your payables module, and in what format?</li>
  <li>How are rejections and FTA confirmations returned to your ERP, and how quickly?</li>
  <li>How is it priced: per document, per entity, per year?</li>
  <li>How long does it keep your documents, and can you export them if you change provider?</li>
</ul>

<h2>7. What an e-invoice contains: PINT AE</h2>
<p>The format is PINT AE, the UAE specialisation of Peppol's international invoice model, published on <a href="https://docs.peppol.eu/poac/ae/pint-ae/trn-invoice/syntax/">OpenPeppol's documentation site</a> (billing version 1.0.4 when we checked). It is UBL 2.1 XML. The Guidelines say electronic invoices carry no QR code or barcode, and businesses may not add optional fields of their own beyond PINT AE.</p>
<p>There are six invoice categories: electronic tax invoice and tax credit note, commercial invoice and credit note (for supplies that do not need a tax invoice, such as exempt supplies or supplies by unregistered businesses), and self-billed versions of the tax invoice and tax credit note. There is no category for provisional invoices; every provisional invoice must be an electronic invoice, with later adjustments made by credit note or an additional invoice.</p>
<h3>Mandatory fields</h3>
<p>The Mandatory Fields document lists 51 fields for an electronic tax invoice. Grouped:</p>
<ul>
  <li><strong>Header:</strong> invoice number, invoice date, invoice type code, currency, invoice transaction type code (an eight-character flag string), payment due date, business process type, specification identifier, payment means code.</li>
  <li><strong>Seller:</strong> name, electronic address and identifier (scheme <code>0235</code>), legal registration identifier and its type, tax identifier (TRN), tax scheme (<code>VAT</code>), address line 1, city, country subdivision (emirate), country code <code>AE</code>.</li>
  <li><strong>Buyer:</strong> name, electronic address and identifier, tax identifier, tax scheme, address line 1, city, country subdivision, country code.</li>
  <li><strong>Totals:</strong> sum of line net amounts, total without tax, total tax, total with tax, amount due, and per VAT category the taxable amount, tax amount, category code and rate.</li>
  <li><strong>Lines:</strong> line ID, quantity, unit of measure, line net amount, item net and gross price, price base quantity, VAT category and rate, line VAT in AED, line amount in AED, item name, item description.</li>
</ul>
<p>The two AED line fields matter for anyone invoicing in foreign currency: even a USD invoice must state each line's amount and VAT in dirhams. PINT AE carries these in <code>cac:ItemPriceExtension</code>. HS codes are optional for now, with a date to make them mandatory still to be announced.</p>
<figure class="blog-code"><figcaption>Electronic tax invoice in PINT AE, shortened (illustrative values)</figcaption><pre><code>&lt;Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" ...&gt;
  &lt;cbc:CustomizationID&gt;urn:peppol:pint:billing-1@ae-1&lt;/cbc:CustomizationID&gt;
  &lt;cbc:ProfileID&gt;urn:peppol:bis:billing&lt;/cbc:ProfileID&gt;
  &lt;cbc:ProfileExecutionID&gt;00000000&lt;/cbc:ProfileExecutionID&gt;
  &lt;cbc:ID&gt;INV-2027-000184&lt;/cbc:ID&gt;
  &lt;cbc:UUID&gt;19e2c9a3-b000-4fb0-9bd5-a9c4ebda2358&lt;/cbc:UUID&gt;
  &lt;cbc:IssueDate&gt;2027-01-15&lt;/cbc:IssueDate&gt;
  &lt;cbc:DueDate&gt;2027-02-14&lt;/cbc:DueDate&gt;
  &lt;cbc:InvoiceTypeCode&gt;380&lt;/cbc:InvoiceTypeCode&gt;
  &lt;cbc:DocumentCurrencyCode&gt;AED&lt;/cbc:DocumentCurrencyCode&gt;
  &lt;cac:AccountingSupplierParty&gt;&lt;cac:Party&gt;
    &lt;cbc:EndpointID schemeID="0235"&gt;1000000000&lt;/cbc:EndpointID&gt;
    &lt;cac:PostalAddress&gt;
      &lt;cbc:StreetName&gt;Office 1204, Example Tower&lt;/cbc:StreetName&gt;
      &lt;cbc:CityName&gt;Dubai&lt;/cbc:CityName&gt;
      &lt;cbc:CountrySubentity&gt;DXB&lt;/cbc:CountrySubentity&gt;
      &lt;cac:Country&gt;&lt;cbc:IdentificationCode&gt;AE&lt;/cbc:IdentificationCode&gt;&lt;/cac:Country&gt;
    &lt;/cac:PostalAddress&gt;
    &lt;cac:PartyTaxScheme&gt;
      &lt;cbc:CompanyID&gt;100000000000003&lt;/cbc:CompanyID&gt;
      &lt;cac:TaxScheme&gt;&lt;cbc:ID&gt;VAT&lt;/cbc:ID&gt;&lt;/cac:TaxScheme&gt;
    &lt;/cac:PartyTaxScheme&gt;
    &lt;cac:PartyLegalEntity&gt;
      &lt;cbc:RegistrationName&gt;Example Trading LLC&lt;/cbc:RegistrationName&gt;
      &lt;cbc:CompanyID&gt;CN-1234567&lt;/cbc:CompanyID&gt;
    &lt;/cac:PartyLegalEntity&gt;
  &lt;/cac:Party&gt;&lt;/cac:AccountingSupplierParty&gt;
  &lt;cac:AccountingCustomerParty&gt;&lt;cac:Party&gt;
    &lt;cbc:EndpointID schemeID="0235"&gt;1000000001&lt;/cbc:EndpointID&gt;
    ... buyer address, TRN and legal name as above ...
  &lt;/cac:Party&gt;&lt;/cac:AccountingCustomerParty&gt;
  &lt;cac:PaymentMeans&gt;&lt;cbc:PaymentMeansCode&gt;30&lt;/cbc:PaymentMeansCode&gt;&lt;/cac:PaymentMeans&gt;
  &lt;cac:TaxTotal&gt;
    &lt;cbc:TaxAmount currencyID="AED"&gt;250.00&lt;/cbc:TaxAmount&gt;
    &lt;cac:TaxSubtotal&gt;
      &lt;cbc:TaxableAmount currencyID="AED"&gt;5000.00&lt;/cbc:TaxableAmount&gt;
      &lt;cbc:TaxAmount currencyID="AED"&gt;250.00&lt;/cbc:TaxAmount&gt;
      &lt;cac:TaxCategory&gt;
        &lt;cbc:ID&gt;S&lt;/cbc:ID&gt;&lt;cbc:Percent&gt;5&lt;/cbc:Percent&gt;
        &lt;cac:TaxScheme&gt;&lt;cbc:ID&gt;VAT&lt;/cbc:ID&gt;&lt;/cac:TaxScheme&gt;
      &lt;/cac:TaxCategory&gt;
    &lt;/cac:TaxSubtotal&gt;
  &lt;/cac:TaxTotal&gt;
  &lt;cac:LegalMonetaryTotal&gt;
    &lt;cbc:LineExtensionAmount currencyID="AED"&gt;5000.00&lt;/cbc:LineExtensionAmount&gt;
    &lt;cbc:TaxExclusiveAmount currencyID="AED"&gt;5000.00&lt;/cbc:TaxExclusiveAmount&gt;
    &lt;cbc:TaxInclusiveAmount currencyID="AED"&gt;5250.00&lt;/cbc:TaxInclusiveAmount&gt;
    &lt;cbc:PayableAmount currencyID="AED"&gt;5250.00&lt;/cbc:PayableAmount&gt;
  &lt;/cac:LegalMonetaryTotal&gt;
  &lt;cac:InvoiceLine&gt;
    &lt;cbc:ID&gt;1&lt;/cbc:ID&gt;
    &lt;cbc:InvoicedQuantity unitCode="BX"&gt;20&lt;/cbc:InvoicedQuantity&gt;
    &lt;cbc:LineExtensionAmount currencyID="AED"&gt;5000.00&lt;/cbc:LineExtensionAmount&gt;
    &lt;cac:Item&gt;
      &lt;cbc:Description&gt;Stainless steel fixings, box of 500&lt;/cbc:Description&gt;
      &lt;cbc:Name&gt;Steel fixings M8&lt;/cbc:Name&gt;
      &lt;cac:ClassifiedTaxCategory&gt;
        &lt;cbc:ID&gt;S&lt;/cbc:ID&gt;&lt;cbc:Percent&gt;5&lt;/cbc:Percent&gt;
        &lt;cac:TaxScheme&gt;&lt;cbc:ID&gt;VAT&lt;/cbc:ID&gt;&lt;/cac:TaxScheme&gt;
      &lt;/cac:ClassifiedTaxCategory&gt;
    &lt;/cac:Item&gt;
    &lt;cac:Price&gt;
      &lt;cbc:PriceAmount currencyID="AED"&gt;250.00&lt;/cbc:PriceAmount&gt;
      &lt;cbc:BaseQuantity unitCode="BX"&gt;1&lt;/cbc:BaseQuantity&gt;
    &lt;/cac:Price&gt;
    &lt;cac:ItemPriceExtension&gt;
      &lt;cbc:Amount currencyID="AED"&gt;5250.00&lt;/cbc:Amount&gt;
      &lt;cac:TaxTotal&gt;&lt;cbc:TaxAmount currencyID="AED"&gt;250.00&lt;/cbc:TaxAmount&gt;&lt;/cac:TaxTotal&gt;
    &lt;/cac:ItemPriceExtension&gt;
  &lt;/cac:InvoiceLine&gt;
&lt;/Invoice&gt;</code></pre></figure>
<p>The identifiers <code>urn:peppol:pint:billing-1@ae-1</code> and <code>urn:peppol:bis:billing</code>, the transaction type flags <code>00000000</code> and the UUID format come from the sample in the Ministry's Guidelines; element paths follow the PINT AE syntax pages. Note what the invoice states about the buyer: its Peppol address is the 10-digit TIN, while the tax identifier is the full 15-digit TRN. Mixing the two up is an easy mistake in master data.</p>
<p>In practice your ERP may never produce this XML itself. Many ASPs accept their own simpler format and convert it. What the ERP must produce in every case is the data: every one of those fields, correct and consistent.</p>

<h2>8. A worked example</h2>
<p>A Dubai distributor with AED 80 million of revenue sells 20 boxes of fixings at AED 250 to a contractor in Abu Dhabi on 15 January 2027. Net AED 5,000.00, VAT at 5% AED 250.00, total AED 5,250.00.</p>
<ol>
  <li>The sales order ships and the ERP creates the receivables invoice. Because the distributor is VAT-registered, the VAT Law's 14-day tax invoice deadline applies.</li>
  <li>The ERP looks up the contractor's Peppol address (<code>0235:</code> plus its 10-digit TIN) and TRN from the customer record and sends the invoice data to the distributor's ASP.</li>
  <li>The ASP validates the data against PINT AE, builds the XML and sends it to the contractor's ASP, and reports the tax data to the FTA.</li>
  <li>The contractor's ASP validates it, confirms to the distributor's ASP, reports to the FTA and passes the invoice to the contractor's payables system.</li>
  <li>Confirmations from the buyer's ASP and from the FTA come back through the distributor's ASP. The ERP marks the invoice delivered and reported.</li>
</ol>
<p>Now change one thing: the contractor is a small company not due until July 2027 and has no Peppol address yet. The distributor still issues the e-invoice, addressed to <code>0235:9900000098</code>, and also emails a PDF tax invoice so the contractor can claim its AED 250 of input tax.</p>

<h2>9. Penalties</h2>
<p>Penalties sit under a Cabinet Decision. <a href="https://mof.gov.ae/en/news/mof-announces-updated-administrative-penalties-related-to-the-uae-einvoicing-system-to-enhance-clarity-and-support-business-compliance/">The Ministry announced on 30 October 2026</a> that a new decision replaces Cabinet Decision No. 106 of 2025. For failing to meet the implementation obligations, whether as issuer or recipient, the penalty is AED 5,000 for the first violation and AED 5,000 for each further month or part month, capped at AED 50,000 in any 12 consecutive months. The penalty for failing to notify a system failure was removed, and where the same person is issuer and recipient for one violation only one penalty applies. The Ministry's announcement does not give the rest of the schedule; read the decision itself for the full list. Separately, the usual VAT administrative penalties under Cabinet Decision No. 40 of 2017 still apply where tax invoicing obligations are not met.</p>

<h2>10. How it differs from Saudi Arabia and Pakistan</h2>
<table>
  <thead><tr><th></th><th>UAE</th><th>Saudi Arabia (ZATCA)</th><th>Pakistan (FBR)</th></tr></thead>
  <tbody>
    <tr><td>Who you connect to</td><td>One Accredited Service Provider</td><td>ZATCA's Fatoora platform, directly or through a provider</td><td>FBR's Digital Invoicing API, through PRAL or a licensed integrator</td></tr>
    <tr><td>Format</td><td>UBL 2.1 XML, Peppol PINT AE</td><td>UBL 2.1 XML, ZATCA standard</td><td>JSON</td></tr>
    <tr><td>Tax authority approval before delivery</td><td>No; ASPs validate and report</td><td>Yes for B2B (clearance); B2C reported within 24 hours</td><td>FBR returns an invoice number on submission</td></tr>
    <tr><td>Delivered to the buyer through the system</td><td>Yes, over Peppol</td><td>No</td><td>No</td></tr>
    <tr><td>QR code</td><td>None</td><td>Required</td><td>Required on the printed invoice</td></tr>
    <tr><td>B2C</td><td>Out of scope for now</td><td>In scope (reporting)</td><td>Large retailers report through separate Tier-1 POS integration</td></tr>
    <tr><td>Signing certificate per system</td><td>No; handled by the ASP</td><td>Yes, a CSID per invoicing unit</td><td>No per-system certificate</td></tr>
  </tbody>
</table>
<p>The practical difference for an ERP team: in Saudi Arabia your system does the cryptography and waits for ZATCA; in the UAE your system hands clean data to a provider and waits for delivery and reporting confirmations. The UAE model also changes payables, because supplier invoices arrive as data.</p>

<h2>11. What changes inside your ERP</h2>
<h3>Master data</h3>
<p>Customer and supplier records need the TRN, the 10-digit TIN-based Peppol address, a legal registration identifier, the emirate and a clean address. Item records need a name, a description, a unit of measure from the UN/ECE list and the right VAT category. This is usually the largest single piece of work.</p>
<h3>Receivables</h3>
<p>Each invoice and credit note is handed to the ASP and carries a status: sent, delivered, rejected, reported. Credit notes must reference the original invoice. Foreign-currency invoices must carry AED line amounts. Commercial invoices (for exempt or out-of-scope sales) now go through the same channel as tax invoices.</p>
<h3>Payables</h3>
<p>Supplier invoices arrive from your ASP as structured data. That is an opportunity: they can be matched to purchase orders and receipts without keying. It also means a process for rejecting an incorrect supplier invoice through the system rather than by email.</p>
<h3>Intercompany</h3>
<p>Transactions inside a VAT group are excluded until 31 December 2028. Transactions between related companies that are <em>not</em> in the same VAT group are in scope from your go-live date.</p>
<h3>Monitoring</h3>
<p>Someone needs a daily view of invoices not yet delivered, rejected by the buyer's ASP or without FTA confirmation. In the first weeks after go-live this list is where the master-data gaps show up.</p>
<p>The data work overlaps with VAT reporting. In <a href="/customers/case-studies/investmenter-dubai">our project for InvestMenter in Dubai</a> we automated VAT 201 returns with a full transaction trail and built UAE Corporate Tax calculations from daily bank feeds. That was a VAT and corporate tax project, not e-invoicing, but the lesson carries over: returns and e-invoices both depend on clean ledger and party data, and fixing it once serves both.</p>

<h2>12. A plan that works for most businesses</h2>
<ol>
  <li><strong>Confirm your phase</strong> from your most recent financial statements, and note both dates: ASP appointment and go-live.</li>
  <li><strong>Get your TIN and your counterparties' details</strong> into the ERP: TRNs, TINs, emirates, legal registration numbers.</li>
  <li><strong>Map your invoice types</strong> to the six categories, including credit notes, self-billing, foreign-currency and commercial invoices.</li>
  <li><strong>Choose an ASP</strong> from the Ministry's list that supports your ERP for both sending and receiving, and onboard through EmaraTax.</li>
  <li><strong>Build and test</strong> the outbound link, the status return and inbound supplier invoices, using real invoices from each scenario.</li>
  <li><strong>Go live and watch</strong> rejections and confirmations daily for the first month.</li>
</ol>

<h2>Where to start</h2>
<p>Export your customer and supplier lists and count how many have a valid 15-digit TRN, an emirate and a complete address in the ERP. That count tells you how much of the project is data cleaning, and it is work you will need whichever ASP you pick.</p>
`,
  },
  {
    slug: "fbr-digital-invoicing-erp",
    title: "FBR digital invoicing: a complete guide for your ERP",
    seoTitle: "FBR Digital Invoicing Guide: SROs, Deadlines, API, ERP Setup",
    category: "Tax & e-invoicing",
    date: "2026-12-15",
    author: "OraDigitals team",
    summary: "Who must issue digital invoices to FBR and under which SRO, the phased deadlines, PRAL and the licensed integrators, the IRIS steps, the fields the DI API expects, Tier-1 POS, penalties, and what changes inside your ERP. With a worked invoice and sample JSON.",
    services: ["tax-e-invoicing/fbr-integration","tax-e-invoicing","oracle-erp"],
    caseStudies: ["treet-corporation"],
    ctaTitle: "Need your ERP connected to FBR?",
    sources: [{"label":"FBR: Technical documentation for the Digital Invoicing API, v1.12 (PRAL), 2025, read December 2026","url":"https://download1.fbr.gov.pk/Docs/20257301172130815TechnicalDocumentationforDIAPIV1.12.pdf"},{"label":"FBR: Sales Tax General Order 01 of 2026, 30 March 2026","url":"https://download1.fbr.gov.pk/Docs/2026331133557466STGO01of2026.pdf"},{"label":"FBR: list of licensed integrators, checked 15 December 2026","url":"https://www.fbr.gov.pk/list-of-license-interprator/173967/173971"},{"label":"FBR: Digital Invoicing legal provisions","url":"https://fbr.gov.pk/di-legal-provisions/173967/173968"},{"label":"EY Tax News: Pakistan mandates digital invoicing for all sales tax registered persons (SRO 709(I)/2025), 30 April 2025","url":"https://globaltaxnews.ey.com/news/2025-0968"},{"label":"KPMG Pakistan: brief on integration deadlines, April 2025","url":"https://assets.kpmg.com/content/dam/kpmg/pk/pdf/2025/04/A-Brief-on-Integration-Deadlines.pdf"},{"label":"KPMG Pakistan: brief on the integration rules, February 2025","url":"https://assets.kpmg.com/content/dam/kpmg/pk/pdf/2025/02/A-Brief-on-Integration-Rules.pdf"},{"label":"Dawn: FBR extends e-invoicing deadlines (SRO 1852 of 2025), 26 September 2025","url":"https://www.dawn.com/news/1944640"},{"label":"Profit: FBR approves four companies for digital invoice integration (Sales Tax Circular 1 of 2025), 13 April 2025","url":"https://profit.pakistantoday.com.pk/2025/04/13/fbr-approves-four-companies-for-retailers-digital-invoice-integration/"},{"label":"Profit: FBR empowered to impose Rs500,000 penalty for non-compliance with digital invoicing (SRO 1413(I)/2025), 1 September 2025","url":"https://profit.pakistantoday.com.pk/2025/09/01/fbr-empowered-to-impose-rs-500000-penalty-for-non-compliance-with-digital-invoicing"},{"label":"FBR: Point of Sale integration booklet for Tier-1 retailers, May 2025","url":"https://download1.fbr.gov.pk/Docs/202551615541769POSBooklet.pdf"},{"label":"FBR: SRO 164(I)/2025 on non-integrated Tier-1 retailers, February 2025","url":"https://download1.fbr.gov.pk/SROs/2025217152424236SRO164of2025.pdf"},{"label":"ProPakistani: FBR to deny 60% input tax to Tier-1 retailers who fail to integrate, 5 October 2021","url":"https://propakistani.pk/2021/10/05/fbr-to-deny-60-input-tax-credit-to-tier-1-retailers-who-fail-to-integrate-with-pos-system/"}],
    body: `
<p>A distributor in Faisalabad raises 400 invoices a month from its ERP. Until 2025 those invoices only had to be summarised in the monthly sales tax return. Now each one has to reach the Federal Board of Revenue (FBR) when it is issued, be checked against FBR's data, and come back with an FBR invoice number and QR code before it goes to the customer. If the buyer's NTN is wrong or the HS code is missing, the invoice is rejected and the sale stalls.</p>
<p>That is FBR digital invoicing. This guide covers who it applies to and under which notification, the deadlines, the integration routes and licensed integrators, the steps in IRIS, the fields FBR's API expects, how it relates to Tier-1 POS and provincial services tax, the penalties, and what has to change inside your ERP.</p>

<div class="blog-callout"><p><strong>In short:</strong> every sales tax registered person must now issue sales tax invoices for goods through FBR's Digital Invoicing system, either by typing them into FBR's portal or by connecting their billing system through PRAL or a licensed integrator. Services taxed by a province go to that province instead. Tier-1 retailers also report each till sale through FBR's POS system. Many businesses need more than one of these.</p></div>

<h2>1. Goods go to FBR, services go to your province</h2>
<p>Pakistan splits sales tax by what you sell. Sales tax on goods is federal, collected by FBR under the Sales Tax Act 1990. Sales tax on services is provincial, collected by the Punjab Revenue Authority (PRA), the Sindh Revenue Board (SRB), the Khyber Pakhtunkhwa Revenue Authority (KPRA) and the Balochistan Revenue Authority (BRA). Each province runs its own invoice reporting system for the service sectors it has notified, such as PRA's Electronic Invoice Monitoring System (eIMS) and KPRA's Restaurant Invoice Monitoring System (RIMS). We cover those in a separate guide on provincial sales tax on services.</p>
<p>So a business that sells both, such as a manufacturer that also charges for installation, or a retailer with a restaurant inside the store, usually reports goods invoices to FBR and taxable service invoices to the province where the service is provided. FBR's own API does carry a few service scenarios (telecom services and services where federal excise is charged in sales tax mode appear in its scenario list), but for most service businesses the provincial system is the one that applies.</p>
<figure class="blog-split" aria-label="Where each invoice goes">
<div class="split-from"><strong>Your ERP issues an invoice</strong></div>
<div class="split-branches">
<div><span class="split-tag">Goods</span><strong>FBR Digital Invoicing</strong><span>Federal sales tax, through PRAL or a licensed integrator</span></div>
<div><span class="split-tag">Services</span><strong>Provincial authority</strong><span>PRA, SRB, KPRA or BRA, depending on where the service is provided</span></div>
<div><span class="split-tag">Tier-1 retail</span><strong>FBR POS integration</strong><span>Each till sale reported as it happens</span></div>
</div><figcaption>One ERP, up to three destinations, depending on what you sell and how.</figcaption></figure>

<h2>2. The legal basis: which SRO says what</h2>
<p>The power comes from section 23 of the Sales Tax Act. As FBR's own <a href="https://download1.fbr.gov.pk/Docs/2026331133557466STGO01of2026.pdf">Sales Tax General Order 01 of 2026</a> summarises it, sub-sections (5) and (6) of section 23 let FBR require any person or class of persons to integrate their electronic invoicing system with FBR's computerised system for real-time reporting of sales, and say that the integration is carried out by licensed integrators. The detailed rules for integrators sit in Chapter XIV of the Sales Tax Rules 2006 (rules 150Q onwards, summarised in <a href="https://assets.kpmg.com/content/dam/kpmg/pk/pdf/2025/02/A-Brief-on-Integration-Rules.pdf">KPMG's February 2025 brief</a>).</p>
<p>The notifications then came in this order:</p>
<table>
  <thead><tr><th>Instrument</th><th>Date</th><th>What it did</th></tr></thead>
  <tbody>
    <tr><td>Sales Tax Circular 1 of 2025</td><td>April 2025</td><td>Named the first licensed integrators: PRAL, Haball, EY and WebDNAworks, with PRAL integrating free of charge (<a href="https://profit.pakistantoday.com.pk/2025/04/13/fbr-approves-four-companies-for-retailers-digital-invoice-integration/">Profit, 13 April 2025</a>)</td></tr>
    <tr><td>SRO 709(I)/2025</td><td>April 2025</td><td>Extended digital invoicing to all sales tax registered persons, with deadlines by category (<a href="https://globaltaxnews.ey.com/news/2025-0968">EY, 30 April 2025</a>; <a href="https://assets.kpmg.com/content/dam/kpmg/pk/pdf/2025/04/A-Brief-on-Integration-Deadlines.pdf">KPMG, April 2025</a>)</td></tr>
    <tr><td>SRO 1413(I)/2025</td><td>1 August 2025</td><td>Obliged all sales tax registered persons to integrate through a licensed integrator and issue digital invoices (as recited in STGO 01 of 2026); reported to bring penalties into force from 1 September 2025</td></tr>
    <tr><td>SRO 1852(I)/2025</td><td>September 2025</td><td>Replaced the timetable with staggered register, test and go-live dates running to 31 December 2025 (<a href="https://www.dawn.com/news/1944640">Dawn, 26 September 2025</a>)</td></tr>
    <tr><td>STGO 01 of 2026</td><td>30 March 2026</td><td>Allowed more than one licensed integrator per business, and limited cancelling or editing a valid invoice to 72 hours (section 7 below)</td></tr>
  </tbody>
</table>
<p>We have read STGO 01 of 2026 and the API documentation directly. The SRO contents above come from the tax firms and newspapers linked, so check the notification text itself before relying on a specific clause.</p>

<h2>3. Deadlines by category</h2>
<p>The timetable that now applies is the one reported for SRO 1852(I)/2025. Turnover means the turnover declared in your sales tax returns for the previous 12 months.</p>
<table>
  <thead><tr><th>Category</th><th>Register by</th><th>Finish testing by</th><th>Go live by</th></tr></thead>
  <tbody>
    <tr><td>Public companies, all importers, companies with turnover over Rs1 billion</td><td>15 Oct 2025</td><td>25 Oct 2025</td><td>1 Nov 2025</td></tr>
    <tr><td>Companies with turnover Rs100 million to Rs1 billion</td><td>25 Oct 2025</td><td>31 Oct 2025</td><td>15 Nov 2025</td></tr>
    <tr><td>Companies with turnover up to Rs100 million</td><td>15 Nov 2025</td><td>25 Nov 2025</td><td>1 Dec 2025</td></tr>
    <tr><td>Individuals and AOPs with turnover over Rs100 million</td><td>10 Oct 2025</td><td>25 Oct 2025</td><td>1 Nov 2025</td></tr>
    <tr><td>All other registered persons</td><td>10 Dec 2025</td><td>25 Dec 2025</td><td>31 Dec 2025</td></tr>
  </tbody>
</table>
<p>Every one of these dates has passed. If you are registered for sales tax and still issue invoices outside the system, you are already late. Talk to your tax advisor about your position before you talk to an integrator, because the advisor can tell you whether any later relief covers your category.</p>

<h2>4. Your integration options: portal, PRAL or a licensed integrator</h2>
<p>FBR does not sell invoicing software. It publishes an API and offers two routes, which you choose in IRIS under Digital Invoicing.</p>
<h3>Manual entry on FBR's portal</h3>
<p>Invoices are typed into FBR's web portal one at a time. This can work for a business with a few dozen invoices a month. Above that, it means every invoice is entered twice, once in your own system and once in FBR's, and the two drift apart.</p>
<h3>API integration through PRAL or a licensed integrator</h3>
<p>Your billing system sends each invoice to FBR automatically. Pakistan Revenue Automation Limited (PRAL), FBR's own technology company, integrates on request without charge. Private licensed integrators charge for their service. FBR publishes the list on its <a href="https://www.fbr.gov.pk/list-of-license-interprator/173967/173971">licensed integrators page</a>; when we checked it on 15 December 2026 it showed ten names:</p>
<table>
  <thead><tr><th>Integrator</th><th>Licence number shown by FBR</th></tr></thead>
  <tbody>
    <tr><td>PRAL (Pakistan Revenue Automation Limited)</td><td>None shown</td></tr>
    <tr><td>Haball (Pvt) Ltd</td><td>398586644</td></tr>
    <tr><td>WebDNAworks (Private) Limited</td><td>394537651</td></tr>
    <tr><td>EY Ford Rhodes</td><td>649954048</td></tr>
    <tr><td>OpenPort Pakistan (Pvt.) Limited</td><td>715193372</td></tr>
    <tr><td>TMR Consulting (Private) Limited</td><td>620903892</td></tr>
    <tr><td>NatureTech (Private) Limited</td><td>555378169</td></tr>
    <tr><td>Dynamic Resources (Private) Limited</td><td>90332116</td></tr>
    <tr><td>Auto Accounting Technologies (Private) Limited</td><td>1921129498</td></tr>
    <tr><td>NADRA Technologies Limited</td><td>58999420</td></tr>
  </tbody>
</table>
<p>The list grows, so check it again before you sign. Since STGO 01 of 2026 a registered person may engage <strong>one or more</strong> licensed integrators. That helps when, for example, your ERP issues distributor invoices through one integrator and a POS vendor's integrator handles retail outlets.</p>
<h3>Where your ERP fits in</h3>
<p>The integrator owns the connection to FBR. Your ERP still has to produce complete, correct invoices, send them, and store what comes back. That is most of the work and where most problems appear. There are two common designs:</p>
<ol>
  <li><strong>Direct from the ERP.</strong> A program inside Oracle EBS, Fusion or your ERP calls the integrator's API when an invoice is completed, then writes the FBR invoice number and QR data back onto the invoice. This is simplest when one system issues every invoice.</li>
  <li><strong>Through middleware.</strong> A small service collects invoices from the ERP, POS and online store, sends them through the integrator, retries failures and writes results back to each source system. This suits businesses where several systems issue invoices.</li>
</ol>
<p>We have connected Oracle ERP to FBR through Haball. The same approach works with other licensed integrators.</p>

<h2>5. The IRIS steps</h2>
<figure class="blog-flow" aria-label="Steps to go live on FBR digital invoicing"><ol><li><strong>Choose the route</strong><span>In IRIS, Digital Invoicing: portal entry or API through PRAL or a licensed integrator</span></li><li><strong>Give technical details</strong><span>Contact person, software and version, hosting, the IP address to whitelist</span></li><li><strong>Test in the sandbox</strong><span>Pass each scenario that matches your business</span></li><li><strong>Get the production token</strong><span>Issued once testing is complete</span></li><li><strong>Go live and monitor</strong><span>Check rejected invoices daily</span></li></ol><figcaption>From choosing an integrator to live invoicing. A private integrator must accept your request in IRIS first.</figcaption></figure>
<p>The sandbox stage is where the time goes. FBR's documentation lists 28 test scenarios, SN001 to SN028, and maps them to business types. A general manufacturer is expected to pass SN001, SN002, SN005, SN006, SN007, SN015, SN016, SN017, SN021, SN022 and SN024; an FMCG manufacturer adds SN008 (third schedule goods, taxed on retail price). Scenario SN001 is goods at standard rate to a registered buyer; SN002 is the same to an unregistered buyer; SN005 is reduced rate; SN006 exempt; SN007 zero rated. Each scenario needs a real example from your own item and customer masters, so pick them early.</p>
<p>Routing between sandbox and production is decided by the security token, not the URL. The token goes in the HTTP <code>Authorization</code> header with the word "Bearer" in front of it, as section 3 of the API documentation describes.</p>

<h2>6. What the DI API expects</h2>
<p>FBR's <a href="https://download1.fbr.gov.pk/Docs/20257301172130815TechnicalDocumentationforDIAPIV1.12.pdf">technical documentation for the Digital Invoicing API, version 1.12</a>, written by PRAL, describes two web methods and a set of reference APIs.</p>
<h3>The two invoice methods</h3>
<ul>
  <li><strong>postinvoicedata</strong> submits the invoice for real. Sandbox: <code>https://gw.fbr.gov.pk/di_data/v1/di/postinvoicedata_sb</code>. Production: <code>https://gw.fbr.gov.pk/di_data/v1/di/postinvoicedata</code>.</li>
  <li><strong>validateinvoicedata</strong> checks an invoice without recording it, at the same paths with <code>validateinvoicedata</code> in place of <code>postinvoicedata</code>. Calling this first lets your ERP show errors before the user posts.</li>
</ul>
<h3>Header fields</h3>
<p>The header appears once per invoice: <code>invoiceType</code> ("Sale Invoice" or "Debit Note"), <code>invoiceDate</code> (YYYY-MM-DD), <code>sellerNTNCNIC</code> (7-digit NTN or 13-digit CNIC), <code>sellerBusinessName</code>, <code>sellerProvince</code>, <code>sellerAddress</code>, <code>buyerNTNCNIC</code>, <code>buyerBusinessName</code>, <code>buyerProvince</code>, <code>buyerAddress</code>, <code>buyerRegistrationType</code> ("Registered" or "Unregistered") and <code>invoiceRefNo</code>, which is required only for a debit note and holds the original FBR invoice number. In the sandbox you also send <code>scenarioId</code>, such as "SN001". Provinces must be values from FBR's provinces reference API.</p>
<h3>Line fields</h3>
<p>Each entry in <code>items</code> carries <code>hsCode</code>, <code>productDescription</code>, <code>rate</code> (for example "18%", taken from the rate reference API), <code>uoM</code> (from the UOM reference API), <code>quantity</code>, <code>totalValues</code>, <code>valueSalesExcludingST</code>, <code>fixedNotifiedValueOrRetailPrice</code>, <code>salesTaxApplicable</code>, <code>salesTaxWithheldAtSource</code>, <code>extraTax</code>, <code>furtherTax</code>, <code>sroScheduleNo</code>, <code>fedPayable</code>, <code>discount</code>, <code>saleType</code> (for example "Goods at standard rate (default)") and <code>sroItemSerialNo</code>. The last two SRO fields matter for reduced-rate and exempt sales, where FBR expects the SRO and the serial number within it that gives the concession.</p>
<h3>Reference APIs your ERP should use</h3>
<p>The documentation lists lookups under <code>https://gw.fbr.gov.pk/pdi/</code> for provinces, document types, item description codes, SRO item codes, transaction types, units of measure, the SRO schedule for a rate, sale type to rate, HS code to unit of measure, and SRO items. Two more check the buyer: <code>statl</code> returns whether a registration number is on the Active Taxpayers List on a date, and <code>Get_Reg_Type</code> returns whether it is registered or unregistered. Calling these from the ERP when a customer or item is set up stops most rejections before they happen.</p>
<h3>Errors you will see</h3>
<p>Section 7 of the documentation lists sales error codes. A few that come up in practice:</p>
<table>
  <thead><tr><th>Code</th><th>Message</th><th>Usual cause in the ERP</th></tr></thead>
  <tbody>
    <tr><td>0001</td><td>Seller not registered for sales tax, please provide valid registration/NTN</td><td>Wrong seller NTN set up for the operating unit or legal entity</td></tr>
    <tr><td>0002</td><td>Invalid Buyer Registration No or NTN</td><td>Customer NTN stored with dashes or the wrong length</td></tr>
    <tr><td>0005</td><td>Please provide date in valid format</td><td>Date sent as 15-DEC-2026 instead of 2026-12-15</td></tr>
    <tr><td>0046</td><td>Provide rate</td><td>Tax rate missing on a line, often an exempt item with no rate text</td></tr>
    <tr><td>0052</td><td>Provide proper HS Code</td><td>Item has no HS code, or one in the wrong format</td></tr>
  </tbody>
</table>
<p>The same table says a debit or credit note can only be raised within 180 days of the original invoice, its date cannot be earlier than the original, and its value cannot exceed the original. Build those checks into the ERP's credit memo screen so the user is stopped before FBR stops them.</p>

<h2>7. Corrections, cancellations and the 72-hour window</h2>
<p>STGO 01 of 2026, paragraph 4, says an integrated person may cancel, delete or edit a valid electronic sales tax invoice generated by a genuine mistake, through FBR's system, only within <strong>72 hours</strong> of its generation. Paragraph 5 says any change after 72 hours needs the prior approval of the Commissioner Inland Revenue concerned. In practice, a wrong price found a week later becomes a credit or debit note against the original, not an edit. Your ERP's void and cancel functions need to know the clock.</p>

<h2>8. Tier-1 retailers and POS integration</h2>
<p>Digital invoicing did not replace the older POS regime for large retailers. A Tier-1 retailer, defined in section 2(43A) of the Sales Tax Act (units of national or international chains, retailers in air-conditioned malls, large shops above set thresholds and similar), must integrate every till with FBR under section 3(9A). Each sale is reported in real time and the receipt carries an FBR invoice number and QR code. FBR's <a href="https://download1.fbr.gov.pk/Docs/202551615541769POSBooklet.pdf">POS booklet (May 2025)</a> explains the setup.</p>
<p>The consequences of not integrating are heavy. FBR's <a href="https://download1.fbr.gov.pk/SROs/2025217152424236SRO164of2025.pdf">SRO 164(I)/2025</a> provides that the premises of a non-integrated Tier-1 retailer stay sealed until the penalty is paid and every POS machine in every branch is integrated, and that the Commissioner arranges a software audit of those machines. Separately, a Tier-1 retailer's input tax for a period in which it did not integrate is reduced, a cut <a href="https://propakistani.pk/2021/10/05/fbr-to-deny-60-input-tax-credit-to-tier-1-retailers-who-fail-to-integrate-with-pos-system/">reported as 60%</a> since the Finance Act 2021. A Tier-1 retailer that also sells to registered businesses, for example a chain that supplies institutional buyers, needs both: POS for counter sales and Digital Invoicing for B2B invoices.</p>

<h2>9. Penalties</h2>
<p>The penalty for not issuing digital invoices sits in the table in section 33 of the Sales Tax Act. <a href="https://profit.pakistantoday.com.pk/2025/09/01/fbr-empowered-to-impose-rs-500000-penalty-for-non-compliance-with-digital-invoicing">Profit reported</a> that from 1 September 2025, under serial 25A and SRO 1413(I)/2025, the penalty is Rs500,000 for the first default, rising to Rs1 million, Rs2 million and Rs3 million for later defaults. The same report quotes experts saying invoices issued outside the system after that date would not support the buyer's input tax claim. That second point is the commercial risk: registered customers will refuse invoices they cannot claim. Confirm both against the current Act with your advisor.</p>

<h2>10. What changes inside your ERP</h2>
<figure class="blog-flow" aria-label="How one invoice reaches FBR"><ol><li><strong>Invoice completed</strong><span>in your ERP</span></li><li><strong>Sent as JSON</strong><span>to PRAL or your licensed integrator</span></li><li><strong>Validated by FBR</strong><span>buyer, HS code, rate, totals</span></li><li><strong>Number returned</strong><span>FBR invoice number, or an error code</span></li><li><strong>Stored and printed</strong><span>number and QR code on the invoice</span></li></ol><figcaption>Each invoice makes this round trip before it is printed or sent to the customer.</figcaption></figure>
<ul>
  <li><strong>Master data.</strong> Customers need a clean NTN or CNIC, a province from FBR's list and a registration type. Items need an HS code in the 0000.0000 format, an FBR unit of measure and, for reduced or exempt items, the SRO and serial number. In Oracle EBS this usually means extra fields (descriptive flexfields) on the customer site and inventory item, filled once and validated against FBR's reference APIs.</li>
  <li><strong>Tax setup.</strong> Each tax rate code in the ERP should map to an FBR <code>saleType</code> and <code>rate</code>. Further tax on supplies to unregistered buyers and extra tax need their own codes so they land in <code>furtherTax</code> and <code>extraTax</code> rather than inside sales tax.</li>
  <li><strong>The posting step.</strong> An invoice is not final until FBR returns a number. Decide whether the ERP blocks printing until then, and what happens when the connection drops: queue and resend is common.</li>
  <li><strong>Storage.</strong> Keep the FBR invoice number, the date-time FBR returns and the full response against each invoice. Each line also gets its own number (the invoice number with "-1", "-2" and so on).</li>
  <li><strong>The printed invoice.</strong> The layout needs the FBR invoice number, the Digital Invoicing logo and a QR code. Section 6 of the documentation specifies a version 2.0 QR code (25 by 25 modules) printed at 1 inch square.</li>
  <li><strong>Credit and debit notes.</strong> They reference the original FBR invoice number and follow the 180-day and value limits above.</li>
</ul>

<h2>11. A worked example</h2>
<p>A manufacturer in Lahore sells 100 packs of razors (HS 8212.1000) at Rs500 each to a registered distributor in Karachi. The value excluding tax is 100 x 500 = Rs50,000. Sales tax at the 18% standard rate is Rs9,000. The buyer is registered, so no further tax applies. The invoice total is Rs59,000. The ERP sends this:</p>
<figure class="blog-code"><figcaption>Request to postinvoicedata (illustrative values)</figcaption><pre><code>{
  "invoiceType": "Sale Invoice",
  "invoiceDate": "2026-12-15",
  "sellerNTNCNIC": "1234567",
  "sellerBusinessName": "Example Manufacturing (Pvt) Ltd",
  "sellerProvince": "Punjab",
  "sellerAddress": "Lahore",
  "buyerNTNCNIC": "7654321",
  "buyerBusinessName": "Example Traders",
  "buyerProvince": "Sindh",
  "buyerAddress": "Karachi",
  "buyerRegistrationType": "Registered",
  "invoiceRefNo": "",
  "items": [
    {
      "hsCode": "8212.1000",
      "productDescription": "Razor, pack of 10",
      "rate": "18%",
      "uoM": "Numbers, pieces, units",
      "quantity": 100,
      "totalValues": 59000.00,
      "valueSalesExcludingST": 50000.00,
      "fixedNotifiedValueOrRetailPrice": 0.00,
      "salesTaxApplicable": 9000.00,
      "salesTaxWithheldAtSource": 0.00,
      "extraTax": 0.00,
      "furtherTax": 0.00,
      "sroScheduleNo": "",
      "fedPayable": 0.00,
      "discount": 0.00,
      "saleType": "Goods at standard rate (default)",
      "sroItemSerialNo": ""
    }
  ]
}</code></pre></figure>
<figure class="blog-code"><figcaption>Response: invoice accepted (illustrative values)</figcaption><pre><code>{
  "invoiceNumber": "1234567DI1765790000001",
  "dated": "2026-12-15 10:42:07",
  "validationResponse": {
    "statusCode": "00",
    "status": "Valid",
    "error": "",
    "invoiceStatuses": [
      {
        "itemSNo": "1",
        "statusCode": "00",
        "status": "Valid",
        "invoiceNo": "1234567DI1765790000001-1",
        "errorCode": "",
        "error": ""
      }
    ]
  }
}</code></pre></figure>
<p>If the item had no HS code, the reply would carry <code>"statusCode": "01"</code>, <code>"errorCode": "0052"</code> and no invoice number. The ERP should keep the invoice open, show the message to the person who raised it, and let them fix the item and resend. Had the buyer been unregistered, the same sale would use <code>"buyerRegistrationType": "Unregistered"</code> and the further tax due under section 3(1A) in <code>furtherTax</code>; check the current further tax rate with your advisor before setting up the code.</p>

<h2>12. Questions to answer before you start</h2>
<ul>
  <li>Do you sell goods, services, or both, and in which provinces?</li>
  <li>Which systems issue invoices today: the ERP only, or also a POS, an online store or spreadsheets?</li>
  <li>Which integrator will you use for each system, and what does each charge?</li>
  <li>How many customers lack a valid NTN or CNIC, and how many items lack an HS code?</li>
  <li>Which FBR test scenarios match your sales, and do you have a real example of each?</li>
  <li>What happens when the connection drops while an invoice is being posted?</li>
  <li>Who in finance watches rejected invoices daily, and who handles the 72-hour correction window?</li>
</ul>
<p>Start by listing every place an invoice is created, split by goods and services, and note which authority each one reports to. Then clean the customer and item data. The connection itself is the smaller part of the job.</p>
<p><em>Last checked 15 December 2026. We read FBR's API documentation v1.12, STGO 01 of 2026 and FBR's integrator list directly; the SRO timetable and penalty amounts come from the tax firm and newspaper reports linked above. FBR changes these rules often. This post is a practical guide, not tax advice: confirm the current rules for your business with FBR or your tax advisor.</em></p>
`,
  },
  {
    slug: "provincial-sales-tax-services-pra-srb-kpra-bra",
    title: "Provincial sales tax on services: PRA, SRB, KPRA and BRA compared",
    seoTitle: "Sales Tax on Services Pakistan: PRA eIMS, SRB, KPRA RIMS, BRA",
    category: "Tax & e-invoicing",
    date: "2026-12-15",
    author: "OraDigitals team",
    summary: "How the four provinces tax services and monitor invoices: rates, which sectors must report each invoice, how PRA eIMS, SRB integration, KPRA RIMS and BRA work, what a business in more than one province does, how this sits next to FBR digital invoicing, and how to set up tax codes in your ERP.",
    services: ["tax-e-invoicing/fbr-integration","tax-e-invoicing"],
    caseStudies: [],
    ctaTitle: "Need your billing system connected to a provincial authority?",
    sources: [{"label":"KPMG Pakistan: A brief of provincial tax laws 2026 (Punjab, Sindh, KP and Balochistan Finance Acts 2026), July 2026","url":"https://assets.kpmg.com/content/dam/kpmgsites/pk/pdf/2026/07/A-Brief-of-Provincial-Tax-Laws-2026.pdf.coredownload.inline.pdf"},{"label":"PRA: Technical specification, software fiscal device 1.2 (eIMS), read December 2026","url":"https://e.pra.punjab.gov.pk/templates/Technical_Specification_Software_Fiscal_Device_1.2_PRA.pdf"},{"label":"PRA: POS component and eIMS user manual","url":"https://e.pra.punjab.gov.pk/templates/POS_COMPONENT_and_eIMS_User_Manual.pdf"},{"label":"KPRA: RIMS integration documentation for POS vendors, read December 2026","url":"https://posregistration.kpra.gov.pk/docs"},{"label":"KPRA: RIMS installed in restaurants across Khyber Pakhtunkhwa (5% rate for RIMS restaurants)","url":"https://kpra.gov.pk/kpra-has-successfully-installed-restaurant-invoice-monitoring-system-rims-in-100-restaurants-across-khyber-pakhtunkhwa"},{"label":"Customs Today: SRB amends Online Integration of Business Rules 2022 (SRB-3-4/44/2025), 17 July 2025","url":"https://customstoday.media/srb-further-amends-sales-tax-rules-for-online-business-integration/"},{"label":"The News: SRB allows 58 integrated Karachi restaurants to charge 15% on card payments","url":"https://www.thenews.com.pk/latest/1212600-srb-allows-top-karachi-restaurants-to-collect-15-service-tax-instead-of-8"},{"label":"EY: Pakistan adopts changes to provincial sales tax laws (Sindh standard rate 15%), July 2024","url":"https://www.ey.com/en_gl/technical/tax-alerts/2024-1353-pakistan-adopts-changes-to-provincial-sales-tax-laws"},{"label":"APP: PRA intensifies province-wide enforcement for e-IMS, 1 October 2026","url":"https://www.app.com.pk/?p=1285008"},{"label":"Daily Pakistan: hotels and marriage halls in Punjab face fines up to Rs1 million over electronic billing, 11 November 2026","url":"https://en.dailypakistan.com.pk/11-Nov-2026/hotels-marriage-halls-in-punjab-face-fines-of-up-to-rs10lac-over-electronic-billing-violations"},{"label":"Profit: provincial tax authorities oppose FBR move to link service providers to federal POS (draft SRO 288(I)/2026), 11 March 2026","url":"https://profit.pakistantoday.com.pk/2026/03/11/provincial-tax-authorities-oppose-fbrs-move-to-link-service-providers-to-federal-pos-e-invoicing-system"},{"label":"Government of Balochistan: Balochistan Sales Tax on Services Act 2015","url":"https://balochistan.gov.pk/wp-content/uploads/2024/10/the-balochistan-tax-on-services-act-2015-1.pdf"},{"label":"Government of Balochistan: Balochistan Sales Tax Special Procedure Rules 2019","url":"https://balochistan.gov.pk/wp-content/uploads/2024/10/The-Balochistan-Sales-Tax-Special-Procedure-Rules-2019-2019.pdf"}],
    body: `
<p>A restaurant group with branches in Lahore, Karachi and Peshawar has three tax authorities for its food bills, three different rate rules for card and cash payments, and three different systems each branch's till must report to. Its central kitchen, which sells packaged sauces to supermarkets, has a fourth: FBR, because those are goods. Get the split wrong and you either overcharge customers or under-declare tax in a province that can seal your premises.</p>
<p>This guide compares how Punjab, Sindh, Khyber Pakhtunkhwa and Balochistan tax services and monitor invoices, and what that means for your POS and ERP.</p>

<div class="blog-callout"><p><strong>In short:</strong> sales tax on services is collected by four provincial authorities, each with its own Act, rates and invoice monitoring system. Standard rates are 16% in Punjab and 15% in the other three, with reduced rates for many sectors, often lower when the customer pays by card. Restaurants, hotels and some other sectors must send every invoice to the province in real time. Goods still go to FBR digital invoicing.</p></div>

<h2>1. Why services are taxed by the provinces</h2>
<p>Since the 18th Amendment to the Constitution in 2010, sales tax on services has been a provincial subject. Each province passed its own law and set up its own authority:</p>
<table>
  <thead><tr><th>Province</th><th>Authority</th><th>Main law</th><th>Invoice monitoring system</th></tr></thead>
  <tbody>
    <tr><td>Punjab</td><td>Punjab Revenue Authority (PRA)</td><td>Punjab Sales Tax on Services Act 2012</td><td>Electronic Invoice Monitoring System (eIMS)</td></tr>
    <tr><td>Sindh</td><td>Sindh Revenue Board (SRB)</td><td>Sindh Sales Tax on Services Act 2011</td><td>Online integration with SRB's computerised system, under the Online Integration of Business Rules 2022</td></tr>
    <tr><td>Khyber Pakhtunkhwa</td><td>Khyber Pakhtunkhwa Revenue Authority (KPRA)</td><td>Khyber Pakhtunkhwa Sales Tax on Services Act 2022</td><td>Restaurant Invoice Monitoring System (RIMS), and the Invoice Management and Reporting System (IMRS)</td></tr>
    <tr><td>Balochistan</td><td>Balochistan Revenue Authority (BRA)</td><td><a href="https://balochistan.gov.pk/wp-content/uploads/2024/10/the-balochistan-tax-on-services-act-2015-1.pdf">Balochistan Sales Tax on Services Act 2015</a></td><td>POS integration under the <a href="https://balochistan.gov.pk/wp-content/uploads/2024/10/The-Balochistan-Sales-Tax-Special-Procedure-Rules-2019-2019.pdf">Balochistan Sales Tax Special Procedure Rules 2019</a></td></tr>
  </tbody>
</table>
<p>Services in the Islamabad Capital Territory are taxed federally, by FBR, under a separate ordinance. This guide covers the four provinces.</p>

<h2>2. Rates compared</h2>
<p>Each Act has a standard rate and a schedule of reduced rates, usually without input tax adjustment (you cannot claim tax paid on your own purchases against a reduced-rate sale). The figures below reflect the provincial Finance Acts 2026 as summarised in <a href="https://assets.kpmg.com/content/dam/kpmg/pk/pdf/2026/07/A-Brief-of-Provincial-Tax-Laws-2026.pdf.coredownload.inline.pdf">KPMG's brief of provincial tax laws (July 2026)</a>, unless another source is linked.</p>
<table>
  <thead><tr><th></th><th>Punjab (PRA)</th><th>Sindh (SRB)</th><th>KP (KPRA)</th><th>Balochistan (BRA)</th></tr></thead>
  <tbody>
    <tr><td>Standard rate</td><td>16%</td><td>15% (<a href="https://www.ey.com/en_gl/technical/tax-alerts/2024-1353-pakistan-adopts-changes-to-provincial-sales-tax-laws">raised from 13% in July 2024</a>)</td><td>15% (reported)</td><td>15% (reported)</td></tr>
    <tr><td>Restaurants</td><td>8% without input tax where paid by card, mobile wallet or QR; 16% otherwise</td><td>15%; 8% on card or digital payment, unless the restaurant is integrated and permitted to charge 15% (<a href="https://www.thenews.com.pk/latest/1212600-srb-allows-top-karachi-restaurants-to-collect-15-service-tax-instead-of-8">The News</a>)</td><td>5% for restaurants with RIMS installed and working, instead of 8% (<a href="https://kpra.gov.pk/kpra-has-successfully-installed-restaurant-invoice-monitoring-system-rims-in-100-restaurants-across-khyber-pakhtunkhwa">KPRA</a>)</td><td>4% for restaurants issuing invoices from a POS machine (raised from 2% by the Finance Act 2026)</td></tr>
    <tr><td>Other 2026 changes noted</td><td>Rent-a-car to end consumers and accountancy services moved from 5% to 8% reduced rate; event management 8%</td><td>Accounting, auditing and bookkeeping, and machinery repair, moved from 8% to the 15% standard rate; beauty services 5% if integrated with SRB, 8% if not</td><td>New definition of "Point of Sale System" covering cloud and software billing; new section 34A for e-invoicing rules</td><td>Technical and engineering consultants 6% to 8%; commission agents 4% to 8%</td></tr>
  </tbody>
</table>
<p>Two patterns stand out. First, every province now links the rate to how the bill is paid or issued: card payments and integrated tills get the lower rate, which pushes sales into systems the authority can see. Second, a reduced rate usually means no input tax. A restaurant on Punjab's 8% card rate cannot claim the sales tax on its own purchases against it. That choice belongs in the ERP's tax setup, not just on the menu.</p>

<h2>3. Which services must report each invoice</h2>
<p>None of the provinces asks every service provider to send each invoice in real time, at least not yet. Each notifies sectors:</p>
<ul>
  <li><strong>Punjab.</strong> PRA has made eIMS compulsory for hotels, restaurants, coffee shops and marriage halls, and has banned handwritten receipts in these sectors, applying to businesses above a prescribed sales threshold (<a href="https://www.app.com.pk/?p=1285008">APP, October 2026</a>). PRA's technical specification lists restaurants, hotels, courier services and beauty parlours as sectors when registering a POS.</li>
  <li><strong>Sindh.</strong> The Online Integration of Business Rules 2022, amended by notification SRB-3-4/44/2025, list the classes that must integrate. <a href="https://customstoday.media/srb-further-amends-sales-tax-rules-for-online-business-integration/">Reported entries</a> include restaurants in hotels, restaurants with more than one branch in Sindh, outlets in air-conditioned malls, restaurants selling through an online marketplace, and restaurants with turnover over Rs5 million in the previous twelve tax periods.</li>
  <li><strong>Khyber Pakhtunkhwa.</strong> RIMS covers restaurants; the KP Finance Act 2026 penalty table also names IMRS and "any other prescribed e-invoicing system", and new section 34A lets the government prescribe e-invoicing for specified services, with thresholds and timelines to follow by notification.</li>
  <li><strong>Balochistan.</strong> BRA runs POS integration under its 2019 special procedure rules, and the 4% restaurant rate depends on a POS-issued invoice. We could not find a current public list of the classes BRA requires to integrate; ask BRA directly.</li>
</ul>
<p>If your sector is not notified today, you still issue tax invoices and file returns; you just do not stream each one. Expect the lists to grow.</p>

<h2>4. How each system works</h2>
<h3>Punjab: eIMS and the software fiscal device</h3>
<p>PRA's <a href="https://e.pra.punjab.gov.pk/templates/Technical_Specification_Software_Fiscal_Device_1.2_PRA.pdf">technical specification (version 1.2)</a>, written by PRAL, describes the setup. Each branch registers its POS on PRA's portal and receives a POS registration number. PRA supplies a small "software fiscal device" that is installed on the same machine as the POS and runs as a local web service at <code>http://localhost:8524/api/IMSFiscal/GetInvoiceNumberByModel</code>. The POS posts each invoice to it, gets back a PRA fiscal invoice number at once, and the service forwards stored invoices to PRA in a separate process. That design keeps the till working through short internet outages. Cloud systems can instead post directly to PRAL's endpoint (<code>https://ims.pral.com.pk/ims/production/api/Live/PostData</code>, with a sandbox equivalent).</p>
<p>The invoice carries header fields such as <code>POSID</code>, <code>USIN</code> (your own invoice number), <code>DateTime</code>, <code>TotalBillAmount</code>, <code>TotalSaleValue</code>, <code>TotalTaxCharged</code>, <code>PaymentMode</code> and <code>InvoiceType</code> (1 for a new invoice), and items with <code>ItemCode</code>, <code>PCTCode</code> (the service classification from the Second Schedule), <code>TaxRate</code>, <code>SaleValue</code> and <code>TaxCharged</code>. A return or cancellation is a credit invoice that quotes the original in <code>RefUSIN</code>. The receipt prints the PRA invoice number and a QR code that opens PRA's verification page.</p>
<figure class="blog-code"><figcaption>PRA eIMS: invoice posted by the POS and the reply (illustrative values; field names from PRA's specification 1.2)</figcaption><pre><code>{
  "InvoiceNumber": "",
  "POSID": 123456,
  "USIN": "LHR1-000982",
  "DateTime": "2026-12-15 20:14:00",
  "TotalBillAmount": 5400.0,
  "TotalQuantity": 3.0,
  "TotalSaleValue": 5000.0,
  "TotalTaxCharged": 400.0,
  "Discount": 0.0,
  "FurtherTax": 0.0,
  "PaymentMode": 2,
  "RefUSIN": null,
  "InvoiceType": 1,
  "Items": [
    { "ItemCode": "M-101", "ItemName": "Dinner, set menu", "Quantity": 3.0,
      "PCTCode": "98010000", "TaxRate": 8.0, "SaleValue": 5000.0,
      "TotalAmount": 5400.0, "TaxCharged": 400.0, "Discount": 0.0,
      "FurtherTax": 0.0, "InvoiceType": 1, "RefUSIN": null }
  ]
}

Reply:
{"InvoiceNumber": "900005201912120003690", "Response": "Invoice received successfully", "Code": "100"}</code></pre></figure>
<p>The <code>PaymentMode</code> codes and the correct <code>PCTCode</code> for your service are set in PRA's documents and Second Schedule; the values above are examples only.</p>
<h3>Khyber Pakhtunkhwa: RIMS</h3>
<p>KPRA's <a href="https://posregistration.kpra.gov.pk/docs">RIMS documentation for POS vendors</a> follows a similar pattern with a lighter message. The software is registered on KPRA's POS portal, which issues a <code>pos_id</code> and a secret <code>key</code>. Each invoice is posted to KPRA's live API, or to a KPRA Windows utility on <code>localhost:3000</code> that queues invoices when offline, with <code>invoice_no</code>, <code>amount</code> (excluding tax), <code>tax_rate</code>, <code>tax_amount</code>, <code>total_amount</code>, <code>date_time</code> and an optional <code>payment_mode</code> (1 cash, 2 card). Success returns HTTP 201. Cancelled or reduced bills go through a separate credit note API that references the original <code>invoice_no</code>. The QR code is built from <code>pos_id</code> and <code>invoice_no</code> and opens KPRA's verification page, where a customer can also complain.</p>
<h3>Sindh: SRB online integration</h3>
<p>SRB requires the notified classes to integrate their POS or invoicing software with its computerised system for real-time reporting, and only integrated restaurants that SRB has permitted may charge 15% on card payments; the rest charge 8%. We did not find a public SRB API specification. SRB provides technical details to registered businesses and their software vendors, so budget time for that exchange. The Sindh Finance Act 2026 adds a penalty of Rs100,000 to Rs1 million on anyone who supplies invoicing software that does not meet rule 29 of the Sindh Sales Tax Rules or rule 6 of the integration rules, so a vendor's compliance is now its own legal risk as well as yours.</p>
<h3>Balochistan: BRA POS integration</h3>
<p>BRA integrates POS systems under its 2019 special procedure rules. As with SRB, we found no public technical specification; request it from BRA when you register.</p>

<h2>5. Registration and returns</h2>
<p>You register separately with each province where you provide taxable services, online on that authority's portal, and receive a provincial registration (PRA uses the Punjab NTN, or PNTN). Each province expects a monthly return and payment for every registered person, filed on its own portal. The due dates are set in each province's rules and are close to, but not always the same as, FBR's; put each one in the finance calendar separately rather than assuming they match.</p>
<p>Two more points catch businesses out. Punjab's Act links input tax to the Active Taxpayers List: input tax on services bought from persons not on the list can be disallowed, and a person who misses the return due date for two consecutive periods can drop off it. And several provinces make a service recipient withhold tax in some cases, which your payables process has to handle too.</p>

<h2>6. Operating in more than one province</h2>
<p>A business that provides services in several provinces registers in each and charges each province's tax on the services provided there. The usual rule is that a service is taxed where it is provided, which for a restaurant or salon is simply the branch location. It gets harder for services delivered from one province to customers in another, such as consulting, IT or advertising. Each Act has its own place-of-supply rules, often looking at where the provider is resident and where the recipient is, and the provinces have overlapping claims in some cases. Agree the treatment for each such service line with your tax advisor and record it in the ERP, not in someone's head.</p>
<figure class="blog-split" aria-label="Choosing the authority for a service invoice">
<div class="split-from"><strong>Service invoice raised</strong></div>
<div class="split-branches">
<div><span class="split-tag">Branch-based</span><strong>Branch province</strong><span>Restaurant, hotel, salon: the province where the branch is</span></div>
<div><span class="split-tag">Cross-province</span><strong>Advisor's rule</strong><span>Consulting, IT, advertising: per the agreed place-of-supply treatment</span></div>
<div><span class="split-tag">Goods in the same sale</span><strong>FBR</strong><span>Split the goods lines to FBR digital invoicing</span></div>
</div><figcaption>Each invoice line needs an authority before it needs a rate.</figcaption></figure>

<h2>7. How this sits alongside FBR digital invoicing</h2>
<p>FBR digital invoicing covers sales tax on goods for every federally registered person. Provincial systems cover services in their notified sectors. They do not replace each other. A hotel in Lahore reports room and food bills to PRA's eIMS; if it also sells packaged goods from a shop and is registered with FBR, those sales go through FBR. A Tier-1 retailer with a café reports till sales to FBR's POS system and the café's bills to the province.</p>
<p>The boundary is contested. In March 2026 FBR circulated draft SRO 288(I)/2026, which would bring service providers into FBR's POS and e-invoicing system for income tax documentation. <a href="https://profit.pakistantoday.com.pk/2026/03/11/provincial-tax-authorities-oppose-fbrs-move-to-link-service-providers-to-federal-pos-e-invoicing-system">SRB and BRA objected</a>, pointing out that these businesses already integrate with provincial systems, and asked FBR to consult first. We have not seen the final notification. If you run a services business, watch for it: you could end up reporting the same bill twice.</p>

<h2>8. Setting up your ERP</h2>
<ul>
  <li><strong>Tax codes by province and rate.</strong> One code per province, rate and condition, for example PB-SVC-16, PB-REST-8-CARD, SD-SVC-15, SD-REST-8-DIGITAL, KP-REST-5-RIMS, BA-REST-4-POS. Each code records whether input tax is allowed.</li>
  <li><strong>Payment method drives the rate.</strong> Where the rate depends on card or cash, the POS or ERP must choose the code at payment, not at order. A split payment may need two lines.</li>
  <li><strong>Place of supply on the line.</strong> Store the province on each service line, derived from the branch or the agreed rule for cross-province services, and validate that the tax code matches it.</li>
  <li><strong>Service classification.</strong> Map each service item to the province's classification code (PRA's PCT code, SRB's CPC code) so returns and integration messages carry it.</li>
  <li><strong>Separate registrations.</strong> Hold the PRA, SRB, KPRA and BRA registration numbers on the legal entity or operating unit, so invoices print the right one.</li>
  <li><strong>One posting service per destination.</strong> Keep the FBR, PRA, SRB, KPRA and BRA connections as separate adapters with their own retry queues. Store each returned invoice number and QR link against the invoice.</li>
  <li><strong>Credit notes.</strong> Every authority treats a cancelled bill as a credit note against the original. Make the ERP's void function produce one, never a silent deletion.</li>
  <li><strong>Returns by province.</strong> Report output tax by province from the tax codes, and reconcile it each month with the authority's record of your integrated invoices. Under KP's 2026 penalty table, failing to integrate a required system costs Rs500,000 or 5% of the tax involved, whichever is higher, per instance; in Punjab, failure to issue a tax invoice now carries up to Rs500,000 on first default and Rs1 million after.</li>
</ul>

<h2>9. A worked example</h2>
<p>A family of four eats at a restaurant group's Lahore branch. The bill before tax is Rs5,000 and they pay by card. Under Punjab's reduced rate for card payments, tax is 8% = Rs400 and the bill is Rs5,400. The same bill paid in cash is taxed at 16% = Rs800, total Rs5,800. The POS posts the invoice to the PRA fiscal device, prints the PRA invoice number and QR code, and the ERP books Rs400 to the Punjab output tax account under a code that allows no input tax.</p>
<p>The same meal at the Peshawar branch, with RIMS running, is taxed at 5% = Rs250, and the invoice goes to KPRA. In Karachi, a card payment at a restaurant SRB has not permitted to charge 15% is taxed at 8% = Rs400 and reported to SRB. The group's ERP now has three output tax accounts, three registration numbers and three monthly returns for one menu.</p>

<h2>10. Before you start</h2>
<ul>
  <li>List every branch and service line with its province.</li>
  <li>Confirm with each authority whether your sector is notified for invoice integration, and above what threshold.</li>
  <li>Check whether your POS vendor already supports PRA, SRB, KPRA and BRA, and ask for proof of an accepted invoice in each.</li>
  <li>Agree the place-of-supply treatment for any service delivered across provinces.</li>
  <li>Build the tax code table and test the card and cash rates on real bills.</li>
</ul>
<p><em>Last checked 15 December 2026. We read PRA's eIMS specification and KPRA's RIMS documentation directly. Rates and 2026 changes come from KPMG's July 2026 summary of the provincial Finance Acts and the reports linked above, and the KP and Balochistan standard rates are as reported by secondary sources. Provincial rules change every budget. This post is a practical guide, not tax advice: confirm the current rules with the authority concerned or your tax advisor.</em></p>
`,
  },
  {
    slug: "daraz-oracle-integration",
    title: "Selling on Daraz with Oracle EBS behind it",
    seoTitle: "Daraz and Oracle EBS Integration: Orders, Stock, Payouts",
    category: "Integration",
    date: "2026-12-15",
    author: "OraDigitals team",
    summary: "How to connect a Daraz seller account to Oracle E-Business Suite: the Daraz Open Platform API, mapping SKUs, pushing stock and prices, bringing orders, cancellations and returns into Oracle, and reconciling Daraz payouts, commission and fees in Receivables and the general ledger.",
    services: ["ecommerce-solutions/ecommerce-integration","system-integration","oracle-erp"],
    caseStudies: ["treet-daraz-integration","treet-corporation"],
    ctaTitle: "Selling on Daraz and running Oracle?",
    sources: [{"label":"Daraz Open Platform: developer documentation (checked 15 Dec 2026)","url":"https://open.daraz.com/doc/doc.htm"},{"label":"Lazada Seller Center API: order process flow (Lazada and Daraz are both Alibaba marketplaces; checked 15 Dec 2026)","url":"https://lazada-sellercenter.readme.io/docs/process-flow"},{"label":"TechCrunch: Alibaba buys Rocket Internet's Daraz, 8 May 2018","url":"https://techcrunch.com/2018/05/08/alibaba-buys-rocket-internets-daraz/"},{"label":"Daraz Seller Center help: Fulfilment by Daraz eligibility (checked 15 Dec 2026)","url":"https://img-ovs.alicdn.com/other/common/b61083b5e2094cf08fb884659837511f"},{"label":"Oracle: Order Management Implementation Guide R12.2, Order Import (checked 15 Dec 2026)","url":"https://docs.oracle.com/cd/E26401_01/doc.122/e48842/T373258T376579.htm"}],
    body: `
<p>Daraz sells your product on a Saturday night. By Monday morning your team has to confirm the order in Seller Center before the deadline, pack it with Daraz's label, reduce stock in Oracle so your own website does not sell the same unit twice, raise the sale in Oracle so it reaches Receivables, and, three weeks later, work out why the Daraz payout is PKR 18,000 less than the orders you delivered. Done by hand, each of those steps is a chance to oversell, miss a deadline or lose track of money.</p>
<p>This guide explains how a Daraz seller account is connected to Oracle E-Business Suite (EBS): what the Daraz API offers, how products and stock are matched, how orders and returns enter Oracle, and how payouts and fees are reconciled. We use our Treet Daraz work only for what its case study describes.</p>

<div class="blog-callout"><p><strong>In short:</strong> Oracle stays the master for items, prices and stock, and pushes them to Daraz through the Daraz Open Platform API. Daraz orders are pulled on a schedule, created in Oracle Order Management with Daraz as the order source, and moved through Daraz's own packed and ready-to-ship steps. Daraz, not the shopper, is the party that pays you, so the receivable and the fees sit against Daraz in Oracle and are cleared from its statement.</p></div>

<h2>1. What makes Daraz different from your own store</h2>
<p>On WooCommerce or Shopify you own the checkout, the courier choice and the money. On Daraz, the marketplace owns all three. That changes the integration in four ways:</p>
<ul>
<li><strong>Fulfilment follows Daraz's process.</strong> Orders move through statuses that Daraz defines, with shipping labels and documents issued by Daraz. You cannot simply book your own courier.</li>
<li><strong>The customer pays Daraz.</strong> Daraz collects cash on delivery or card payments, deducts its commission and fees, and pays you the net on its own cycle.</li>
<li><strong>Deadlines are set by Daraz.</strong> Late confirmations and late handovers hurt your seller rating, so order sync cannot wait for an overnight batch.</li>
<li><strong>Returns come back through Daraz,</strong> with their own statuses and inspection, rather than straight to your warehouse from the customer.</li>
</ul>
<p>The <a href="/customers/case-studies/treet-daraz-integration">Treet Daraz case study</a> describes the same starting point: Daraz orders, stock and dispatch were handled in Seller Center, outside the order management system and Oracle workflow that already ran Treet's own online store.</p>

<h2>2. The Daraz Open Platform API</h2>
<p>Daraz offers sellers and their developers an API through the <a href="https://open.daraz.com/doc/doc.htm">Daraz Open Platform</a>. You register an app, apply for the API groups you need, and the seller authorises your app so it receives an access token (with a refresh token to renew it). Each call is signed with your app secret. Calls go to a country endpoint; for Pakistan that is the <code>api.daraz.pk</code> host.</p>
<p>Daraz has been part of Alibaba since <a href="https://techcrunch.com/2018/05/08/alibaba-buys-rocket-internets-daraz/">May 2018</a>, and its seller API closely follows the one used by Lazada, Alibaba's South-East Asian marketplace. Lazada's public <a href="https://lazada-sellercenter.readme.io/docs/process-flow">process flow</a> is a useful map of how the calls fit together. The Daraz documentation itself is behind a developer login, so confirm exact paths and parameters in the Daraz API Explorer for your account before building. The groups you will use are:</p>
<table>
<thead><tr><th>Area</th><th>What it does</th><th>Typical calls (check names in Daraz's API reference)</th></tr></thead>
<tbody>
<tr><td>Products</td><td>Create listings, update attributes, read your catalogue and Daraz's own SKU IDs</td><td>Create product, update product, get products</td></tr>
<tr><td>Price and stock</td><td>Change sellable quantity and price per seller SKU</td><td>Update price and quantity</td></tr>
<tr><td>Orders</td><td>List orders created or updated after a time, read order items</td><td>Get orders, get order items</td></tr>
<tr><td>Fulfilment</td><td>Mark items packed, get shipping label and invoice documents, mark ready to ship, cancel</td><td>Set status to packed, get document, set status to ready to ship, cancel</td></tr>
<tr><td>Returns</td><td>Read return requests and their status</td><td>Reverse order / return calls</td></tr>
<tr><td>Finance</td><td>Read transactions per order item (item price, commission, fees) and payout status</td><td>Transaction details, payout status</td></tr>
</tbody>
</table>
<p>On Lazada, order listing is filtered by an updated-after timestamp and paged with limit and offset, and the fulfilment sequence is: get orders, get order items, set packed (which returns a tracking number), get documents (airway bill, invoice, pick list), then set ready to ship. Expect the Daraz flow to look the same, and test it in the API Explorer.</p>

<h3>Fulfilment models</h3>
<p>Daraz runs more than one fulfilment model, and the integration differs for each.</p>
<figure class="blog-split" aria-label="Daraz fulfilment models and what Oracle needs to do"><div class="split-from"><strong>A Daraz order</strong></div><div class="split-branches split-2"><div><span class="split-tag">Seller fulfilled</span><strong>You pack and hand over</strong><span>Stock stays in your Oracle warehouse. Pick, pack and ship confirm in Oracle, then mark packed and ready to ship on Daraz. Daraz's logistics partner collects.</span></div><div><span class="split-tag">FBD</span><strong>Fulfilment by Daraz</strong><span>You send stock to a Daraz warehouse in advance. Oracle treats it as a separate location: a transfer out on dispatch, a sale when Daraz reports delivery.</span></div></div><figcaption>The fulfilment model decides where stock sits in Oracle and which Daraz status calls you make.</figcaption></figure>
<p>Under Fulfilment by Daraz (FBD), Daraz stores and ships your stock. According to <a href="https://img-ovs.alicdn.com/other/common/b61083b5e2094cf08fb884659837511f">Daraz's FBD help page</a>, sellers with less than two months on the platform are not eligible, and eligible sellers see an FBD tab in Seller Center. For Oracle, set up a subinventory or organisation for "Daraz FBD warehouse" so stock you have sent is still on your balance sheet but no longer available to your own website.</p>

<h2>3. Mapping SKUs</h2>
<p>Every Daraz listing has a seller SKU that you choose, and Daraz assigns its own IDs to the product and each variation. The seller SKU is your link to Oracle, so set it equal to the Oracle item number wherever you can. Where you cannot (an old listing with reviews you do not want to lose, or a bundle), keep a mapping table in the integration:</p>
<table>
<thead><tr><th>Daraz seller SKU</th><th>Daraz SKU ID</th><th>Oracle item</th><th>Quantity per Daraz unit</th><th>Notes</th></tr></thead>
<tbody>
<tr><td>TR-RZ-010</td><td>illustrative</td><td>TR-RZ-010</td><td>1</td><td>Same code, simplest case</td></tr>
<tr><td>RZ-PACK-3</td><td>illustrative</td><td>TR-RZ-010</td><td>3</td><td>Bundle of three, sold only on Daraz</td></tr>
<tr><td>BLADE-OLD-5</td><td>illustrative</td><td>TR-BL-005</td><td>1</td><td>Legacy listing kept for reviews</td></tr>
</tbody>
</table>
<p>The quantity column matters for bundles. If Oracle has 90 single packs available, the bundle can show at most 30, and a sale of one bundle must reduce Oracle stock by three. Decide whether Oracle holds bundles as kits (a bill of materials) or whether the integration explodes them into components on the order. For low volumes, exploding on the order is simpler.</p>
<p>Check the mapping weekly: any Daraz listing whose seller SKU has no Oracle match is a listing that will produce failed orders.</p>

<h2>4. Syncing stock and prices</h2>
<h3>Stock</h3>
<p>Daraz and your website usually draw on the same stock. The integration should calculate one sellable figure from Oracle (available to transact in the web warehouse, less a safety buffer) and allocate it across channels. Two common rules:</p>
<ul>
<li><strong>Shared pool:</strong> both channels see the same number. Simple, but two channels selling the last units at once can oversell.</li>
<li><strong>Channel quotas:</strong> for example 70 per cent to the website and 30 per cent to Daraz for each item, or a fixed reserve for Daraz during a Daraz campaign.</li>
</ul>
<p>Worked example: Oracle shows 84 available. With a 6-unit buffer and a 30 per cent Daraz quota, Daraz is sent 23 (30 per cent of 78, rounded down) and the website 55. When a Daraz order for 2 arrives, the integration reduces Daraz to 21 at once and the next Oracle-based calculation confirms it.</p>
<p>Push changed items every 5 to 15 minutes, and more often during Daraz sale events such as 11.11. Batch the updates; on Lazada the price and quantity update accepts a limited number of SKUs per call, so plan for batches and a queue rather than one call per item.</p>

<h3>Prices</h3>
<p>Decide whether Daraz prices come from an Oracle price list or are set by your e-commerce team in Seller Center. Because Daraz's commission and fees come out of the sale price, many sellers keep a separate Daraz price list in Oracle that is higher than the website price. Campaign prices (special price with start and end dates) are best loaded in advance. Never let two systems both write prices to Daraz; the last writer wins and nobody knows which price was live.</p>

<h2>5. Bringing Daraz orders into Oracle</h2>
<p>Daraz has no webhook you can rely on in the same way as Shopify, so the integration polls: every 5 to 10 minutes, ask Daraz for orders updated since the last successful run, then fetch their items. Store the raw response before you process it.</p>
<p>Each new order then follows the same path as a website order. In Oracle Order Management, create it through the standard <a href="https://docs.oracle.com/cd/E26401_01/doc.122/e48842/T373258T376579.htm">Order Import open interface</a> (or the Process Order API it calls), with:</p>
<ul>
<li>an order source of DARAZ, so reports separate the channel;</li>
<li>the Daraz order number in <code>ORIG_SYS_DOCUMENT_REF</code> and the Daraz order item ID in <code>ORIG_SYS_LINE_REF</code>, because Daraz statuses, returns and fees are all reported per order item;</li>
<li>a single "Daraz" customer as the bill-to, since Daraz pays you, with the shopper's name and city only as ship-to or reference details;</li>
<li>an order type for Daraz that uses the right price list, warehouse and invoice source.</li>
</ul>
<figure class="blog-code"><figcaption>A Daraz order item as the integration stores it before Oracle (illustrative values, field names simplified)</figcaption><pre><code>{
  "channel": "DARAZ",
  "darazOrderNumber": "200123456789012",
  "darazOrderItemId": "200123456789013",
  "sellerSku": "RZ-PACK-3",
  "oracleItem": "TR-RZ-010",
  "oracleQuantity": 3,
  "itemPrice": 1299.00,
  "paidPrice": 1199.00,
  "voucherSeller": 100.00,
  "paymentMethod": "COD",
  "darazStatus": "pending",
  "createdAt": "2026-12-12T22:41:00+05:00",
  "oracle": { "orderSource": "DARAZ", "billTo": "DARAZ PK", "status": "STAGED" }
}</code></pre></figure>
<p>Note the difference between item price and paid price. A voucher funded by you is a discount on your sale and should reach Oracle as a price adjustment. A voucher funded by Daraz is not your discount; you are paid the full price and the voucher should not reduce revenue in Oracle. Your Daraz statement shows which is which, so check it for each campaign.</p>

<h3>Moving the order through Daraz's steps</h3>
<figure class="blog-flow" aria-label="Daraz order through Oracle and back"><ol><li><strong>Pending on Daraz</strong><span>Order pulled, mapped, created in Oracle as a booked sales order</span></li><li><strong>Picked in Oracle</strong><span>Pick release and pick confirm in the web warehouse</span></li><li><strong>Packed on Daraz</strong><span>Integration marks items packed, gets the tracking number and label</span></li><li><strong>Ready to ship</strong><span>Ship confirm in Oracle, ready to ship on Daraz, handover to Daraz logistics</span></li><li><strong>Delivered</strong><span>Daraz status read back, Oracle invoice and receivable against Daraz</span></li></ol><figcaption>Oracle does the warehouse work; the integration mirrors each step on Daraz so deadlines are met without Seller Center.</figcaption></figure>
<p>Treet's case study describes this approach: Daraz orders are imported into the OMS alongside WooCommerce orders and marked by sales channel, follow the existing workflow into Oracle Order Management, and the OMS updates order statuses on Daraz and retrieves the marketplace's shipping documents for dispatch, using the existing dispatch workflow and Oracle EBS forms.</p>

<h2>6. Cancellations and returns</h2>
<p>Three things come back from Daraz, and each needs a different action in Oracle:</p>
<ol>
<li><strong>Cancelled before shipping</strong> (by the shopper, Daraz or you): cancel the Oracle order line. If stock was reserved or picked, it goes back to available. No invoice exists, so finance has nothing to do.</li>
<li><strong>Failed delivery or returned to seller</strong> (the shopper refused the parcel): Oracle has already shipped it, and possibly invoiced. Receive the stock back with a return order (an RMA, return material authorisation) and issue a credit memo against the Daraz receivable when the parcel arrives.</li>
<li><strong>Customer return after delivery:</strong> Daraz handles the request and inspection. When the item comes back to you, receive it into a returns subinventory, inspect it, and only then move good stock to available. The credit memo matches the refund Daraz deducts from your statement.</li>
</ol>
<p>Order Import handles returns as well as orders, so returns can use the same interface with a return order type and a reference back to the original Daraz order item. The Treet case study notes that cancellations and returns raised on Daraz are brought back into the OMS so order records and stock stay consistent across Daraz, the OMS and Oracle EBS.</p>

<h2>7. Reconciling Daraz payouts in Oracle</h2>
<p>This is the part finance teams care about most, and the part most integrations leave out. Daraz pays you the net of what shoppers paid, less its charges, on a cycle shown in your Seller Center statements. The deductions typically include a commission on each delivered item (a percentage that varies by category), a payment or handling fee, shipping charges or subsidies, and sales tax on those fees, plus any penalties and the refunds for returns. Your account statement in Seller Center lists each transaction against an order item; the finance API exposes the same detail.</p>

<h3>The accounting pattern</h3>
<p>Treat Daraz as a customer who owes you the gross sale and a supplier who charges you fees.</p>
<ol>
<li><strong>On delivery (or ship confirm, by your policy):</strong> Oracle Receivables invoice to the Daraz customer at the gross price, with output sales tax as usual.</li>
<li><strong>On each statement:</strong> book Daraz's commission and fees as expenses, with input tax where you hold a valid tax invoice from Daraz. Many sellers do this as a payables invoice from Daraz netted against the receivable; others use a receivables adjustment or a receipt write-off activity. Agree the method with your auditor.</li>
<li><strong>On payout:</strong> a receipt for the amount that reached your bank, applied to the Daraz invoices in that statement, with the fee document netted off.</li>
<li><strong>Returns and refunds:</strong> credit memos that match Daraz's reversal lines.</li>
</ol>
<p>Worked example (illustrative figures, not Daraz's actual rates). One statement period covers 180 delivered order items with gross item value of PKR 312,000. Daraz deducts commission of PKR 28,080, payment fees of PKR 6,240, shipping charges of PKR 9,900 and tax on fees of PKR 6,640, and reverses PKR 7,800 for four returns. The payout is PKR 253,340.</p>
<table>
<thead><tr><th>Line</th><th>Amount (PKR)</th><th>Oracle treatment</th></tr></thead>
<tbody>
<tr><td>Delivered items, gross</td><td>312,000</td><td>AR invoices to Daraz, already created on delivery</td></tr>
<tr><td>Returns reversed</td><td>(7,800)</td><td>Credit memos on the four original invoices</td></tr>
<tr><td>Commission</td><td>(28,080)</td><td>Expense: marketplace commission</td></tr>
<tr><td>Payment fees</td><td>(6,240)</td><td>Expense: payment handling</td></tr>
<tr><td>Shipping charges</td><td>(9,900)</td><td>Expense: outbound freight</td></tr>
<tr><td>Tax on fees</td><td>(6,640)</td><td>Input tax recoverable, if supported by Daraz's tax invoice</td></tr>
<tr><td><strong>Payout received</strong></td><td><strong>253,340</strong></td><td>AR receipt applied to the period's Daraz invoices, net of the fee document</td></tr>
</tbody>
</table>
<p>The integration reads the statement transactions, matches each line to an Oracle invoice through the Daraz order item ID, and produces the fee document and the receipt application ready for a finance user to approve. Anything it cannot match goes to an exception list: items Daraz paid for that Oracle never invoiced, Oracle invoices older than two statement cycles with no payment, and fees on orders that were cancelled. Reviewing that short list each cycle is how the PKR 18,000 gap from the opening paragraph is found in minutes rather than days.</p>
<p>For reporting, give each fee type its own GL account (or at least its own sub-account under selling expenses). After three months you can see the true margin on Daraz by category, which is the figure that decides which products are worth listing there.</p>

<h2>8. Tax on Daraz sales</h2>
<p>Daraz sales are your sales for sales tax and income tax, and where you are in the FBR's digital invoicing or point-of-sale scheme, they need invoices reported like any other. Our <a href="/blog/fbr-digital-invoicing-erp">FBR digital invoicing guide</a> covers who is covered. The practical step is to make sure Daraz orders produce Oracle invoices through the same invoicing and FBR reporting path as your website orders, rather than living only in Seller Center. Withholding by Daraz, where it applies, should be booked as tax deducted at source against the receivable; confirm the current position with your tax adviser.</p>

<h2>9. Run it as one operation</h2>
<p>The main benefit of connecting Daraz through the same order layer as your website is that the operations team works in one place. Treet's case study describes one OMS dashboard and set of reports showing website and Daraz orders together, with the sales channel visible on each order. Whatever you build, give someone the daily job of checking four things: unmapped Daraz SKUs, failed orders, orders close to Daraz's handover deadline, and unmatched statement lines.</p>

<h2>Where to start</h2>
<p>Export your Daraz product list and your Oracle item list and match them in a spreadsheet: that tells you how much SKU clean-up is needed. Then download one month's Daraz statement and try to tie it to your bank receipt and to Oracle. The gaps you find are the requirements for the integration.</p>
`,
  },
  {
    slug: "connect-online-store-to-oracle-ebs",
    title: "Connecting WooCommerce or Shopify to Oracle EBS: a technical and business guide",
    seoTitle: "WooCommerce and Shopify to Oracle EBS Integration Guide",
    category: "Integration",
    date: "2026-12-15",
    author: "OraDigitals team",
    summary: "How online orders actually get into Oracle E-Business Suite: Order Import interface tables or the Process Order API, where stock figures come from, what WooCommerce and Shopify webhooks and rate limits mean for your design, plus customers, couriers, cash on delivery and FBR invoice numbers.",
    services: ["ecommerce-solutions/ecommerce-integration","system-integration","oracle-erp"],
    caseStudies: ["treet-corporation","treet-daraz-integration","primmeshiper"],
    ctaTitle: "Planning a store and Oracle EBS integration?",
    sources: [{"label":"Oracle: Order Management Implementation Guide R12.2, Order Import (checked 15 Dec 2026)","url":"https://docs.oracle.com/cd/E26401_01/doc.122/e48842/T373258T376579.htm"},{"label":"Oracle: EBS Interfaces Reference, Order Management Order Import setup data (checked 15 Dec 2026)","url":"https://docs.oracle.com/cd/E26401_01/doc.122/e89328/T664216T664405.htm"},{"label":"Oracle: Order Management APIs and Open Interfaces manual, Release 11i, Process Order API (checked 15 Dec 2026)","url":"https://docs.oracle.com/cd/B11454_03/acrobat/115omapi.pdf"},{"label":"WooCommerce: REST API documentation, orders endpoint (checked 15 Dec 2026)","url":"https://woocommerce.github.io/woocommerce-rest-api-docs/"},{"label":"WooCommerce: Webhooks documentation (checked 15 Dec 2026)","url":"https://woocommerce.com/document/webhooks/"},{"label":"Shopify: GraphQL Admin API rate limits (checked 15 Dec 2026)","url":"https://shopify.dev/docs/apps/build/apis/graphql-admin/rate-limits"},{"label":"Shopify: About webhooks (checked 15 Dec 2026)","url":"https://shopify.dev/docs/apps/build/webhooks"},{"label":"Shopify: Troubleshooting webhooks, retries and timeouts (checked 15 Dec 2026)","url":"https://shopify.dev/docs/apps/build/webhooks/troubleshooting-webhooks"}],
    body: `
<p>An online order for two razor packs, paid cash on delivery, delivered to Multan. In the store it takes the customer a minute. Behind the store, without an integration, it takes your team far longer: someone keys the order into Oracle E-Business Suite (EBS), checks stock in a second screen, books the courier on the courier's portal, copies the tracking number back to the store, and two weeks later tries to match a courier's cash remittance against a list of orders in a spreadsheet. At 30 orders a day that is irritating. At 300 a day during a sale it breaks.</p>
<p>This guide explains how the connection is built in practice: which Oracle interfaces bring orders in, where the stock figure should come from, what WooCommerce and Shopify will and will not do for you, and the business decisions (customers, couriers, cash on delivery, FBR invoice numbers) that decide whether the project works after go-live. We refer to our work for Treet and Primmeshiper only where their case studies describe it.</p>

<div class="blog-callout"><p><strong>In short:</strong> Orders go into Oracle EBS through its standard Order Import open interface (or the Process Order API it calls), never by writing to Oracle's order tables directly. Stock goes the other way from Oracle Inventory to the store. Webhooks from the store are fast but not guaranteed, so you always need a scheduled reconciliation job and a failed-order queue a person actually watches.</p></div>

<h2>1. Which system owns what</h2>
<p>Every piece of data needs one master. Agree it in writing before anyone writes code, because most integration faults we are asked to fix come from two systems that both believe they own the same field.</p>
<table>
<thead><tr><th>Data</th><th>Usual master</th><th>Direction</th><th>Typical frequency</th></tr></thead>
<tbody>
<tr><td>Item code (SKU), unit, tax category</td><td>Oracle Inventory item master</td><td>Oracle to store</td><td>When an item is created or changed</td></tr>
<tr><td>Product descriptions, images, categories for shoppers</td><td>Store</td><td>Store only</td><td>Not synced</td></tr>
<tr><td>Selling price</td><td>Oracle price list (or store, if marketing runs prices)</td><td>One direction only</td><td>A few times a day</td></tr>
<tr><td>Available stock</td><td>Oracle Inventory</td><td>Oracle to store</td><td>Every 5 to 15 minutes, faster in sales</td></tr>
<tr><td>Orders</td><td>Store (created), Oracle (fulfilled and invoiced)</td><td>Store to Oracle, status back</td><td>Within minutes</td></tr>
<tr><td>Tracking number, delivery status</td><td>Courier</td><td>Courier to Oracle/order layer to store</td><td>On booking, then on each status change</td></tr>
<tr><td>Payment and receipt</td><td>Bank, gateway or courier remittance</td><td>Into Oracle Receivables</td><td>Daily</td></tr>
</tbody>
</table>
<p>Treet's case study describes this split: product catalogues, categories, prices, stock and orders are synchronised between WooCommerce and Oracle EBS, and master data was first uploaded from Oracle EBS to WooCommerce to give both systems the same starting point.</p>

<h2>2. Getting orders into Oracle EBS</h2>
<p>Oracle gives you two supported ways in. Both end in the same place, the base order tables behind the Sales Orders form, and both apply Oracle's own validation (customer, item, price list, order type, warehouse). Inserting rows directly into <code>OE_ORDER_HEADERS_ALL</code> or <code>OE_ORDER_LINES_ALL</code> skips that validation and the workflow that drives booking and shipping. Do not do it.</p>

<h3>Option A: Order Import interface tables</h3>
<p>Order Import is Order Management's open interface for creating, changing and cancelling orders and returns from outside systems. According to <a href="https://docs.oracle.com/cd/E26401_01/doc.122/e48842/T373258T376579.htm">Oracle's R12.2 implementation guide</a>, you stage data in interface tables and the Order Import concurrent program then calls the Process Order API to validate it and write it to the base tables. The header goes into <code>OE_HEADERS_IFACE_ALL</code> and lines into <code>OE_LINES_IFACE_ALL</code>; Oracle's <a href="https://docs.oracle.com/cd/E26401_01/doc.122/e89328/T664216T664405.htm">interfaces reference</a> shows both tables populated with <code>ORDER_SOURCE_ID</code>, <code>ORIG_SYS_DOCUMENT_REF</code>, <code>OPERATION_CODE</code> = INSERT and, on the header, <code>BOOKED_FLAG</code> = Y to create the order already booked. Booking can also be requested by loading <code>BOOK_ORDER</code> into the actions interface table, <code>OE_ACTIONS_IFACE_ALL</code>. There are further interface tables for price adjustments, payments, sales credits and new customers and addresses.</p>
<p>Three details from the same guide shape the whole design:</p>
<ul>
<li><strong>The store's order number is your key.</strong> <code>ORIG_SYS_DOCUMENT_REF</code> plus <code>ORDER_SOURCE_ID</code> identify an order for later changes, and <code>ORIG_SYS_LINE_REF</code> identifies a line. Put the WooCommerce or Shopify order number there and define an order source per channel (for example WEBSTORE, DARAZ). Every order can then be traced from Oracle back to the store.</li>
<li><strong>It is all or nothing per order.</strong> If one line fails, for example an unknown item, the whole order stays in the interface tables with <code>ERROR_FLAG</code> set. That is what you want: no half orders in Oracle.</li>
<li><strong>Errors are visible in Oracle.</strong> The Order Import Corrections window lets a user find failed orders, read the messages, fix fields and re-import. A Validate Mode parameter checks a batch without writing it, and <code>REJECT_FLAG</code> discards duplicates.</li>
</ul>
<p>This is the right default for a store that sends a steady stream of orders, because it is batch-friendly, auditable and gives the Oracle team a standard screen to fix problems.</p>

<h3>Option B: calling the Process Order API directly</h3>
<p><code>OE_ORDER_PUB.PROCESS_ORDER</code> is the public PL/SQL API that Order Import itself uses. Oracle documents it in its <a href="https://docs.oracle.com/cd/B11454_03/acrobat/115omapi.pdf">Order Management APIs and Open Interfaces manual</a>, and Oracle Support notes that its call structure has not changed between 11i and R12. Your integration passes a header record and a table of line records, and gets back a return status and messages in the same call. Use it when the store or order layer needs an immediate answer (the Oracle order number, or a rejection) instead of waiting for the next Order Import run. The price is that your code must handle the errors that Order Import would otherwise park in the Corrections window, so you build your own error queue.</p>

<figure class="blog-split" aria-label="Two ways to create orders in Oracle EBS"><div class="split-from"><strong>Order from the store, checked by the order layer</strong></div><div class="split-branches split-2"><div><span class="split-tag">Batch</span><strong>Order Import</strong><span>Rows in OE_HEADERS_IFACE_ALL and OE_LINES_IFACE_ALL, Order Import run every few minutes, failures fixed in the Corrections window</span></div><div><span class="split-tag">Real time</span><strong>OE_ORDER_PUB.PROCESS_ORDER</strong><span>One PL/SQL call per order, Oracle order number or error returned at once, failures held in your own queue</span></div></div><figcaption>Both routes use Oracle's own validation and workflow. Neither writes to the base order tables directly.</figcaption></figure>

<p>This is how a staged order looks. Column names are Oracle's; the values are illustrative.</p>
<figure class="blog-code"><figcaption>Staging one web order for Order Import (illustrative values)</figcaption><pre><code>INSERT INTO oe_headers_iface_all
  (order_source_id, orig_sys_document_ref, org_id, order_type_id,
   sold_to_org_id, price_list_id, transactional_curr_code,
   ordered_date, booked_flag, operation_code, created_by, creation_date,
   last_updated_by, last_update_date)
VALUES
  (1021, 'WC-104582', 204, 1437,
   5520, 1000, 'PKR',
   SYSDATE, 'Y', 'INSERT', 0, SYSDATE, 0, SYSDATE);

INSERT INTO oe_lines_iface_all
  (order_source_id, orig_sys_document_ref, orig_sys_line_ref,
   inventory_item_id, ordered_quantity, unit_selling_price,
   calculate_price_flag, operation_code, created_by, creation_date,
   last_updated_by, last_update_date)
VALUES
  (1021, 'WC-104582', '1',
   249, 2, 450, 'N', 'INSERT', 0, SYSDATE, 0, SYSDATE);
-- then submit the Order Import concurrent program for source 1021</code></pre></figure>
<p>Note <code>CALCULATE_PRICE_FLAG</code> = N on the line: it tells Oracle to keep the price the customer actually paid in the store, rather than repricing from the price list. If the store gave a discount code, send it as a price adjustment so the discount is visible in Oracle and not hidden inside a lower unit price.</p>

<h2>3. Item and stock: what the store should show</h2>
<p>The store should show what can be sold, not what is on the shelf. On-hand stock in Oracle Inventory includes units that are already reserved for other orders, allocated to pick slips or sitting in a subinventory you never sell from, such as damaged goods or a quality hold.</p>
<p>The on-hand detail lives in <code>MTL_ONHAND_QUANTITIES_DETAIL</code>. EBS also has a public API, <code>INV_QUANTITY_TREE_PUB.QUERY_QUANTITIES</code>, which returns quantity on hand, available to reserve and available to transact after reservations and pending allocations. It is widely used for this purpose but we did not find it in Oracle's public online documentation, so check the reference for your release (Oracle Support Doc ID 2694883.1 covers the available-to-transact question). In practice we decide three things with the client:</p>
<ol>
<li><strong>Which organisation and subinventories feed the web.</strong> Usually one finished-goods warehouse, excluding returns and damaged stock.</li>
<li><strong>A safety buffer.</strong> If Oracle shows 12 units of an item, publish 10. The two units cover the gap between a sale in the store and the next stock push.</li>
<li><strong>Units of measure.</strong> If Oracle stocks in cartons of 12 and the store sells singles, the conversion must be fixed in one place, ideally Oracle's item UOM conversions.</li>
</ol>
<p>Worked example: Oracle shows 120 on hand in the finished goods subinventory, 30 reserved for a distributor order and 6 allocated to today's pick slips. Available to transact is 84. With a 10 per cent buffer, rounded down, the store shows 75. When a web order for 2 arrives, the order layer can decrement its own copy to 73 at once, before the next full push confirms it.</p>

<h2>4. What WooCommerce and Shopify give you</h2>
<h3>WooCommerce</h3>
<p>WooCommerce exposes orders, products and stock through its <a href="https://woocommerce.github.io/woocommerce-rest-api-docs/">REST API</a> at <code>/wp-json/wc/v3/orders</code>, with pagination through the <code>per_page</code> parameter (default 10). It can push events to you with <a href="https://woocommerce.com/document/webhooks/">webhooks</a> for coupons, customers, orders and products. Each delivery carries a hash of the payload, created with your webhook's secret, in the request headers, so your receiver can check that the message really came from your store. One rule matters a great deal: WooCommerce automatically disables a webhook after more than five consecutive delivery failures, where anything other than a 2xx, 301 or 302 response counts as a failure. If your receiver is down for a maintenance window, the webhook may be off when you come back, and nothing in the store tells the operations team.</p>
<p>WooCommerce runs on your own WordPress hosting, so there is no platform rate limit as such, but every API call hits your shop's database. Pulling a full product list every five minutes during a sale slows checkout for real customers. Ask only for what changed, using a modified-after filter.</p>

<h3>Shopify</h3>
<p>Shopify's Admin API is rate limited by plan. For the GraphQL Admin API, Shopify publishes a <a href="https://shopify.dev/docs/apps/build/apis/graphql-admin/rate-limits">points-based limit</a>: 100 points a second restore rate with a 2,000 point bucket on Standard plans, 200 and 4,000 on Advanced, and 1,000 and 20,000 on Shopify Plus. A single query may not cost more than 1,000 points. Inventory updates for a catalogue of 5,000 SKUs therefore need batching and a queue, not 5,000 calls fired at once.</p>
<p><a href="https://shopify.dev/docs/apps/build/webhooks">Shopify's webhook documentation</a> says plainly that delivery is not always guaranteed and that ordering within a topic is not guaranteed either, and it recommends reconciliation jobs that fetch data periodically. Shopify also <a href="https://shopify.dev/docs/apps/build/webhooks/troubleshooting-webhooks">fails a delivery</a> if your app does not respond within five seconds, retries up to eight times over four hours, and can remove the subscription if failures continue. Deliveries are signed in the <code>X-Shopify-Hmac-Sha256</code> header.</p>
<p>What this means for you: on both platforms, the receiver must answer immediately and process later. Store the raw webhook in a queue, reply 200, then validate and send to Oracle in the background. Primmeshiper's case study describes exactly this pattern: a Redis queue that holds order webhooks during sale peaks so none are lost, with stock changes synced both ways between the ERP and Shopify Plus.</p>

<h2>5. Sync frequency, flow by flow</h2>
<p>Not everything needs to be instant, and making everything instant makes the integration fragile. This is the schedule we start from and then adjust:</p>
<ul>
<li><strong>New orders:</strong> webhook into the queue on creation, plus a pull every 10 to 15 minutes for anything created or updated since the last successful run. The pull catches the webhooks that never arrived.</li>
<li><strong>Stock:</strong> push changed items every 5 to 15 minutes; a full comparison of all items once a night.</li>
<li><strong>Prices:</strong> on change, or two to four times a day. Planned sale prices are loaded ahead with start and end dates.</li>
<li><strong>Order status and tracking back to the store:</strong> on each Oracle shipping event or courier status change.</li>
<li><strong>Payments and receipts:</strong> daily, matched to bank statements and courier remittances.</li>
</ul>

<h2>6. Customers: one per buyer or a few summary accounts</h2>
<p>This is a finance decision, not a technical one. There are two workable models.</p>
<p><strong>Every buyer becomes an Oracle customer.</strong> You get full history per customer in Oracle and can run receivables per person, which matters if you sell on credit or to businesses (B2B buyers who need their NTN on the invoice). The cost is volume: a store with 20,000 one-time buyers a year creates 20,000 customer accounts and sites in Trading Community Architecture, the shared customer model behind EBS, plus duplicates whenever someone types their phone number differently. Order Import can create customers through its customer interface table, but you need a matching rule (normalised mobile number, email) to avoid duplicates.</p>
<p><strong>Summary customers per channel or payment route.</strong> For example "Web COD customers - TCS", "Web card customers", "Daraz". The real buyer's name, phone and address travel on the order as ship-to details and in the order layer. Receivables stay manageable because the amount you are owed sits with the party that actually pays you: the courier for COD, the payment gateway for cards, the marketplace for Daraz.</p>
<p>Most retail clients choose summary customers for consumers and real accounts for business buyers. Decide before go-live; changing later means restating receivables.</p>

<h2>7. Directly, or through an order layer</h2>
<p>A single store with one courier and prepaid orders can post straight into Oracle. Once you add cash on delivery, several couriers, bank checks, a marketplace and customer messages, a separate order layer between the store and Oracle is easier to run and easier to change.</p>
<p>That is the approach taken for Treet. According to the case study, a custom order management system (OMS), hosted on a virtual private server and using the Oracle EBS database environment as its backend, sits between WooCommerce, Oracle EBS, courier APIs, bank APIs, WhatsApp and the FBR system. It creates sales orders in Oracle Order Management, books couriers, supports payment verification and the creation of Oracle Receivables receipts, and gives the operations team a dashboard with pending dispatch, FBR, bank and customer verification counts. Custom Oracle EBS forms (View E-Com Orders, Dispatch Order, Cash Receipt Entry) let staff work inside Oracle. In a <a href="/customers/case-studies/treet-daraz-integration">second phase</a> the same OMS took Daraz orders too, which shows the main benefit of a layer: a new channel joins an existing flow.</p>

<figure class="blog-flow" aria-label="Order flow from store to Oracle"><ol><li><strong>Order placed</strong><span>WooCommerce or Shopify webhook into a queue</span></li><li><strong>Order layer checks</strong><span>item codes, stock, duplicate, phone verification for COD</span></li><li><strong>Oracle EBS</strong><span>Order Import or Process Order, booked sales order</span></li><li><strong>Ship and book courier</strong><span>pick, ship confirm, airway bill, tracking back to the store</span></li><li><strong>Cash matched</strong><span>courier remittance or gateway settlement as an AR receipt</span></li></ol><figcaption>The order layer coordinates the store, Oracle, couriers and payments. Oracle stays the system of record.</figcaption></figure>

<h2>8. Error queues that people use</h2>
<p>Errors will happen: a new product listed in the store before its item exists in Oracle, a closed period, a credit hold, a courier API that is down. Design for it from day one.</p>
<ul>
<li>Each failed order sits in a queue with a plain reason and the next action, visible on a screen the operations team already uses.</li>
<li>Temporary errors (timeouts, locked records) retry automatically with a growing delay. Data errors (missing item) do not retry until someone fixes the data.</li>
<li>Duplicate protection: the store order number is checked before staging, so a re-sent webhook cannot create a second Oracle order.</li>
<li>A daily count compares orders in the store, orders in the layer and orders in Oracle, by channel. Any difference is a ticket.</li>
</ul>
<figure class="blog-code"><figcaption>A failed order as the queue should show it (illustrative)</figcaption><pre><code>{
  "sourceOrderId": "WC-104582",
  "channel": "WEBSTORE",
  "stage": "ORDER_IMPORT",
  "status": "FAILED",
  "attempts": 1,
  "oracleMessage": "Validation failed for the field - Inventory Item",
  "plainReason": "Item TR-BL-005 is in the store but not in the Oracle item master",
  "action": "Create the item in Oracle for org 204, then press Retry"
}</code></pre></figure>
<p>The Oracle message above is typical of what Order Import writes to its messages table; the plain reason is what your team needs to act on it.</p>

<h2>9. Couriers</h2>
<p>In Pakistan most web orders ship through courier companies with their own booking APIs, such as TCS, Leopards, Trax and, for international parcels, DHL. Booking at the right moment matters: book when Oracle confirms the order is picked, not when the order arrives, or you will pay for consignments that never leave the warehouse. The airway bill number should be stored against the Oracle delivery (the waybill field on ship confirm is a natural place) and sent back to the store so the customer sees it.</p>
<p>Primmeshiper's case study describes one courier API gateway for TCS, DHL, Leopards and Trax, with automatic rate comparison, automatic airway bill creation, thermal label printing at the packing station, barcode checks at packing and courier status updates by webhook. Treet's describes automated shipment booking, tracking and delivery status updates, and a dispatch note verified at the gate.</p>

<h2>10. Cash on delivery reconciliation</h2>
<p>COD is where online sales and finance most often disagree. The customer pays the rider; the courier pays you later, in one bank transfer covering hundreds of parcels, net of its delivery charges and sometimes of returned parcels.</p>
<p>Worked example (illustrative). A courier remits PKR 482,350 for a week. Its settlement file lists 412 delivered COD parcels worth PKR 515,000, less delivery charges of PKR 32,650. The reconciliation should:</p>
<ol>
<li>Match each parcel's airway bill number in the file to an Oracle order and its receivables invoice.</li>
<li>Create one receipt for PKR 482,350 in Oracle Receivables against the courier (or COD summary) customer, applied to the 412 invoices.</li>
<li>Book the PKR 32,650 as courier charges, through an adjustment or a payables invoice, depending on your accounting policy.</li>
<li>List the exceptions: parcels marked delivered by the courier but not invoiced in Oracle, invoiced orders not in any remittance after 15 days, and returns to origin that need a credit memo and a stock receipt.</li>
</ol>
<p>Treet's case study describes the OMS supporting payment verification through bank APIs and the creation of Oracle Receivables receipts for cash and bank transfer payments.</p>

<h2>11. FBR invoice numbers</h2>
<p>In Pakistan, retailers covered by the FBR's point-of-sale scheme and businesses under the digital invoicing rules must report invoices to FBR and print the FBR invoice number (and QR code) on the invoice the customer receives. Our <a href="/blog/fbr-digital-invoicing-erp">FBR digital invoicing guide</a> sets out who is covered and the deadlines. For an online store this raises one design question: at which point is the sale invoiced and reported? If the courier's printed invoice travels with the parcel, the FBR number must exist before packing, so reporting happens on ship confirm or when the Oracle invoice is created, and the number is stored on the Oracle transaction and passed to the label print. Treet's OMS integrates with the FBR system for applicable e-invoicing and reporting, and its dashboard tracks pending FBR counts.</p>

<h2>12. Who runs it after go-live</h2>
<p>Name an owner in your team who watches the failed-order queue every morning, creates new items in Oracle before marketing lists them, and checks the daily order counts. Agree with your integration partner what is monitored, who is called and how quickly. Write down the order sources, the summary customers and the reconciliation steps, because the person who set them up will not always be there.</p>

<h2>Where to start</h2>
<p>Draw your order process on one page, from the customer pressing "buy" to the cash in your bank and the FBR number on the invoice. Mark which system does each step today and where people step in by hand. Then fill in the ownership table in section 1. Those two pages are the brief for the integration, and the first thing we ask for.</p>
`,
  },
  {
    slug: "oracle-ebs-12-2-upgrade-checklist",
    title: "Oracle EBS 12.2 upgrade checklist: paths, online patching and a phased plan",
    seoTitle: "Oracle EBS 12.2 Upgrade Checklist: Paths, ADOP, Database, Plan",
    category: "Oracle ERP",
    date: "2026-12-15",
    author: "OraDigitals team",
    summary: "A practical checklist for upgrading Oracle E-Business Suite from 11i or 12.1 to 12.2: the documented upgrade paths, database requirements, online patching with adop, making customisations compliant, testing, downtime and a phased plan with real adop commands.",
    services: ["system-upgrade-migration","oracle-erp"],
    caseStudies: [],
    ctaTitle: "Planning an EBS 12.2 upgrade?",
    sources: [{"label":"Oracle E-Business Suite Upgrade Guide, Release 12.1.3 to 12.2: Overview of the upgrade (checked December 2026)","url":"https://docs.oracle.com/cd/E26401_01/doc.122/e87011/T660854T660857.htm"},{"label":"Oracle E-Business Suite Upgrade Guide, Release 11i to 12.2: Overview of the upgrade","url":"https://docs.oracle.com/cd/E26401_01/doc.122/e73540/T660854T660857.htm"},{"label":"Oracle E-Business Suite Maintenance Guide 12.2: Using the online patching utility (adop)","url":"https://docs.oracle.com/cd/E26401_01/doc.122/e22954/T202991T531065.htm"},{"label":"Oracle E-Business Suite Maintenance Guide 12.2: Patching utilities","url":"https://docs.oracle.com/cd/E26401_01/doc.122/e22954/T202991T531062.htm"},{"label":"Oracle EBS Technology blog: Oracle E-Business Suite 12.2.15 now available","url":"https://blogs.oracle.com/ebstech/oracle-e-business-suite-12-2-15-now-available"},{"label":"Oracle EBS Technology blog: AD and TXK Delta 15 updates now available for EBS 12.2","url":"https://blogs.oracle.com/ebstech/ad-and-txk-delta-15-updates-now-available-for-ebs-122"},{"label":"Oracle EBS Technology blog: EBS 12.2 certified with Database 23ai on on-premises Exadata","url":"https://blogs.oracle.com/ebstech/ebs-122-now-certified-with-database-23ai-onpremises-exadata"},{"label":"Oracle EBS Technology blog: EBS 12.1.3 moves to Sustaining Support on 1 January 2022","url":"https://blogs.oracle.com/ebstech/reminder-ebs-1213-moves-to-sustaining-support-on-jan-1-2022-updated"},{"label":"Oracle: E-Business Suite 12.2 Premier Support extended through at least 2037","url":"https://www.oracle.com/a/ocom/docs/applications/ebusiness/ebs-122-premier-support-extended-through-at-least-2037.pdf"}],
    body: `
<p>If your company still runs Oracle E-Business Suite 12.1.3 or 11i, you are on a release that no longer receives new security patches. Release 12.1.3 <a href="https://blogs.oracle.com/ebstech/reminder-ebs-1213-moves-to-sustaining-support-on-jan-1-2022-updated">moved to Sustaining Support on 1 January 2022</a>. Release 12.2, by contrast, has <a href="https://www.oracle.com/a/ocom/docs/applications/ebusiness/ebs-122-premier-support-extended-through-at-least-2037.pdf">Premier Support through at least 2037</a>. The upgrade to 12.2 is the way back onto full support without reimplementing.</p>
<p>It is also a bigger project than earlier EBS upgrades. Release 12.2 introduced online patching, which changes how the database stores your code and how the application tier is laid out on disk. Custom code that worked for years on 12.1 can break it. This checklist covers what to check, in what order, with the commands your DBA will actually run.</p>

<div class="blog-callout"><p><strong>In short:</strong> 12.1.3 and 11.5.10.2 can upgrade directly to 12.2. You upgrade to 12.2.0, enable online patching, then apply the latest release update pack (12.2.15 at the time of writing) and the latest AD/TXK patches. Your database must be on a certified version first; plan on 19c. Budget most of your effort for custom code compliance and testing, not for the upgrade scripts.</p></div>

<h2>1. Check your upgrade path</h2>
<p>Oracle's upgrade guides document two starting points.</p>
<ul>
  <li><strong>From 12.1.3:</strong> Oracle's <a href="https://docs.oracle.com/cd/E26401_01/doc.122/e87011/T660854T660857.htm">Upgrade Guide, Release 12.1.3 to 12.2</a> covers a direct upgrade. If you are on 12.1.1 or 12.1.2, get to 12.1.3 first.</li>
  <li><strong>From 11i:</strong> the <a href="https://docs.oracle.com/cd/E26401_01/doc.122/e73540/T660854T660857.htm">Upgrade Guide, Release 11i to 12.2</a> states that upgrades from 11.0 or 11i must start from 11.5.10.2 (11.5.10 CU2) with the minimum baseline patches for Sustaining Support. Earlier 11i releases must first be brought to that level.</li>
</ul>
<p>Either way the upgrade runs in stages. You lay down the 12.2 file system with Rapid Install, run the upgrade driver to reach 12.2.0, enable online patching, and then apply a release update pack (RUP). The guide is explicit that you must apply <a href="https://docs.oracle.com/cd/E26401_01/doc.122/e87011/T660854T660857.htm">12.2.3 or later for production use</a>, and recommends the latest RUP, since each is cumulative.</p>
<figure class="blog-split" aria-label="Upgrade paths to EBS 12.2">
<div class="split-from"><strong>Your current EBS release</strong></div>
<div class="split-branches">
<div><span class="split-tag">12.1.3</span><strong>Direct upgrade</strong><span>To 12.2.0, enable online patching, then latest RUP</span></div>
<div><span class="split-tag">11.5.10.2</span><strong>Direct upgrade</strong><span>With minimum Sustaining Support baseline patches applied first</span></div>
<div><span class="split-tag">12.1.1, 12.1.2 or older 11i</span><strong>Interim step</strong><span>Patch to 12.1.3 or 11.5.10.2 first, then upgrade</span></div>
</div><figcaption>Based on Oracle's 12.2 upgrade guides. Confirm your exact baseline patches on My Oracle Support.</figcaption></figure>

<h2>2. Know the current target: 12.2.15 and AD/TXK</h2>
<p>The latest release update pack at the time of writing is <a href="https://blogs.oracle.com/ebstech/oracle-e-business-suite-12-2-15-now-available">EBS 12.2.15</a>, delivered on My Oracle Support as patch 37182900. It is cumulative, so it includes fixes released as one-off patches for earlier 12.2 levels, and 12.2 systems can apply it online.</p>
<p>Alongside the RUP sit the AD and TXK patches. AD (Applications DBA) holds the patching and maintenance utilities, including adop. TXK holds the technology stack tooling such as AutoConfig and cloning. Oracle releases them as numbered "Delta" bundles; the <a href="https://blogs.oracle.com/ebstech/ad-and-txk-delta-15-updates-now-available-for-ebs-122">Delta 15 announcement</a> is an example of the format. Oracle's EBS technology blog lists Delta 17, dated October 2025, as the latest at the time of writing. The rule is simple: apply the latest AD/TXK Delta before the RUP, as the RUP readme instructs, and check the readme (My Oracle Support note 3072818.1 for 12.2.15) for the exact prerequisite level.</p>
<p>What this means for you: do not plan against a version you read about months ago. At project start, write down the current RUP, the current AD/TXK Delta and the current certified database, and freeze them for the project unless Oracle issues a critical fix.</p>

<h2>3. Get the database right first</h2>
<p>The 12.2 upgrade guide sets a minimum of <a href="https://docs.oracle.com/cd/E26401_01/doc.122/e87011/T660854T660857.htm">Oracle Database 11.2.0.4</a> to start the upgrade. That is a floor, not a target: 11.2.0.4 is long out of support. In practice the target for a new 12.2 upgrade is Oracle Database 19c, which is certified with EBS 12.2 and is the long-term support release. Oracle also states that 19c is the only release with a direct upgrade path to the newer 23ai database, which EBS 12.2 is now <a href="https://blogs.oracle.com/ebstech/ebs-122-now-certified-with-database-23ai-onpremises-exadata">certified with on Exadata</a>. Oracle has since renamed 23ai to 26ai; check the certification matrix on My Oracle Support for your platform before choosing anything newer than 19c.</p>
<p>Two ways to sequence it:</p>
<ul>
  <li><strong>Database first:</strong> upgrade 12.1.3 to 19c (certified for 12.1.3), stabilise, then upgrade the application to 12.2. Two smaller outages, two test cycles.</li>
  <li><strong>Together:</strong> upgrade the database and the application in one outage. One test cycle, but more to go wrong at once.</li>
</ul>
<p>Database first is usually the safer choice. It splits the risk, and if the database upgrade exposes a performance problem, you solve it before the application changes too.</p>

<h2>4. Understand online patching before you touch custom code</h2>
<p>Online patching is the reason 12.2 upgrades are harder than 12.1 upgrades. It lets you apply patches while users keep working, with downtime only for a short cut-over. It does this with two mechanisms.</p>
<h3>Dual file system</h3>
<p>The application tier has two copies of the code, usually named fs1 and fs2, plus a non-editioned area (fs_ne) for files such as logs and outputs. At any time <a href="https://docs.oracle.com/cd/E26401_01/doc.122/e22954/T202991T531065.htm">one is the run file system and the other the patch file system</a>. Users work on run; patches go onto patch. At cut-over the roles swap.</p>
<h3>Edition-based redefinition (EBR)</h3>
<p>The database does the same thing with code objects. EBR is an Oracle Database feature that keeps more than one version, or edition, of PL/SQL, views and synonyms at once. Patches are compiled into a patch edition while users run on the run edition. Where tables change, crossedition triggers keep data in step between the two. At cut-over the patch edition becomes the run edition.</p>
<h3>The adop cycle</h3>
<p>The tool that drives all this is adop (AD Online Patching). A patching cycle has five phases: prepare, apply, finalize, cutover and cleanup. Only cutover takes the system down.</p>
<figure class="blog-flow" aria-label="adop online patching cycle">
<ol>
<li><strong>Prepare</strong><span>Syncs the patch file system and creates a patch edition in the database</span></li>
<li><strong>Apply</strong><span>Applies patches to the patch file system and edition while users work</span></li>
<li><strong>Finalize</strong><span>Compiles invalid objects and gets ready for cut-over</span></li>
<li><strong>Cutover</strong><span>Short outage: services stop, editions and file systems swap, services restart</span></li>
<li><strong>Cleanup</strong><span>Removes obsolete objects from old editions</span></li>
</ol>
<figcaption>Only the cutover phase needs downtime. Source: Oracle EBS 12.2 Maintenance Guide.</figcaption></figure>
<p>These commands follow the syntax in Oracle's <a href="https://docs.oracle.com/cd/E26401_01/doc.122/e22954/T202991T531065.htm">Maintenance Guide</a>. Patch numbers and paths are illustrative.</p>
<figure class="blog-code"><figcaption>A typical adop patching cycle (illustrative patch numbers and paths)</figcaption><pre><code># Source the run edition environment
$ . /u01/R122_EBS/EBSapps.env run

# 1. Start a cycle
$ adop phase=prepare

# 2. Apply one or more patches to the patch edition
$ adop phase=apply patches=123456,789101 workers=8

# 3. Get ready for cutover
$ adop phase=finalize

# 4. The outage: swap editions and file systems
$ adop phase=cutover

# Re-source the environment, then test in the application
$ . /u01/R122_EBS/EBSapps.env run

# 5. Remove obsolete objects
$ adop phase=cleanup

# Abandon a cycle before cutover (not possible after it)
$ adop phase=abort,cleanup cleanup_mode=full

# Rebuild the patch file system from run if they drift apart
$ adop phase=fs_clone</code></pre></figure>
<p>During the upgrade itself, the 12.2.0 upgrade driver runs offline, as earlier upgrades did. Online patching is enabled after 12.2.0 is reached, and from then on the RUP and AD/TXK patches are applied through adop. A RUP can also be applied in downtime mode (<code>adop phase=apply apply_mode=downtime</code>) as part of the initial upgrade outage, which is faster when users are already offline. Check the RUP readme for whether downtime mode is supported for your step.</p>

<h2>5. Make your customisations compliant</h2>
<p>This is where most of the effort goes. Any custom object that is not compliant with online patching can make adop fail, or worse, behave differently in the run and patch editions. Oracle's development standards for 12.2 (My Oracle Support note 1577661.1) set the rules. The main ones:</p>
<ul>
  <li><strong>Custom schemas must be registered and editions-enabled.</strong> Custom code in its own schema has to be registered with EBS so adop treats it correctly.</li>
  <li><strong>Tables are accessed through editioning views.</strong> Each table gets an editioning view, and code refers to the view, not to the table. Custom tables need the same treatment, generated with Oracle's AD_ZD_TABLE utility.</li>
  <li><strong>No DDL in application code at runtime.</strong> Code that creates or drops objects on the fly breaks editioning.</li>
  <li><strong>No direct references to the run or patch file system paths.</strong> Use environment variables, because fs1 and fs2 swap.</li>
  <li><strong>Custom files go in the right place.</strong> Files under the editioned file system are copied between fs1 and fs2; anything written at runtime goes in the non-editioned area.</li>
  <li><strong>Database links, materialised views and triggers follow specific rules,</strong> because they behave differently with editions.</li>
</ul>
<h3>The tools</h3>
<p>Oracle provides two checks. The Online Patching Readiness reports, run on your 12.1 or 11i system before the upgrade, list objects that will violate the rules. The global standards compliance checker, gscc.pl, scans custom source files (PL/SQL, SQL, forms, Java and so on) for violations. Run both early, because their output is your work list.</p>
<figure class="blog-code"><figcaption>Running the standards checker on custom code (illustrative path)</figcaption><pre><code># Scan a directory of custom source files for online patching violations
$ perl $FND_TOP/bin/gscc.pl -f '/home/applmgr/custom_src/*'</code></pre></figure>
<p>A worked example of what the output means: suppose the readiness report lists 180 custom objects. Typically a large share are simple fixes, such as code that refers to a table instead of its editioning view. A smaller group needs redesign, for example a custom package that issues dynamic DDL to create temporary tables. Count both groups before you estimate, because one redesign can cost more than fifty simple fixes. These numbers are illustrative.</p>
<p>Third-party products that install into the EBS database (tax engines, document management, print solutions) need the same check. Ask each vendor for a statement that their version is certified with 12.2 online patching.</p>

<h2>6. Testing approach</h2>
<p>Plan at least three full upgrade iterations on a copy of production before the real one.</p>
<ol>
  <li><strong>Technical iteration:</strong> run the full upgrade on a production clone to find errors in the scripts and measure how long each step takes.</li>
  <li><strong>Functional iteration:</strong> repeat with fixes applied, then have key users run their processes: order to cash, procure to pay, month-end close, payroll if used, and tax reports.</li>
  <li><strong>Dress rehearsal:</strong> run the exact cut-over plan with the exact timings, as if it were the go-live weekend.</li>
</ol>
<p>Test every interface end to end, not only the EBS side. If your EBS sends invoices to FBR, ZATCA or a UAE provider, sends payment files to banks or receives orders from an online store, each one needs a test transaction through the upgraded system. Also test an adop patch cycle on the upgraded system before go-live. If your custom code breaks the first patch cycle, you want to find out in test, not in production a month later.</p>
<p>Performance deserves its own test. Compare run times of your heaviest concurrent programs and reports before and after, using the same data volumes.</p>

<h2>7. Downtime planning</h2>
<p>The production upgrade is an offline event. Users cannot work from the moment you start the upgrade driver until the post-upgrade checks pass. How long that takes depends on data volume, hardware and how many products are licensed, which is why you measure it in the test iterations instead of guessing.</p>
<p>Ways to shorten it:</p>
<ul>
  <li>Upgrade the database in an earlier, separate outage.</li>
  <li>Purge and archive old data before the upgrade, especially large tables such as workflow and concurrent request history.</li>
  <li>Apply pre-upgrade patches on the 12.1 system before the window.</li>
  <li>Apply the RUP in downtime mode during the same outage rather than starting a separate online cycle.</li>
  <li>Use more workers on bigger hardware for the upgrade run, then size down.</li>
</ul>
<p>Pick the window around your business calendar, not the IT calendar. Avoid month-end and year-end close, tax filing dates and peak sales periods such as Ramadan and Eid for retailers. A long weekend with a buffer day is common. Agree a go or no-go point with a written rollback plan: a full backup of the 12.1 database and application tier taken just before the window, and a tested restore.</p>

<h2>8. Common problems</h2>
<table>
  <thead><tr><th>Problem</th><th>Typical cause</th><th>What to do</th></tr></thead>
  <tbody>
    <tr><td>adop prepare fails on file sync</td><td>Custom files written directly into the run file system, or permission differences between fs1 and fs2</td><td>Move runtime files to the non-editioned area; run <code>adop phase=fs_clone</code> to resync</td></tr>
    <tr><td>Invalid objects after cutover</td><td>Custom code referencing tables instead of editioning views, or dependent objects not compiled in the new edition</td><td>Fix the references flagged by the readiness reports and gscc; recompile</td></tr>
    <tr><td>Custom report or form shows old behaviour</td><td>Custom file deployed to one file system only</td><td>Deploy custom code through adop or to both file systems as Oracle's standards describe</td></tr>
    <tr><td>Database editions pile up</td><td>Cleanup skipped after cycles</td><td>Run cleanup each cycle; Oracle documents an actualize_all procedure when old editions reach 25 or more</td></tr>
    <tr><td>Slow upgrade driver</td><td>Large unpurged tables, too few workers, stale statistics</td><td>Purge first, gather statistics, tune worker count from test timings</td></tr>
    <tr><td>Interfaces fail after go-live</td><td>Hard-coded paths, changed URLs or changed Java and SSL versions</td><td>Test every interface in the functional iteration; replace hard-coded paths with environment variables</td></tr>
  </tbody>
</table>

<h2>9. A phased plan</h2>
<p>A typical mid-sized upgrade from 12.1.3 runs in five phases. The durations below are illustrative; your inventory and test timings set the real ones.</p>
<figure class="blog-flow" aria-label="Phased EBS 12.2 upgrade timeline">
<ol>
<li><strong>Assess (weeks 1 to 4)</strong><span>Inventory customisations and interfaces, run readiness reports and gscc, fix targets: RUP, AD/TXK Delta, database version</span></li>
<li><strong>Database (weeks 5 to 10)</strong><span>Upgrade to 19c in test, then production, in a separate outage</span></li>
<li><strong>Remediate (weeks 6 to 16)</strong><span>Make custom code compliant with online patching; get vendor certifications</span></li>
<li><strong>Iterate (weeks 12 to 22)</strong><span>Technical run, functional run with key users, dress rehearsal with timings</span></li>
<li><strong>Go live (weeks 23 to 26)</strong><span>Production upgrade weekend, hypercare, first adop patch cycle in production</span></li>
</ol>
<figcaption>Phases overlap. Remediation starts as soon as the readiness reports are back.</figcaption></figure>

<h2>10. The checklist</h2>
<ol>
  <li>Confirm your current release and patch level, and that it is a supported starting point (12.1.3 or 11.5.10.2 with baseline patches).</li>
  <li>Record the target RUP, AD/TXK Delta and database version from My Oracle Support.</li>
  <li>Check the certification matrix for your operating system, database and any third-party products.</li>
  <li>Inventory customisations and interfaces, with owners and last-used dates. Retire what nobody uses.</li>
  <li>Run the Online Patching Readiness reports and gscc.pl; turn the output into a work list.</li>
  <li>Upgrade the database to 19c, ideally in a separate outage.</li>
  <li>Fix custom code and register custom schemas.</li>
  <li>Purge and archive large tables.</li>
  <li>Run three upgrade iterations, recording timings for each step.</li>
  <li>Test every interface and an adop patch cycle on the upgraded system.</li>
  <li>Agree the cut-over window, go or no-go criteria and a tested rollback plan.</li>
  <li>Go live, keep hypercare for at least the first month-end close, and run the first production patch cycle.</li>
</ol>
<p>After go-live, keep the system current. Apply Oracle's quarterly Critical Patch Updates and new RUPs through adop, which is the point of the upgrade: you stay on Premier Support, and patching no longer needs a long outage each time.</p>
`,
  },
  {
    slug: "oracle-ebs-or-fusion-cloud",
    title: "Oracle EBS or Fusion Cloud? A detailed guide to the decision",
    seoTitle: "Oracle EBS vs Fusion Cloud ERP: Support, Cost, Customisation",
    category: "Oracle ERP",
    date: "2026-12-15",
    author: "OraDigitals team",
    summary: "Support dates for EBS 12.2 and 12.1, how Fusion Cloud updates and is licensed, what happens to your customisations and interfaces, tax localisation for Pakistan, Saudi Arabia and the UAE, migration effort, the costs to count, a decision table and a hybrid path.",
    services: ["oracle-erp","system-upgrade-migration","system-integration"],
    caseStudies: ["treet-corporation"],
    ctaTitle: "Weighing EBS against Fusion Cloud?",
    sources: [{"label":"Oracle: E-Business Suite 12.2 Premier Support extended through at least 2037 (checked December 2026)","url":"https://www.oracle.com/a/ocom/docs/applications/ebusiness/ebs-122-premier-support-extended-through-at-least-2037.pdf"},{"label":"Oracle: Premier Support for E-Business Suite (checked December 2026)","url":"https://www.oracle.com/support/premier/software/ebs/"},{"label":"Oracle EBS Technology blog: EBS 12.1.3 moves to Sustaining Support on 1 January 2022","url":"https://blogs.oracle.com/ebstech/reminder-ebs-1213-moves-to-sustaining-support-on-jan-1-2022-updated"},{"label":"Oracle: Market Driven Support for E-Business Suite 12.1 (PDF)","url":"https://www.oracle.com/ae/a/ocom/docs/market-driven-support-for-e-business-suite.pdf"},{"label":"Oracle EBS blog: Market Driven Support for E-Business Suite 12.1 announcement","url":"https://blogs.oracle.com/ebs/announcement-oracle-market-driven-support-for-oracle-e-business-suite-121"},{"label":"Oracle Fusion Insider: guide to quarterly updates and feature adoption","url":"https://blogs.oracle.com/fusioninsider/your-complete-guide-to-updates-and-feature-adoption"},{"label":"Oracle EBS Technology blog: Oracle E-Business Suite 12.2.15 now available","url":"https://blogs.oracle.com/ebstech/oracle-e-business-suite-12-2-15-now-available"},{"label":"Oracle EBS Technology blog: EBS 12.2 certified with Database 23ai on on-premises Exadata","url":"https://blogs.oracle.com/ebstech/ebs-122-now-certified-with-database-23ai-onpremises-exadata"}],
    body: `
<p>If your company runs Oracle E-Business Suite (EBS), someone has probably asked whether it is time to move to Oracle Fusion Cloud ERP. A partner says EBS is old. Oracle's account team talks about the cloud. Meanwhile your finance team closes the month on EBS without much trouble, and your IT manager knows exactly how many custom reports and interfaces would have to be rebuilt.</p>
<p>This guide sets out the facts that decide the question: how long each EBS release is supported, how Fusion is updated and paid for, what happens to customisations and interfaces, how tax e-invoicing in Pakistan, Saudi Arabia and the UAE fits in, and what a migration really involves. At the end there is a decision table and a hybrid path for companies that do not want to choose all at once.</p>

<div class="blog-callout"><p><strong>In short:</strong> Oracle has committed to <strong>Premier Support for EBS 12.2 through at least 2037</strong>, so there is no support deadline forcing a move if you are on 12.2. If you are still on <strong>12.1</strong>, you are past Premier and Extended Support and should plan either a 12.2 upgrade or a Fusion move now. The choice between 12.2 and Fusion is about customisation, integration count, cost model and the team you have, not about a deadline.</p></div>

<h2>1. Where EBS support really stands</h2>
<h3>EBS 12.2: Premier Support through at least 2037</h3>
<p>Oracle publishes its EBS commitment under what it calls Applications Unlimited: it keeps developing and supporting EBS alongside Fusion rather than forcing customers off it. For release 12.2, Oracle has stated <a href="https://www.oracle.com/a/ocom/docs/applications/ebusiness/ebs-122-premier-support-extended-through-at-least-2037.pdf">Premier Support through at least 2037</a>. Oracle has moved this date out several times before, and it describes the date as a rolling minimum rather than a fixed end. Premier Support is the full level: new fixes, security patches (Critical Patch Updates each quarter), tax, legal and regulatory updates, and new certifications.</p>
<p>Oracle also continues to ship new 12.2 release update packs. The most recent at the time of writing is <a href="https://blogs.oracle.com/ebstech/oracle-e-business-suite-12-2-15-now-available">EBS 12.2.15</a>, delivered as a cumulative patch that existing 12.2 systems can apply online. EBS 12.2 is also being certified on newer databases, for example <a href="https://blogs.oracle.com/ebstech/ebs-122-now-certified-with-database-23ai-onpremises-exadata">Oracle Database 23ai on Exadata</a>. That is a product with a future, not one in wind-down.</p>

<h3>EBS 12.1: past Premier and Extended Support</h3>
<p>Release 12.1.3 <a href="https://blogs.oracle.com/ebstech/reminder-ebs-1213-moves-to-sustaining-support-on-jan-1-2022-updated">moved to Sustaining Support on 1 January 2022</a>. Sustaining Support gives you access to existing fixes and documentation, but no new fixes, no new security patches and no new certifications. Oracle offered a paid bridge called <a href="https://www.oracle.com/ae/a/ocom/docs/market-driven-support-for-e-business-suite.pdf">Market Driven Support</a> for 12.1.3, covering critical security fixes and selected legislative updates. Oracle's <a href="https://blogs.oracle.com/ebs/announcement-oracle-market-driven-support-for-oracle-e-business-suite-121">announcement</a> describes it as running to the end of 2025. Check with Oracle whether any further extension applies to your contract; you should not assume one.</p>
<p>What this means for you: if you run 12.1, every quarter you stay there adds risk. No new security patches means known vulnerabilities stay open, and no new certifications means you cannot move to a supported database or operating system. Your choice is no longer whether to move, only whether to move to 12.2 or to Fusion.</p>

<table>
  <thead><tr><th>Release</th><th>Support status (December 2026)</th><th>What you get</th><th>What to do</th></tr></thead>
  <tbody>
    <tr><td>EBS 12.2.x</td><td>Premier Support, through at least 2037</td><td>New fixes, security patches, legislative updates, new certifications</td><td>Stay current on the latest release update pack and AD/TXK patches</td></tr>
    <tr><td>EBS 12.1.3</td><td>Sustaining Support since 1 January 2022; paid Market Driven Support offered to end of 2025</td><td>Existing fixes only, unless covered by a bridge offer</td><td>Plan an upgrade to 12.2 or a move to Fusion now</td></tr>
    <tr><td>EBS 11i</td><td>Sustaining Support</td><td>Existing fixes only</td><td>Treat as urgent; 11.5.10.2 can upgrade to 12.2 directly</td></tr>
  </tbody>
</table>

<h2>2. How the two products differ day to day</h2>
<h3>Who runs it</h3>
<p>EBS runs on servers that you, your hosting partner or a cloud provider such as Oracle Cloud Infrastructure manage. Your team or partner looks after the database, application tier, backups, patching and performance. Fusion Cloud ERP is software as a service. Oracle runs the infrastructure, database and application; you configure it and use it.</p>
<h3>How it changes</h3>
<p>EBS changes when you decide. You apply patches with Oracle's online patching tool on your own schedule, test them in your own environments and promote them when ready. Fusion Cloud is updated by Oracle on a <a href="https://blogs.oracle.com/fusioninsider/your-complete-guide-to-updates-and-feature-adoption">quarterly cycle</a>: each update is applied to your test environment first and to production about two weeks later. You cannot skip an update. Many new features arrive switched off, so you choose when to adopt them, but the underlying code changes every quarter regardless.</p>
<p>What this means for you: on EBS, your risk is falling behind on patches. On Fusion, your risk is not testing in the two weeks before an update reaches production. Both need a named person who owns the job.</p>

<h3>How it is licensed and paid for</h3>
<p>EBS is normally bought with perpetual licences (a one-off purchase, priced per user or per metric) plus annual support, which Oracle prices as a percentage of the licence fee. Annual support is what gives you patches and Premier Support. On top of that you pay for hardware or cloud infrastructure, database licences where they are not included, and the people who run it all.</p>
<p>Fusion Cloud is a subscription, normally priced per user or per business metric each year, with infrastructure, database and Oracle's operations included. There is no licence to own. If you stop paying, you stop using it.</p>
<p>We will not quote prices here, because Oracle's pricing depends on modules, user counts, contract terms and discounts that vary from deal to deal. What matters is the shape of the cost. If you already own EBS licences, staying means paying support and running costs only. Moving to Fusion replaces those with a subscription, and you should ask Oracle in writing what happens to your existing support contract, and whether any credit applies.</p>

<h2>3. Customisation: the biggest single difference</h2>
<p>EBS lets you change almost anything. Over the years most EBS sites build up custom forms, reports in Oracle Reports or BI Publisher, PL/SQL packages, database triggers, workflow changes, custom concurrent programs and personalisations. The usual name for these is CEMLI: configurations, extensions, modifications, localisations and integrations.</p>
<p>Fusion does not let you change Oracle's code or its database. Instead it offers layers that sit around the standard product and survive quarterly updates:</p>
<ul>
  <li><strong>Configuration and personalisation:</strong> setting up the product, adding fields with flexfields, and changing page layouts with the built-in tools.</li>
  <li><strong>Reports:</strong> Oracle Transactional Business Intelligence (OTBI) for self-service reporting and BI Publisher for formatted documents and data extracts.</li>
  <li><strong>Oracle Integration (OIC):</strong> Oracle's cloud integration service, used to connect Fusion with banks, tax portals, couriers, stores and other systems.</li>
  <li><strong>Oracle Visual Builder (VBCS):</strong> a low-code tool for building extra screens and small apps that call Fusion's REST APIs.</li>
  <li><strong>Oracle APEX:</strong> a low-code platform on the Oracle Database, useful for custom apps, approvals and reports that read Fusion data through APIs or extracts.</li>
</ul>
<p>Every EBS customisation therefore has to be sorted into one of four outcomes when you move: standard Fusion functionality replaces it, configuration replaces it, it is rebuilt as an extension (OIC, VBCS or APEX), or it is retired because nobody uses it.</p>
<h3>A worked example</h3>
<p>Take a manufacturer in Lahore with these customisations on EBS 12.2: 40 custom reports, 12 custom forms, 15 interfaces and 6 custom workflows. Suppose the run history shows 13 of the reports have not been used for a year, so they are retired. Of the remaining 27, perhaps 15 are covered by standard Fusion reports or OTBI and 12 need BI Publisher rebuilds. The 12 forms become a mix of configuration and a few VBCS or APEX screens. All 15 interfaces need rebuilding, because Fusion's interfaces use REST and file-based loads rather than direct database access. The numbers are illustrative; the method is not. Without this inventory nobody can give you a credible estimate in either direction.</p>

<h2>4. Integrations and tax localisation</h2>
<p>Interfaces, more than core modules, often set the size of an EBS-to-Fusion project. Typical EBS sites in our markets connect to bank payment and statement files, tax authority systems, courier booking and tracking, online stores, POS and HR or payroll systems.</p>
<p>Many of those EBS interfaces read and write the EBS database directly. Our <a href="/customers/case-studies/treet-corporation">Treet Corporation</a> work is an example: a custom order management system sits between a WooCommerce store, Oracle EBS, couriers, banks and FBR, using the EBS database environment as its backend. In Fusion, direct database access is not available. The same flows have to be rebuilt on Fusion's REST APIs, file-based data import and OIC.</p>
<h3>Pakistan</h3>
<p>Neither EBS nor Fusion ships a standard connection to the FBR digital invoicing system. Pakistani sites connect through a custom interface or a licensed integrator, on either product. The integration has to be rebuilt if you move, but the effort is similar on both sides.</p>
<h3>Saudi Arabia</h3>
<p>ZATCA Phase 2 requires invoices to be produced as signed XML and cleared or reported through ZATCA's API. We could not find Oracle documentation describing a native, out-of-the-box ZATCA Phase 2 connection in Fusion Cloud ERP. Public Oracle community threads show Fusion customers building the link through OIC or third-party providers. Ask Oracle directly what is included for your release, and get it in writing, before assuming it is covered. On EBS the position is the same: a custom integration or a provider.</p>
<h3>UAE</h3>
<p>The UAE's e-invoicing model routes invoices through accredited service providers. Again, plan for an integration with a provider on either platform, and confirm with Oracle what Fusion supports natively at the time you sign.</p>
<p>What this means for you: e-invoicing is rarely a reason to choose one product over the other in our region. It is a reason to count interfaces carefully.</p>

<h2>5. Data migration effort</h2>
<p>Moving from EBS to Fusion is a reimplementation, not an upgrade. There is no tool that converts an EBS database into Fusion. Data is extracted from EBS, cleaned, mapped to Fusion's structures and loaded through Fusion's file-based data import templates and APIs.</p>
<p>Most projects move master data in full (customers, suppliers, items, employees, chart of accounts mapping) and open transactions (open invoices, open purchase orders, open sales orders, fixed asset balances). History is usually brought over as balances, for example monthly general ledger balances for two or three years, while detailed history stays in a read-only EBS instance or an archive. Each extra year of detail you insist on moving adds mapping, testing and reconciliation work.</p>
<p>Plan at least three trial conversions, each reconciled by finance, before the cut-over load. The chart of accounts redesign deserves its own workstream: Fusion's accounting structures differ from EBS, and moving is a chance to simplify a chart that has grown over years.</p>
<p>By contrast, an upgrade from 12.1 to 12.2 keeps your data in place. The database is upgraded and the application code replaced, but your transactions and history stay where they are.</p>

<h2>6. Costs to count</h2>
<p>We will not give figures, because any number without your inventory would be invented. These are the lines to put in your comparison, over the same period (five years is a common horizon):</p>
<table>
  <thead><tr><th>Cost line</th><th>Stay on EBS 12.2</th><th>Move to Fusion Cloud</th></tr></thead>
  <tbody>
    <tr><td>Software</td><td>Annual support on licences you own; new licences only for new modules or users</td><td>Annual subscription per user or metric</td></tr>
    <tr><td>Infrastructure</td><td>Servers or cloud hosting, storage, backup, disaster recovery, database licences if separate</td><td>Included in subscription; OIC and other PaaS services billed separately</td></tr>
    <tr><td>Project</td><td>Upgrade to 12.2 if on 12.1, or ongoing release update work</td><td>Implementation, data migration, extension and integration rebuild, training</td></tr>
    <tr><td>People</td><td>DBA and application administration, in-house or outsourced</td><td>Quarterly update testing, configuration and extension support</td></tr>
    <tr><td>Customisations</td><td>Keep, and make 12.2 compliant if upgrading</td><td>Rebuild or retire</td></tr>
    <tr><td>Running both</td><td>None</td><td>Overlap period with EBS still licensed and hosted, plus any archive</td></tr>
  </tbody>
</table>
<p>Two lines are often missed. The first is the overlap: most Fusion projects keep EBS running for several months after go-live for reference and audit, and some keep a read-only instance for years. The second is the extension platform: OIC and Visual Builder are separate Oracle Cloud services with their own charges.</p>

<h2>7. A decision table</h2>
<table>
  <thead><tr><th>Your situation</th><th>Leans towards</th><th>Why</th></tr></thead>
  <tbody>
    <tr><td>On 12.2, heavily customised, stable, licences paid for</td><td>Stay on EBS 12.2</td><td>Supported to at least 2037; rebuilding customisations is the biggest Fusion cost</td></tr>
    <tr><td>On 12.1 or 11i, light customisation</td><td>Move to Fusion</td><td>You must do a large project anyway; little to rebuild</td></tr>
    <tr><td>On 12.1, heavy customisation, tight budget</td><td>Upgrade to 12.2 first</td><td>Restores Premier Support while keeping your customisations; Fusion can follow later</td></tr>
    <tr><td>Hardware due for replacement, small IT team</td><td>Fusion, or EBS on a managed cloud</td><td>Both remove hardware; Fusion also removes database and application administration</td></tr>
    <tr><td>Many interfaces with direct database access</td><td>EBS for now</td><td>Each interface must be redesigned for Fusion APIs; budget it before deciding</td></tr>
    <tr><td>Want new features every quarter and standard processes</td><td>Fusion</td><td>That is how Fusion is designed to work</td></tr>
    <tr><td>Cannot spare people to test each quarter</td><td>EBS, or Fusion with a support partner</td><td>Fusion updates arrive whether you are ready or not</td></tr>
  </tbody>
</table>

<h2>8. A hybrid path</h2>
<p>You do not have to move everything at once. A hybrid path keeps EBS for what it does well and adds cloud where it helps.</p>
<figure class="blog-flow" aria-label="Hybrid path from EBS to Fusion">
<ol>
<li><strong>Stabilise</strong><span>Get to EBS 12.2 on the latest release update pack and a supported database</span></li>
<li><strong>Inventory</strong><span>List modules, customisations, interfaces and who depends on each</span></li>
<li><strong>Decouple</strong><span>Move interfaces off direct database access onto APIs or middleware</span></li>
<li><strong>Add cloud pillars</strong><span>Adopt a Fusion pillar such as HCM or EPM alongside EBS</span></li>
<li><strong>Move core</strong><span>Migrate financials and supply chain when customisations are retired or rebuilt</span></li>
</ol>
<figcaption>Each step pays off on its own, even if you stop before the last one.</figcaption></figure>
<p>Step three is the one most worth doing early. If your store, courier and bank interfaces talk to a middleware layer instead of to EBS tables, swapping EBS for Fusion later means changing one side of each interface instead of rebuilding it. That work is useful even if you never move.</p>
<p>Common first cloud pillars are HCM (HR and payroll), EPM (planning and consolidation) and procurement, because they connect to EBS financials through well-understood interfaces. Oracle offers integration content for these combinations, but check what applies to your versions.</p>

<h2>9. Where to start</h2>
<p>Build the inventory in section 3 first. List every module in use, every customisation with its last run date, every interface with its direction, frequency and method, and the business owner of each. With that list, a partner can estimate both options against the same scope, and you can compare like with like. Without it, any recommendation, including ours, is a guess.</p>
`,
  },
]
module.exports = { posts }
