// Blog posts (/blog and /blog/<slug>). Each post is one entry: the listing card, the article page, the HTML sitemap
// and sitemap.xml entries and its structured data all come from it. `body` is HTML written by us (never visitor
// input). `sources` lists where facts come from; every regulatory fact needs one, and the post says when it was
// last checked. Newest first.
const posts = [
  {
    slug: 'fbr-digital-invoicing-erp',
    title: 'FBR digital invoicing: what changes for your ERP',
    seoTitle: 'FBR Digital Invoicing: What Changes for Your ERP',
    category: 'Tax & e-invoicing',
    date: '2026-12-15',
    author: 'OraDigitals team',
    summary: 'Every sales tax registered business in Pakistan now has to issue invoices through FBR. Here is what that means for the system you invoice from, and what to check before you connect it.',
    services: ['tax-e-invoicing/fbr-integration', 'tax-e-invoicing', 'oracle-erp'],
    caseStudies: ['treet-corporation'],
    ctaTitle: 'Need your ERP connected to FBR?',
    sources: [
      { label: 'KPMG Pakistan: brief on FBR integration deadlines (SRO 709(I)/2025), April 2025', url: 'https://assets.kpmg.com/content/dam/kpmg/pk/pdf/2025/04/A-Brief-on-Integration-Deadlines.pdf' },
      { label: 'EY Tax News: Pakistan mandates e-invoicing for all sales tax registered persons, 30 April 2025', url: 'https://taxnews.ey.com/news/2025-0968' },
      { label: 'KPMG: Pakistan compliance deadlines for e-invoicing (SRO 1413(I)/2025), August 2025', url: 'https://kpmg.com/us/en/taxnewsflash/news/2025/08/pakistan-compliance-deadlines-e-invoicing.html' },
      { label: 'Dawn: FBR extends e-invoicing deadlines, September 2025', url: 'https://www.dawn.com/news/1944640' },
      { label: 'FBR: Technical documentation for the Digital Invoicing API, v1.12, July 2025', url: 'https://download1.fbr.gov.pk/Docs/20257301172130815TechnicalDocumentationforDIAPIV1.12.pdf' },
      { label: 'FBR: Sales Tax General Order 01 of 2026', url: 'https://download1.fbr.gov.pk/Docs/2026331133557466STGO01of2026.pdf' },
      { label: 'KPMG Pakistan: tax alert on STGO 01 of 2026, March 2026', url: 'https://assets.kpmg.com/content/dam/kpmg/pk/pdf/2026/03/Tax-Alert.pdf' },
      { label: 'FBR: Point of Sale integration booklet, May 2025', url: 'https://download1.fbr.gov.pk/Docs/202551615541769POSBooklet.pdf' },
    ],
    body: `
<p>For years, only large retailers had to connect their tills to the Federal Board of Revenue. That has changed. Since 2025, FBR has required <strong>every sales tax registered business</strong> to issue its invoices through FBR's Digital Invoicing system, with deadlines phased in by type and size of business.</p>
<p>If you invoice from Oracle EBS, Fusion Cloud, another ERP or your own software, this is what it means in practice.</p>

<h2>What the rules ask for</h2>
<p>SRO 709(I)/2025, issued in April 2025, extended digital invoicing to all sales tax registered persons. Later notifications (SRO 1413(I)/2025 and SRO 1852(I)/2025) moved the dates and phased them by turnover and business type, and added the requirement to integrate through a licensed integrator. FBR has continued to adjust the rules since, so check the latest notification for your category before you plan.</p>
<p>In short, each sales tax invoice you issue has to be sent to FBR when it is created. FBR returns a unique <strong>FBR invoice number</strong>, which is printed on the invoice together with a <strong>QR code</strong>.</p>
<div class="blog-callout"><p><strong>Not the same as Tier-1 POS integration.</strong> Large retailers have connected their point-of-sale systems to FBR since 2019. Digital invoicing is the newer, wider scheme for invoices from any registered business. A retailer may need both.</p></div>

<h2>What changes in your ERP</h2>
<p>Invoicing stops being a purely internal step. In practice:</p>
<ul>
  <li><strong>Every invoice makes a call to FBR.</strong> The invoice is posted, sent to FBR, and the FBR invoice number and QR code come back and are stored against it.</li>
  <li><strong>Invoice data has to be complete.</strong> Buyer details, item descriptions, quantities, rates and tax amounts are checked. Gaps that never mattered on paper now stop an invoice.</li>
  <li><strong>The printed invoice changes.</strong> Your invoice layout needs space for the FBR invoice number and the QR code.</li>
  <li><strong>Corrections follow FBR's rules.</strong> Sales Tax General Order 01 of 2026 allows an invoice issued in error to be corrected or cancelled within 72 hours. After that, a credit or debit note is the way to fix it.</li>
</ul>

<h2>How the connection works</h2>
<p>FBR's Digital Invoicing API is a web service. Each request carries a security token that identifies your business, issued through PRAL, FBR's technology company. You test against FBR's sandbox first, then switch to production with your production token.</p>
<p>There are two common ways to connect an ERP:</p>
<ol>
  <li><strong>Direct from the ERP.</strong> A program inside the ERP calls FBR when an invoice is completed. This suits Oracle EBS and Fusion, where we can add the call to the existing invoice process.</li>
  <li><strong>Through middleware.</strong> A small service sits between the ERP and FBR, takes invoices from the ERP, sends them, and writes the FBR number back. This is useful when several systems (an ERP, a POS and an online store) all issue invoices.</li>
</ol>

<h2>Questions to answer before you start</h2>
<ul>
  <li>Which systems issue sales tax invoices today: the ERP only, or also a POS, an online store or spreadsheets?</li>
  <li>Is your customer and item data complete enough to pass FBR's checks?</li>
  <li>What should happen if the internet is down when an invoice is posted? Queuing invoices and sending them when the connection returns is a common approach; agree it with your tax advisor.</li>
  <li>Who in finance will watch for rejected invoices, and how will they be fixed within the 72-hour window?</li>
  <li>Which licensed integrator will you use, and who supports the connection after go-live?</li>
</ul>

<h2>Where to start</h2>
<p>Start with an inventory of every place an invoice is created, then fix the master data. The connection itself is usually the smaller part of the work. The bigger part is making sure every invoice, from every system, has what FBR needs.</p>
<p><em>Last checked 15 December 2026. FBR changes these rules often; this post is a practical guide, not tax advice. Confirm the current notification for your business with FBR or your tax advisor.</em></p>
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

<h2>4. What happens when something fails?</h2>
<p>Connections drop, an item code is missing in Oracle, a courier's API is down. Plan for it:</p>
<ul>
  <li>Failed orders go to a queue someone can see, not a log file nobody reads.</li>
  <li>Retries happen automatically for temporary errors.</li>
  <li>Each order can be traced from the store to Oracle and back.</li>
</ul>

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
