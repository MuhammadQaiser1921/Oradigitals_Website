// Blog posts (/blog and /blog/<slug>). Each post is one entry: the listing card, the article page, the HTML sitemap
// and sitemap.xml entries and its structured data all come from it. `body` is HTML written by us (never visitor
// input). `sources` lists where facts come from; every regulatory fact needs one, and the post says when it was
// last checked. Newest first.
const posts = [
  {
    slug: 'fbr-digital-invoicing-erp',
    title: 'FBR digital invoicing: a complete guide for your ERP',
    seoTitle: 'FBR Digital Invoicing Guide: Integrators, Deadlines, ERP',
    category: 'Tax & e-invoicing',
    date: '2026-12-15',
    author: 'OraDigitals team',
    summary: 'Goods go to FBR, services to your province. Which system applies to your business, the licensed integrators you can use, the deadlines, and what changes inside your ERP.',
    services: ['tax-e-invoicing/fbr-integration', 'tax-e-invoicing', 'oracle-erp'],
    caseStudies: ['treet-corporation'],
    ctaTitle: 'Need your ERP connected to FBR?',
    sources: [
      { label: 'EY Tax News: Pakistan mandates digital invoicing for all sales tax registered persons (SRO 709(I)/2025), 30 April 2025', url: 'https://globaltaxnews.ey.com/news/2025-0968' },
      { label: 'KPMG Pakistan: brief on the integration rules for licensed integrators, February 2025', url: 'https://assets.kpmg.com/content/dam/kpmg/pk/pdf/2025/02/A-Brief-on-Integration-Rules.pdf' },
      { label: 'KPMG Pakistan: brief on integration deadlines, April 2025', url: 'https://assets.kpmg.com/content/dam/kpmg/pk/pdf/2025/04/A-Brief-on-Integration-Deadlines.pdf' },
      { label: 'Express Tribune: e-invoice deadlines phased by turnover, 2 August 2025', url: 'https://tribune.com.pk/story/2559223/trader-e-invoice-deadline-extended' },
      { label: 'Dawn: FBR extends e-invoicing deadlines (SRO 1852(I)/2025), September 2025', url: 'https://www.dawn.com/news/1944640' },
      { label: 'Pakera: FBR digital invoicing, licensed integrators, PRAL and IRIS steps, checked November 2026', url: 'https://pakera.pk/fbr-digital-invoicing-licensed-integrators-pral-iris-steps/' },
      { label: 'FBR: Digital Invoicing legal provisions', url: 'https://urdu.fbr.gov.pk/di-legal-provisions/173967/173968' },
      { label: 'FBR: Technical documentation for the Digital Invoicing API, v1.12, July 2025', url: 'https://download1.fbr.gov.pk/Docs/20257301172130815TechnicalDocumentationforDIAPIV1.12.pdf' },
      { label: 'FBR: Sales Tax General Order 01 of 2026', url: 'https://download1.fbr.gov.pk/Docs/2026331133557466STGO01of2026.pdf' },
      { label: 'KPMG Pakistan: tax alert on STGO 01 of 2026, March 2026', url: 'https://assets.kpmg.com/content/dam/kpmg/pk/pdf/2026/03/Tax-Alert.pdf' },
      { label: 'FBR: Point of Sale integration booklet for Tier-1 retailers, May 2025', url: 'https://download1.fbr.gov.pk/Docs/202551615541769POSBooklet.pdf' },
      { label: 'KPRA: Restaurant Invoice Monitoring System (RIMS) integration', url: 'https://kpra.gov.pk/docs/rims.html' },
    ],
    body: `
<p>For years, only large retailers had to connect their tills to the Federal Board of Revenue. That has changed. Since 2025, FBR has required <strong>every sales tax registered business</strong> to issue its invoices through FBR's Digital Invoicing system, phased in by legal form, turnover and whether you import. At the same time, the provinces run their own systems for sales tax on <strong>services</strong>.</p>
<p>This guide explains which system applies to your business, which integration routes and licensed integrators are available, what changes inside your ERP, and how to plan the work.</p>

<div class="blog-callout"><p><strong>In short:</strong> goods are taxed federally, so goods invoices go to <strong>FBR Digital Invoicing</strong>. Services are taxed by the provinces, so services invoices go to the <strong>provincial authority</strong> (PRA, SRB, KPRA or BRA). Large retailers also have <strong>Tier-1 POS integration</strong>. Many businesses need more than one.</p></div>

<h2>1. Goods or services: which authority you deal with</h2>
<p>Pakistan splits sales tax by what you sell:</p>
<ul>
  <li><strong>Sales tax on goods</strong> is collected by FBR under the Sales Tax Act 1990. Invoices for goods go through <strong>FBR Digital Invoicing</strong>.</li>
  <li><strong>Sales tax on services</strong> is collected by the province where the service is provided: the Punjab Revenue Authority (PRA), the Sindh Revenue Board (SRB), the Khyber Pakhtunkhwa Revenue Authority (KPRA) and the Balochistan Revenue Authority (BRA). Each runs its own invoice reporting system for the service sectors it has notified.</li>
</ul>
<p>A business that sells both, such as a manufacturer that also charges for installation, or a retailer with a restaurant, will usually report goods invoices to FBR and taxable services invoices to the province.</p>
<figure class="blog-split" aria-label="Where each invoice goes">
<div class="split-from"><strong>Your ERP issues an invoice</strong></div>
<div class="split-branches">
<div><span class="split-tag">Goods</span><strong>FBR Digital Invoicing</strong><span>Federal sales tax, via PRAL or a licensed integrator</span></div>
<div><span class="split-tag">Services</span><strong>Provincial authority</strong><span>PRA, SRB, KPRA or BRA, depending on where the service is provided</span></div>
<div><span class="split-tag">Tier-1 retail</span><strong>FBR POS integration</strong><span>Each till sale reported as it happens</span></div>
</div><figcaption>One ERP, up to three destinations, depending on what you sell.</figcaption></figure>

<h2>2. Which category needs what</h2>
<table>
  <thead><tr><th>Your business</th><th>What applies</th><th>System</th></tr></thead>
  <tbody>
    <tr><td>Company registered for sales tax (manufacturer, distributor, importer, wholesaler)</td><td>Every sales tax invoice for goods issued digitally</td><td>FBR Digital Invoicing</td></tr>
    <tr><td>Individual or AOP registered for sales tax</td><td>The same, on the later phased deadlines</td><td>FBR Digital Invoicing</td></tr>
    <tr><td>Tier-1 retailer (for example, a unit of a national or international chain)</td><td>Every point-of-sale receipt reported in real time</td><td>FBR POS integration (and Digital Invoicing for any business-to-business sales)</td></tr>
    <tr><td>Restaurants, hotels, caterers and other notified services in Punjab</td><td>Service invoices reported to PRA</td><td>PRA Electronic Invoice Monitoring System (eIMS)</td></tr>
    <tr><td>Notified services in Sindh (for example restaurants, hotels, salons)</td><td>Service invoices reported to SRB, with SRB invoice ID and QR code</td><td>SRB POS / e-invoicing integration</td></tr>
    <tr><td>Restaurants in Khyber Pakhtunkhwa</td><td>Service invoices reported to KPRA</td><td>KPRA Restaurant Invoice Monitoring System (RIMS)</td></tr>
    <tr><td>Notified services in Balochistan</td><td>Service invoices reported to BRA</td><td>BRA POS integration</td></tr>
  </tbody>
</table>
<p>Which service sectors each province has notified changes over time, so check the current list with the authority in your province.</p>

<h2>3. FBR Digital Invoicing deadlines</h2>
<p>SRO 709(I)/2025 (April 2025) first made digital invoicing compulsory for all sales tax registered persons. FBR then replaced and extended the dates. The phased timetable reported for SRO 1852(I)/2025 (September 2025) was:</p>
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
<p>All of these dates have now passed. FBR has announced further relief for some groups since, so if you are not yet integrated, check the latest notification and speak to your tax advisor about your position. Missing the deadlines can lead to penalties under section 33 of the Sales Tax Act.</p>

<h2>4. Your integration options</h2>
<p>FBR does not supply invoicing software. It publishes the API documentation and lets you connect in one of two ways, chosen in IRIS under Digital Invoicing:</p>
<h3>Manual invoice generation</h3>
<p>Invoices are typed into FBR's portal one by one. This can work for a business with a handful of invoices a month, but it means entering every invoice twice: once in your own system and once in FBR's.</p>
<h3>API integration through a licensed integrator</h3>
<p>Your billing system sends each invoice to FBR automatically. FBR's rules (rule 150XF of the Sales Tax Rules) require API integration to go through a <strong>licensed integrator</strong>, and FBR publishes a list of licensed integrators with their licence numbers. Reports in late 2026 named eight, including:</p>
<ul>
  <li><strong>PRAL</strong>, FBR's own technology company, which integrates on request without charge</li>
  <li><strong>Haball</strong></li>
  <li><strong>EY Ford Rhodes</strong></li>
  <li>WebDNAWorks, OpenPort Pakistan, TMR Consulting, NatureTech and Dynamic Resources</li>
</ul>
<p>Check FBR's current list before choosing; integrators are added and the list changes. Sales Tax General Order 01 of 2026 is reported to allow a business to use more than one licensed integrator, which helps when different systems (for example an ERP and a POS) issue invoices. Private integrators may charge for their service within limits FBR sets.</p>

<h3>Where your ERP fits in</h3>
<p>The licensed integrator connects to FBR. Your ERP still has to send the integrator complete, correct invoices and store what comes back. That part is the bulk of the work, and it is where most problems appear. There are two common designs:</p>
<ol>
  <li><strong>Direct from the ERP.</strong> A program inside Oracle EBS, Fusion or your ERP calls the integrator's API when an invoice is completed, then writes the FBR invoice number and QR data back onto the invoice. Simple when one system issues all invoices.</li>
  <li><strong>Through middleware.</strong> A small service collects invoices from the ERP, POS and online store, sends them through the integrator, handles retries, and writes results back to each system. Better when several systems issue invoices.</li>
</ol>
<p>We have connected Oracle ERP to FBR through Haball. The same approach works with other licensed integrators.</p>

<h2>5. The step-by-step process</h2>
<ol>
  <li><strong>Choose the route in IRIS.</strong> Under Digital Invoicing, choose API integration and select PRAL or another licensed integrator. A private integrator must accept your request in IRIS.</li>
  <li><strong>Give the technical details.</strong> Contact person, software and version, whether it runs on-premise or in the cloud, and the IP address your system calls from, which is whitelisted.</li>
  <li><strong>Test in the sandbox.</strong> Send test invoices covering each kind of sale you make (standard rate, reduced rate, exempt, exports, credit and debit notes) until each one succeeds.</li>
  <li><strong>Get the production token.</strong> Once testing is complete, a production security token is issued and your system switches to live invoicing.</li>
  <li><strong>Go live and monitor.</strong> Watch for rejected invoices daily in the first weeks.</li>
</ol>

<h2>6. What changes inside your ERP</h2>
<figure class="blog-flow" aria-label="How one invoice reaches FBR"><ol><li><strong>Invoice completed</strong><span>in your ERP</span></li><li><strong>Sent as JSON</strong><span>to PRAL or your licensed integrator</span></li><li><strong>Validated by FBR</strong><span>buyer, HS code, rates, totals</span></li><li><strong>Number returned</strong><span>FBR invoice number, or an error</span></li><li><strong>Stored and printed</strong><span>number and QR code on the invoice</span></li></ol><figcaption>Each invoice makes this round trip before it is printed or sent to the customer.</figcaption></figure>
<ul>
  <li><strong>Every invoice makes a call.</strong> The invoice is completed, sent, and the FBR invoice number and QR code come back and are stored against it.</li>
  <li><strong>Master data has to be complete.</strong> Expect checks on the buyer's NTN or CNIC and registration status, item descriptions and HS codes, units, rates, sale type and tax amounts. Gaps that never mattered on paper now stop an invoice. Confirm the exact fields against FBR's current API documentation.</li>
  <li><strong>The printed invoice changes.</strong> Your layout needs space for the FBR invoice number and QR code.</li>
  <li><strong>Every sale is covered.</strong> Digital invoicing covers the sales you report in your return, so check exports and zero-rated sales are included too.</li>
  <li><strong>Corrections follow FBR's rules.</strong> Mistakes are corrected with credit and debit notes, which also go through the system. STGO 01 of 2026 is reported to allow a short window, 72 hours, to correct genuine errors.</li>
</ul>
<h3>What an invoice looks like when it is sent</h3>
<p>Below is a shortened example of the JSON an ERP sends for one invoice with one line, and the reply that comes back. Field names follow FBR's Digital Invoicing API documentation (v1.12). The values are made up, and the exact required fields depend on your sale type and the current version of the documentation, so treat this as an illustration rather than a specification.</p>
<figure class="blog-code"><figcaption>Request: one sale invoice (illustrative)</figcaption><pre><code>{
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
      "valueSalesExcludingST": 50000.00,
      "salesTaxApplicable": 9000.00,
      "totalValues": 59000.00,
      "saleType": "Goods at standard rate (default)"
    }
  ]
}</code></pre></figure>
<figure class="blog-code"><figcaption>Response: invoice accepted (illustrative)</figcaption><pre><code>{
  "invoiceNumber": "1234567DI1765790000001",
  "dated": "2026-12-15 10:42:07",
  "validationResponse": {
    "statusCode": "00",
    "status": "Valid",
    "error": ""
  }
}</code></pre></figure>
<p>When an invoice is rejected, the reply carries an error code and message instead of an invoice number. Your ERP should keep the invoice open, show the error to the person who raised it, and let them fix the data and resend.</p>

<h2>7. Questions to answer before you start</h2>
<ul>
  <li>Do you sell goods, services, or both, and in which provinces?</li>
  <li>Which systems issue invoices today: the ERP only, or also a POS, an online store or spreadsheets?</li>
  <li>Which licensed integrator will you use, and what does it cost per invoice or per year?</li>
  <li>Is your customer and item data (NTN, CNIC, HS codes) complete?</li>
  <li>What happens if the connection drops when an invoice is posted? Queuing and resending is common; agree the approach with your advisor.</li>
  <li>Who in finance watches for rejected invoices, and who supports the integration after go-live?</li>
</ul>

<h2>Where to start</h2>
<p>List every place an invoice is created, split by goods and services, and note which authority each one reports to. Then clean the master data. The connection itself is usually the smaller part of the work; making sure every invoice, from every system, carries what FBR and your province need is the bigger part.</p>
<p><em>Last checked 15 December 2026. FBR and the provincial authorities change these rules often, and some details above come from reports by tax firms and newspapers rather than the notifications themselves. This post is a practical guide, not tax advice: confirm the current rules for your business with FBR, your provincial authority or your tax advisor.</em></p>
`,
  },
  {
    slug: 'connect-online-store-to-oracle-ebs',
    title: 'Connecting your online store to Oracle EBS: what to plan first',
    seoTitle: 'Connecting an Online Store to Oracle EBS: What to Plan',
    category: 'Integration',
    date: '2026-12-15',
    author: 'OraDigitals team',
    summary: 'Linking WooCommerce or Shopify to Oracle E-Business Suite is less about the connector and more about the decisions around it. These are the ones we work through with every client.',
    services: ['ecommerce-solutions/ecommerce-integration', 'system-integration', 'oracle-erp'],
    caseStudies: ['treet-corporation', 'treet-daraz-integration', 'primmeshiper'],
    ctaTitle: 'Planning a store and ERP integration?',
    sources: [],
    body: `
<p>When an online store and Oracle E-Business Suite run separately, someone ends up typing orders from one into the other, checking stock by hand, and chasing couriers for tracking numbers. Connecting the two fixes that. But the connector itself is rarely the hard part. The decisions around it are.</p>
<p>These are the questions we work through with every client before writing any code, drawn from projects like Treet's order management system and Primmeshiper's Shopify Plus integration.</p>

<h2>1. Which system owns what?</h2>
<p>Every piece of data needs one home. Decide it up front:</p>
<ul>
  <li><strong>Products and prices:</strong> usually Oracle owns the item master and the store gets a copy. Marketing text and images often live only in the store.</li>
  <li><strong>Stock:</strong> Oracle holds the real figure; the store shows what is available to sell.</li>
  <li><strong>Orders:</strong> created in the store, then passed to Oracle for fulfilment and accounting.</li>
  <li><strong>Customers:</strong> decide whether every online buyer becomes an Oracle customer, or whether online sales post to one or a few summary customers.</li>
</ul>
<p>Most integration problems we are asked to fix come from two systems both believing they own the same thing.</p>

<h2>2. How fast does each flow need to be?</h2>
<p>Not everything needs to be instant. New orders should reach Oracle within minutes. Stock levels need updating often enough that you do not oversell during a sale. Price changes can often run a few times a day. Matching each flow to the speed it really needs keeps the integration simpler and more reliable.</p>

<h2>3. Directly, or through an order management layer?</h2>
<p>A small store can post orders straight into Oracle. Once you add couriers, payment confirmations, a marketplace like Daraz, and customer messages, a dedicated order layer between the store and Oracle is usually easier to run. That is the approach we took for Treet: a custom order management system receives orders from the store and Daraz, books couriers, tracks payments, and keeps Oracle EBS up to date.</p>
<figure class="blog-flow" aria-label="Order journey from store to Oracle"><ol><li><strong>Customer orders</strong><span>WooCommerce, Shopify or Daraz</span></li><li><strong>Order layer</strong><span>checks stock, customer and payment</span></li><li><strong>Oracle EBS</strong><span>sales order, shipping, receivables</span></li><li><strong>Courier booked</strong><span>tracking number back to the store</span></li><li><strong>Payment matched</strong><span>cash or card settled in Oracle</span></li></ol><figcaption>The order layer sits between the store and Oracle and coordinates everything else.</figcaption></figure>

<h2>4. What happens when something fails?</h2>
<p>Connections drop, an item code is missing in Oracle, a courier's API is down. Plan for it:</p>
<ul>
  <li>Failed orders go to a queue someone can see, not a log file nobody reads.</li>
  <li>Retries happen automatically for temporary errors.</li>
  <li>Each order can be traced from the store to Oracle and back.</li>
</ul>
<p>A clear, agreed message format makes all of this easier. This is a simplified example of an order as the order layer might pass it to Oracle, with the store's reference kept so it can be traced end to end:</p>
<figure class="blog-code"><figcaption>Order message to Oracle (simplified example)</figcaption><pre><code>{
  "source": "woocommerce",
  "sourceOrderId": "WC-104582",
  "orderDate": "2026-12-15T09:15:00+05:00",
  "customer": {
    "name": "Ayesha Khan",
    "phone": "+92 300 0000000",
    "city": "Lahore"
  },
  "lines": [
    { "itemCode": "TR-RZ-010", "quantity": 2, "unitPrice": 450.00 },
    { "itemCode": "TR-BL-005", "quantity": 1, "unitPrice": 300.00 }
  ],
  "payment": { "method": "COD", "amount": 1200.00 },
  "shipping": { "courier": "pending", "tracking": null }
}</code></pre></figure>
<p>And when Oracle rejects it, the failed-order queue should show something a person can act on, not just a stack trace:</p>
<figure class="blog-code"><figcaption>Failed order in the queue (simplified example)</figcaption><pre><code>{
  "sourceOrderId": "WC-104582",
  "status": "FAILED",
  "attempts": 3,
  "error": "Item TR-BL-005 not found in Oracle item master",
  "action": "Create the item in Oracle, then retry"
}</code></pre></figure>

<h2>5. Couriers, payments and tax</h2>
<p>An online order is not finished when it reaches Oracle. Decide which courier each order goes to and how tracking numbers flow back to the customer, how cash-on-delivery and card payments are matched in Oracle, and, in Pakistan, how each sale gets its FBR invoice number.</p>

<h2>6. Who runs it after go-live?</h2>
<p>Someone in your team should own the integration day to day: watching the failed-order queue, adding new products correctly, and knowing who to call. Agree the support arrangement before launch, not after the first problem.</p>

<h2>Where to start</h2>
<p>Draw your order journey on one page: from the customer clicking "buy" to the cash in your bank and the invoice in Oracle. Mark which system does each step today, and where people step in by hand. That page is the brief for the integration.</p>
`,
  },
  {
    slug: 'oracle-ebs-or-fusion-cloud',
    title: 'Oracle EBS or Fusion Cloud? Questions to answer before you decide',
    seoTitle: 'Oracle EBS or Fusion Cloud: Questions to Answer First',
    category: 'Oracle ERP',
    date: '2026-12-15',
    author: 'OraDigitals team',
    summary: 'Oracle supports E-Business Suite for years to come, and Fusion Cloud keeps adding features every quarter. The right choice depends on your business, not on a deadline.',
    services: ['oracle-erp', 'system-upgrade-migration'],
    caseStudies: [],
    ctaTitle: 'Weighing EBS against Fusion Cloud?',
    sources: [
      { label: 'Oracle: E-Business Suite 12.2 Premier Support extended through at least 2037', url: 'https://www.oracle.com/a/ocom/docs/applications/ebusiness/ebs-122-premier-support-extended-through-at-least-2037.pdf' },
      { label: 'Oracle: Premier Support for E-Business Suite', url: 'https://www.oracle.com/support/premier/software/ebs/' },
      { label: 'Oracle Fusion Insider: guide to quarterly updates and feature adoption', url: 'https://blogs.oracle.com/fusioninsider/your-complete-guide-to-updates-and-feature-adoption' },
    ],
    body: `
<p>Many companies running Oracle E-Business Suite are asking the same question: stay on EBS, or move to Oracle Fusion Cloud ERP? There is no deadline forcing the answer. Oracle has committed to Premier Support for EBS 12.2 through at least 2037, and has extended that date before. So the decision can be made on business grounds.</p>

<h2>How the two differ</h2>
<ul>
  <li><strong>Where it runs.</strong> EBS runs on servers you or your host manage. Fusion Cloud is software as a service: Oracle runs it.</li>
  <li><strong>How it changes.</strong> EBS changes when you choose to patch or upgrade. Fusion Cloud receives updates every quarter, tested first in your test environment and then applied to production.</li>
  <li><strong>How it is customised.</strong> EBS allows deep changes to forms, reports and database code. Fusion Cloud is extended around the edges, through configuration, reports, integrations and separate apps, so your customisations survive each update.</li>
  <li><strong>How it is paid for.</strong> EBS is typically licences plus annual support, plus the cost of running it. Fusion Cloud is a subscription.</li>
</ul>

<h2>Questions to answer first</h2>
<h3>How much of your EBS is customised?</h3>
<p>List your custom forms, reports, interfaces and workflows. Each one either becomes standard Fusion configuration, becomes an extension or integration, or is retired. A heavily customised EBS is a bigger move.</p>
<h3>What connects to it?</h3>
<p>Banks, tax authorities (FBR, ZATCA, the UAE FTA), couriers, online stores, HR and POS systems. Every interface has to be rebuilt for Fusion, usually through Oracle Integration Cloud or middleware. Count them early.</p>
<h3>Can your team keep up with quarterly updates?</h3>
<p>Fusion's updates bring new features, but someone has to review what is changing and test your key processes each quarter. Plan for that time.</p>
<h3>What problem are you trying to solve?</h3>
<p>If the goal is lower infrastructure effort, newer features and a modern user experience, Fusion is a strong fit. If EBS works well and the pain is elsewhere (slow reports, missing integrations, manual tax filing), fixing those on EBS may deliver more, sooner.</p>

<h2>A middle path</h2>
<p>Moving does not have to be all at once. Some companies keep EBS for core finance and supply chain while adding Fusion modules or cloud apps around it, then move the rest later. Others upgrade EBS to 12.2 now to stay on Premier Support, and plan the move to Fusion for when their customisations and integrations are ready.</p>

<h2>Where to start</h2>
<p>Make an inventory: modules in use, customisations, interfaces and the people who depend on each. With that list, the cost and effort of each option becomes much clearer, and the decision becomes a business one.</p>
<p><em>Last checked 15 December 2026. Oracle's support dates and update schedules can change; confirm the current position on Oracle's site.</em></p>
`,
  },
]

module.exports = { posts }
