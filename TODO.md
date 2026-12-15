# To-Do — OraDigitals website

Full review of all 31 pages on 28 Oct 2026; all development items that didn't need your input were done on 29 Oct 2026 (see *Done* at the end). **Checked again 2 Dec 2026:** all 36 pages load, there are no broken links or missing anchors, nothing overflows on phones (390 px), and all 94 automated checks pass. **Security and UI/UX check 4 Dec 2026:** no vulnerable packages, security headers set, private files not reachable, form limits and rate limiting work (see *Done*). **Checked again 15 Dec 2026:** all 100 automated checks pass, nothing overflows on phones, and Lighthouse scores 99–100 for speed and 100 for accessibility, best practices and SEO on Home, Contact, Services and Customers. What remains is listed below.

**[You]** = needs your answer, a decision or material (photos, text). **[Dev]** = development work that can be done as soon as you say go.
For content questions, write the answer under the item (*"Keep"*, *"Remove"*, *"Change to: …"*).

---

## 1. Must fix before the site goes live

### Website functions
- [ ] **[You] Form emails — ready to switch on.** Contact, job and internship submissions are saved on the server and the email sending is built, but it stays off until it has a mail account to send from. Recipients are set (your answer, 2 Dec): contact form → info@oradigitals.com, job applications → hr@oradigitals.com, internship applications → internship@oradigitals.com; the Career and Internship forms also show hr@ / internship@ for applicants who prefer email. Still needed: the mail account to send from — SMTP server, port, username and password (from your email provider or hosting). These go in the server settings, not in the code (see `DEPLOYMENT.md`).
- [ ] **[You] Social media links** in the footer go to linkedin.com/company/oradigitals, facebook.com/oradigitals, instagram.com/oradigitals, youtube.com/@oradigitals and github.com/oradigitals. Do all five accounts exist? Remove any that don't. (Confirmed ones will also be added to the company details Google reads.)

### Content that could cause trouble if not true
- [ ] **[You] Testimonials** — the reviews (Home, Customers, Case Studies) are now only the client reviews you sent on 24 Nov (D-Translation, Ertan, Hakan, Ann, Martin Barbenik), without country names; the Primmeshiper and InvestMenter case-study quotes were untrue and removed on 1 Dec. Ertan's review stays word for word, including "despite my poor English" (your answer, 1 Dec). A real quote from Treet or InvestMenter would add them.
- [ ] **[You] Real figures for Primmeshiper and InvestMenter** — the wrong figures were removed on 1 Dec (see *Done*); both case studies now show what was built, like Treet. Send any figure the client approves (orders per day, time saved) and it goes back in.

---

## 2. Content questions

### Company facts
- [ ] **[You] Address** — the site shows "Building No. 59, Street No. 1, Latifabad, Okara" and "Fateh Town, Okara", while the Google Maps listing embedded on the site says "House 256, Street Number 1, New Latifabad, Okara 56300". Which is correct (and matches the SECP record)? Update Google or the site so they agree.
- [ ] **[You] Offices** — any office besides Okara? Pages mention "headquarters", "our offices", "Dubai team", "Global Delivery & Local Presence", "consulting and development wings".
- [ ] **[You] Working hours / time zone** — "Mon–Fri 9:00–6:00 (PKT / GST)". Which time zone?
- [ ] **[You] History (About page timeline)** — founded 2021? SECP incorporation 2023? FBR & ZATCA connectors 2024? UAE work started 2025 or 2026?
- [x] **Team size / experience** — "decades of combined experience" was only in the About page's How We Work section, removed 11 Dec.
- [ ] **[You] Inner page heroes** (new, 5 Nov) — every inner page now opens with its own hero: heading, short lead, two buttons, three facts and a picture (info cards, photos or client logos). All the text is in `src/data/page-heroes.js`, one block per page; case study heroes are built from the case study record. Please read them through, especially the facts: **8** customers (Customers page, with D-Translation added 24 Nov), **PSEB registered exporter** (Compliance), **Okara, hybrid roles** (Career), and "clients in Pakistan, Saudi Arabia and the UAE" (About).
- [ ] **[You] Home hero figures** (new, 4 Nov) — the Home hero now shows a row of figures: **10+** team members (the Team page lists 11 people), **9** enterprise services (confirmed 5 Nov), **3** countries served (Pakistan, UAE, Saudi Arabia), **5+** years in business (founded 2021 per the About page). Confirm or send the real numbers (e.g. projects delivered, clients served); they are in `src/data/site-content.js` under the home hero's `stats`.
- [ ] **[You] Home wording (rewritten 15 Dec)** — the Home page copy was edited section by section: headline "Your ERP, tax authority, bank and couriers, working as one system", one supporting line under it, "One team for the systems / your business runs on" (Who We Are), "What we do / nine services, one team", "Case studies / what we built, and what changed". Read it through and say if anything doesn't sound like you. The same review can be done for the other pages, one at a time.
- [ ] **[You] Departments** — "product engineering division", "legal team" — do these exist?
- [ ] **[You] Reach** — "tailored for multinational corporations", "automate enterprise systems globally" — accurate?
- [ ] **[You] Memorandum of Association** — the pasted SECP text repeated clause (c) under (a); the Compliance page shows it once. Check against the original.

### Team page
- [x] **CEO & Founder photo** — Muhammad Faisal's photo (cropped to the portrait frame) is at `public/images/team/muhammad-faisal.jpg`; used on the Team page and his director card on the Compliance page. Review the two-paragraph intro.
- [x] **Director photo for Muhammad Qaiser** — `public/images/team/muhammad-qaiser.jpg`, on his Compliance director card and his Team page card.
- [ ] **[You] Team photos** — 5 people still show initials: Muhammad Zeeshan Shafi, Tahir Sardar, Hammad, Rizwan and Zain. Send one head-and-shoulders photo per person (named after the person). Also confirm Uzair Farooq's role (shown as "OIC Developer").

### Customers
- [ ] **[You] AgileCentral** — in the Customers menu under *Featured Clients* but has no case study; it links to `/customers` as a placeholder. Remove it, or supply a case study? (Its logo file is kept until you decide.)
- [ ] **[You] Case study filter** — the "Oracle ERP & SCM" filter holds only Treet, whose category is "System Integration & ERP". Which label should be used?

### Careers
- [ ] **[You] Open roles** — Senior Oracle ERP Consultant, Backend Node.js & API Engineer, Oracle APEX Developer — are these open now?
- [ ] **[You] Internship** — the page no longer promises pay, a length, weekly 1-on-1s or a hiring pathway (toned down 14 Dec: "Regular mentoring from our engineers", "Strong interns can be offered a full-time role"). Tell us if any of the stronger promises are true and should come back.
- [x] **[You] Life page perks** — the Life section (now on About) no longer lists unconfirmed perks; the cards describe what the photos show (14 Dec).

### Services
- [ ] **[You] Service structure and names** (5 Nov) — Services are now 9 main services, three of them with sub-services: **Tax & E-Invoicing Integration** (FBR, ZATCA, Dubai FTA), **System Integration** (Bank API, Courier & Logistics), **E-Commerce Solutions** (Shopify Plus, WordPress & WooCommerce, E-Commerce Integration), plus the new **App Development**. Old addresses redirect. The menu names are used in the footer, HTML sitemap, contact form and case-study links, so changing a menu name updates those too. Some pages still use older variants in their body text (e.g. "Courier & Logistics APIs").
- [ ] **[You] New service pages to review** (5 Nov) — *Tax & E-Invoicing Integration* overview, *WordPress & WooCommerce*, *E-Commerce Integration* and *App Development*: all new text. App Development now names the confirmed stack (Flutter, Oracle APEX, JavaFX, Java Spring Boot) and says JavaFX desktop apps run on "Windows, macOS & Linux"; E-Commerce Integration mentions WhatsApp / SMS / email order updates.
- [ ] **[You] Oracle ERP** — delivered HCM / payroll or EBS-to-Fusion migration projects?
- [ ] **[You] FBR** — "QR codes in under 150 ms", ready connectors for Oracle EBS / Fusion / SAP / Odoo, "compliance in days, not months"?
- [ ] **[You] Dubai FTA** — staff based in Dubai?
- [ ] **[You] System integration** — delivered Kafka, Salesforce, HubSpot, Dynamics, AS400 or FoxPro integrations?
- [ ] **[You] E-commerce** — Magento delivered? (Magento was taken off the E-Commerce pages on 5 Nov, as only Shopify and WordPress were named; say if it should come back.) 100,000+ SKU catalogue? Which payment gateways were actually integrated (Stripe doesn't onboard Pakistani merchants)?
- [ ] **[You] Bank integration** — live integrations with Emirates NBD, FAB, Al Rajhi?
- [ ] **[You] Courier** — FedEx and Aramex built? (other pages list only TCS, DHL, Leopard, Trax)
- [ ] **[You] Oracle APEX** — "20x faster" — compared to what?
- [ ] **[You] System Upgrade & Migration (new, 29 Oct)** — review the new page (`/services/system-upgrade-migration`): is the scope right (Oracle EBS upgrades to 12.2, database upgrades e.g. 11g/12c → 19c, patching, EBS → Fusion Cloud, legacy data migration, server / cloud moves)? Is the 5-step approach and the FAQ answers (rehearsal on a copy, rollback plan, cut-over window) how you actually work? Can Pimidrome be mentioned as your migration tool? Named "Upgrade" rather than "Updation" for Gulf clients — say if you prefer another name.

### Integration map logos (Home)

### Software screenshots (Home)
- [ ] **[You] Treet data in the screenshots** (2 Dec) — the OMS dashboard (Home hero and Treet case study) shows real order numbers, courier tracking numbers and FBR invoice numbers; the dispatch note (Treet case study) shows Treet product names, SKUs and a dispatch number. Confirm Treet is happy for these to be public, or send blurred versions.
- [ ] **[You] Screenshots for the Home hero** (2 Dec) — the Home hero shows screens of software we built, as on PixelPK: one row of window frames under the buttons, drifting slowly sideways, each with its title and client and a link to the case study or product. **3 of 8 frames have a screenshot now** (Vacuum Forming Quality Prediction and the Treet OMS dashboard, 2 Dec; the PrepSaas dashboard, 11 Dec), so **the row now shows on the live site** with those three. More screenshots make it fuller. Frames without a screenshot are now left out everywhere, locally too (15 Dec). Send one screenshot per frame (a full-screen capture of the main screen, about 1600 × 1000 px or larger, PNG; blur or use test data for customer names, phone numbers and amounts):
  1. ~~Treet Order Management System: the order dashboard~~ (done 2 Dec)
  2. Treet Daraz orders in the OMS
  3. Primmeshiper: the order / courier booking screen
  4. InvestMenter: the VAT return or bank reconciliation screen
  5. EastFTP: the main window
  6. Pimidrome: the column-mapping screen

  Make sure each client is happy for a screen of their system to be shown. Frames can be swapped for other software you built, and more can be added. Each frame is an entry in `softwareScreens` in `src/data/site-content.js`; screenshots go in `public/images/work/`.

### Products
- [ ] **[You] EastFTP and Pimidrome** — both shipped and licensable today, with every listed feature implemented?
- [ ] **[You] Product pages (filled out 15 Dec)** — each now has six feature cards, "Who it is for", deployment and licensing, and three FAQ questions, all written from the existing feature lists. Check the wording, and send screenshots and system requirements to complete them.

### New sections to check (15 Dec)
- [ ] **[You] Contact page promises** — "What happens next" says we reply within one working day, then a **free 30-minute call**, then a **free written proposal** (scope, timeline, estimate); the FAQ says we **sign an NDA on request**. Confirm all three are true.
- [ ] **[You] Contact form budget ranges** — Under $5,000 / $5,000–15,000 / $15,000–50,000 / Over $50,000 / Not sure yet. Change them to fit the projects you take.
- [ ] **[You] How we work and Ways to work with us** (Home and Services) — Discover → Design → Build → Go-live & Support; Fixed-Scope Project, Dedicated Team, Support & Maintenance (monthly support hours, agreed response times). Do you offer all three models?
- [ ] **[You] Technology stack** (Home) — lists Oracle EBS, Fusion, APEX, OIC, Database, OCI; Node.js, Java & Spring Boot, Boomi, PostgreSQL, Redis, Nginx; Flutter, JavaFX, Shopify, WordPress, WooCommerce; Power BI, Python, AWS, Docker. Remove anything you don't want to be asked about.
- [ ] **[You] About: values and registrations** — the four values ("One team, start to finish", "Clear scope, no surprises", "Built to be supported", "Local team, regional reach") and the labels on the registration tiles (PSEB "Software export registration", FBR "National Tax Number").
- [ ] **[You] Career: hiring steps** — Apply → Interview → Technical task → Offer. Is there a technical task?
- [ ] **[You] Primmeshiper logo** — the Home hero "Trusted by" row leaves it out because the file has a solid background. Send a version with a transparent background.

### Copy edit 15 Dec — claims removed until you confirm them
The whole site was copy-edited on 15 Dec (plain wording, one "Book a Free Consultation" button, sentence-case headings, "UAE FTA" instead of "Dubai FTA", "Leopards", "Courier & Logistics Integration"). These claims were taken out because nothing on the site proves them. **[You]** Tell us which are true and they go back in:
- [ ] Bank page: **Emirates NBD, FAB, Al Rajhi** (now "UAE and Saudi banks that offer host-to-host or API channels")
- [ ] Courier page: **FedEx, Aramex**
- [ ] System Integration: **Salesforce, HubSpot, Microsoft Dynamics, Kafka, RabbitMQ, AWS SQS, AS400, FoxPro, SAP**
- [ ] Tax pages and Shopify / E-Commerce Integration: **SAP and Odoo** ready-made connectors / stock sync (FBR now says "other ERPs on request")
- [ ] FBR: **"QR codes in under 150 milliseconds"**
- [ ] WooCommerce: **"100,000+ SKUs"**
- [ ] E-commerce: **Stripe** (Visa / Mastercard dropped from the gateway list). Paymob and 2Checkout are still listed: did you integrate them?
- [ ] UAE FTA: **"our UAE tax integration team"**, **"ready for UAE e-invoicing"** (now "preparing for"), FAF **"generated in one click"** (now "on request")
- [ ] APEX: **Azure AD, Okta, Oracle Identity Cloud** single sign-on; Data Analytics: **Snowflake, Google BigQuery**
- [ ] Compliance: **"our accounts are audited by a third party every year"**, "compliance certificates, or tax exemption forms", "legal team"
- [ ] Contact: **"dedicated consulting and development wings"**, "a solutions lead", "expedited technical proposal and budgetary estimate"
- [ ] Primmeshiper: **"Regional Distribution Centers (UAE & Pakistan)"**, "High-Volume"; the subtitle now names four couriers (TCS, DHL, Leopards, Trax): did they use all four? Is the flash-sales story right?
- [ ] InvestMenter: "investment firm" (subtitle) or "multi-family office" (industry): which? Location "Dubai DIFC & Germany" and "European holding entities" are not shown but still in the data.
- [ ] Treet Daraz case study still carries a "draft, scope to be confirmed" note in the data.

### Copy edit 15 Dec — new wording to check
- [ ] **ZATCA clearance card** — says B2B invoices are cleared by ZATCA before they reach the buyer, B2C invoices reported after the sale.
- [ ] **Courier card** — the system picks the courier "by rules you set" (city, weight or price). Can it?
- [ ] **Oracle ERP modules** — now "General Ledger, Payables (supplier bills), Receivables (customer invoices), Fixed Assets and Cash Management".
- [ ] **E-Commerce Integration** — the duplicate "One Stock View" card was replaced by a Daraz marketplace card linking to the Treet Daraz case study.

### Case studies (other than Treet)
- [ ] **[You] Primmeshiper** — really a 3PL / fulfillment company? (The figures and the "VP of E-Commerce Operations" quote were not true and were removed on 1 Dec.)
- [ ] **[You] InvestMenter** — business description (FinTech, real estate, family office, DIFC & Germany) accurate?

---

## 3. Design, usability and accessibility

Phones, tablets and desktops (320–1920 px) all work without sideways scrolling; forms, menus and footer were improved on 29 Oct (see *Done*).

- [ ] **[Dev] Two-line section headings on inner pages** — the landing page's headings have a small label, a bold title and a grey second line; the other 25 pages mostly have only a title. Add these while each page's content is confirmed in section 2. **Done 4 Dec** for Products, EastFTP, Pimidrome, Compliance and Contact; other inner pages still to do.
- [ ] **[You] Wording left after the 1 Dec rewrite** (see *Done*) — the scan went from 95 flagged sentences to about 20, mostly false matches and legal text. Still waiting on facts: "100,000+ SKUs" (WooCommerce), "under 150 ms" (FBR), "20x" (APEX), the Life page perks ("premium developer hardware", "Tech Innovation Hub"), and the InvestMenter quote (section 1). The Treet case-study text you supplied was left as written.
- [ ] **[Dev] Design patterns that look AI-generated** (checked 11 Nov). No emojis are used (only → link arrows and the ★ rating stars). Things that give the template look:
  1. **Red / green colour-coding** in the case-study cards (Customers, Case Studies, every service page's Related Case Study): a red-bordered "Challenge" box with a warning icon and a green "Solution" box with a tick icon, both on tinted backgrounds. Red and green are not brand colours; use the navy / orange palette and plain labels.
  2. **Off-brand colours:** 51 distinct colours in `express.css`. A bright "corporate" blue `#0052cc` (17 uses: case-study tags, figures, links, "Explore" buttons) and a light-blue box `#eff6ff` next to the brand navy `#284763`; seven oranges (`#f09b4a`, `#e08a38`, `#db8837`, `#d97706`, `#ea580c`, `#f59e0b`, `#f5a623`) where one brand orange plus the darker text orange are enough; two grey families (the brand greys `#f3f6f5` / `#e2e8e7` and a second set of slate greys from a UI kit). Reduce to the brand palette as named colours in `:root`.
  3. **Unused multicolour graphics still in the CSS:** the spinning "orbit" hero graphic (red, green, blue, indigo, amber, teal icons and a `rotateOrbit` animation), the marker-pen swoosh under hero words and the animated diagonal lines. None appears on any page; remove them.
  4. **Code-style tech chips:** technology names in the case-study cards are shown in a monospace "code" font in small boxes. Use the normal font.
  5. **The same card everywhere:** almost every service page is a grid of six identical cards (icon in a tinted square, title, one sentence). Mix in other layouts (a short intro paragraph, numbered steps, a two-column "what you get" list, an FAQ) as the pages are expanded (see *Thin pages*).
  6. **Repeated hero picture:** about 20 page heroes use the same three stacked see-through cards with orange icon tiles. Pages with real photos or logos (Team, About, Life, Customers, Career) look better; use more real images (screens of delivered systems, office, team) as they become available.
  7. **Gradient strip** across the top of the case-study details card, and the uppercase "CHALLENGE:" / "SOLUTION:" labels with icons. Plain headings are enough.
  8. **Too many corner and shadow styles:** about 20 different corner radii and 68 shadow declarations. Settle on 2–3 radii and 2 shadows.

  **Done 24 Nov** (design pass with the *impeccable* skill): items 1, 2, 3, 4 and 7, and the corner radii in item 8. Also: the small labels above section headings ("Services", "Case Studies", "Who We Are"…) removed; the orange glow on buttons removed; text arrows (→) and the ✓ list ticks replaced with drawn icons; the decorative blur behind the hero cards removed; the made-up ★★★★★ ratings on the client quotes removed (the Google rating card stays); a brand focus ring, text selection and form colours added; three undefined colour/shadow tokens fixed. **Done 28 Nov:** the shadows (about 35 one-off values) folded into five named shadows (small, medium, large, extra-large, and dark for the navy heroes); only the keyboard-focus rings keep their own. Items 5 and 6 wait for more page content and real photos or screenshots.

## 4. Search engines (SEO)

**Status: technical SEO done; content SEO not started.** All meta tags and technical items are now in place. What remains needs your content or accounts.

| Meta tag / item | Status |
|---|---|
| Page title | ✓ unique per page, all ≤ 65 characters |
| Meta description | ✓ unique per page, all ≤ 160 characters |
| Canonical URL | ✓ one address per page (`/about/` redirects to `/about`); none on error pages |
| Share tags (Open Graph, Twitter) | ✓ branded share picture; own picture for each case study and product |
| Structured data (company details) | ✓ fixed (encoding, PNG logo, postal code, both phones); article data on case studies; Trustpilot profile linked (2 Dec). Still to add: social profiles, Google Business Profile, map coordinates and opening hours (after the address is confirmed) |
| Breadcrumb markup | — (removed with the visible breadcrumb) |
| Viewport, language, favicon, phone home-screen icon | ✓ |
| Robots | ✓ `robots.txt` (AI crawlers named and allowed: ChatGPT, Claude, Perplexity, Gemini, Apple, Meta, Amazon, Common Crawl); error pages marked "noindex" |
| `llms.txt` | ✓ summary for AI tools at `/llms.txt` (company, services, case studies, products, contact), built from the site data so it stays current |
| `sitemap.xml` | ✓ 31 pages, with real last-changed dates |
| Content SEO | — thin pages, near-duplicate pages, no location words, address mismatch with Google |

### Technical
- [ ] **[You] Hosting** — make sure the live server redirects `http://` → `https://` and `www.oradigitals.com` → `oradigitals.com` (the site declares `https://oradigitals.com` as its main address). The settings the server needs are listed in `DEPLOYMENT.md`.

### Content (the biggest ranking factor)
- [ ] **[You → Dev] Thin pages** — 22 of 31 pages had under 300 words (the 12 service pages 157–290, product pages about 130). The page heroes added on 5 Nov give each page a short intro again, but the pages are still short. Expand each service page: a short intro, who it's for, how a project runs, what is delivered, and FAQs. Needs your real process and details. (Related case studies are now shown on the 10 service pages that have one.)
- [x] **[Dev] Near-duplicate pages** — done 14 Dec: /customers shows logos, industries, three featured case studies and reviews; /customers/case-studies has the full filterable list and no duplicated reviews.
- [ ] **[You] Location in titles.** Each inner page's H1 is now its hero heading (e.g. "About OraDigitals – Oracle ERP, compliance and integration specialists", "Careers at OraDigitals"), so headings now say what the page is about; few of them say *where* (Okara, Pakistan). The home page title and description never mention Pakistan or Okara, so local searches like "Oracle EBS consultant Pakistan" don't match. The home page is marked final — your call.
- [ ] **[You] Short case studies** — Primmeshiper and InvestMenter have about 365 words each against Treet's 1,450. Full write-ups would rank much better.

### Local search
- [ ] **[You] Google Business Profile** — "OraDigitals Pvt. Ltd." exists on Google Maps (5.0 ★, 10 reviews) but its address differs from the website (see *Company facts*). Make the name, address and phone match exactly everywhere, add the second phone number to the profile, and send the profile link so it can be added to the site and structured data.
- [ ] **[Dev] Local details in structured data** — map coordinates and opening hours (after the address and time zone are confirmed).

### Measurement and extras
- [ ] **[You] Analytics / Search Console** — set up Google Analytics and Google Search Console (needs your Google account), then submit `sitemap.xml`.
- [x] **[Dev] Job-posting markup** — built 14 Dec: add postedOn: 'YYYY-MM-DD' (and optionally validThrough) to a role in the Career page data to list it on Google Jobs. Waiting on [You] Open roles.

## 5. New content to create

### Case studies
- [ ] **[You] Treet Daraz case study — confirm the scope** (draft added 24 Nov, `/customers/case-studies/treet-daraz-integration`). Phase two of the Treet project: Daraz connected to the OMS from phase one. No Daraz details were available, so the draft describes a standard Daraz Open Platform integration with no figures. Confirm or correct each part:
  1. Items, prices and stock from Oracle EBS kept in step with the Daraz listings through the OMS.
  2. Daraz orders imported into the OMS, marked by channel, and created as sales orders in Oracle Order Management.
  3. Order statuses updated on Daraz and Daraz shipping documents printed from the OMS; the existing dispatch forms used for Daraz orders.
  4. Daraz cancellations and returns brought back into the OMS.
  5. One OMS dashboard and reports for website and Daraz orders.
  Also: were Daraz **payouts** reconciled in Oracle (receipts), were Daraz orders sent to **FBR**, and is there a figure worth stating (e.g. Daraz orders per day, time saved)? When the project ran (year) would also help.
- [ ] **[You] Write the case studies** — Treet is the only full case study (about 1,450 words: overview, challenge, solution, results, technology). Write the same depth for:
  - Primmeshiper and InvestMenter (currently about 365 words each, mostly summary);
  - new clients, e.g. AgileCentral (already in the menu without a case study).

  For each, send: client name and logo, industry, the problem, what was built, the results (only figures the client approves), technologies used, the services used, and optionally a client quote.
- [ ] **[Dev] Publish them** — each new story is one entry in `src/data/case-studies-data.js`; the page, listing card, menu links, sitemap entries, links to and from the service pages, and its share picture (`npm run images`) follow from it.

### Blog
- [x] **Blog built** (15 Dec) — /blog listing and article pages, "Blog" last in the menu and in the footer, HTML sitemap and sitemap.xml, article data for Google. Posts are entries in `src/data/blog-posts.js` (title, date, category, summary, related services and case studies, sources, body).
- [ ] **[You] Read the first three posts before launch** — "FBR digital invoicing: what changes for your ERP", "Connecting your online store to Oracle EBS: what to plan first", "Oracle EBS or Fusion Cloud? Questions to answer before you decide". The FBR post quotes SRO 709(I)/2025, 1413(I)/2025, 1852(I)/2025 and STGO 01 of 2026 (72-hour correction window) from KPMG, EY, Dawn and FBR documents; the FBR site refused automated reading, so **check the latest FBR notification** before publishing. The Oracle post says EBS 12.2 Premier Support runs "through at least 2037" (Oracle's latest announcement found). Posts are signed "OraDigitals team"; say if a named author should be used.
- [ ] **[You] FBR guide expanded (15 Dec)** — now 'FBR digital invoicing: a complete guide for your ERP': goods (FBR) vs services (PRA eIMS, SRB, KPRA RIMS, BRA), a which-category-needs-what table, the SRO 1852(I)/2025 deadline table, manual vs API integration, licensed integrators (PRAL, Haball, EY Ford Rhodes, WebDNAWorks, OpenPort Pakistan, TMR Consulting, NatureTech, Dynamic Resources — from a November 2026 report, not FBR's own list), the IRIS steps, ERP changes and planning questions, 12 sources. Several details (integrator list, STGO 01 of 2026, provincial service sectors, invoice fields) come from tax firms, newspapers and vendor pages because FBR and the provincial sites could not be read automatically: **check them against the official notifications** before launch. It also says we connected Oracle to FBR through Haball (from the integration map you confirmed).
- [ ] **[You] Blog rewritten in full (15 Dec)** — all eight posts (5 rewritten, 3 new: provincial sales tax on services, Daraz with Oracle, EBS 12.2 upgrade checklist) researched against primary sources where possible, 2,400–3,800 words each, inline source links. Claims that could not be confirmed are listed post by post in BLOG-FACT-CHECK.md: **check them before launch.** Main corrections found: UAE ASP deadline for large businesses moved to 30 October 2026 (Decision 66 of 2026); UAE issuing window is 14 business days; ZATCA wave 25 threshold SAR 187,500 by 1 February 2027.
- [ ] **[You] Product screenshots** — the EastFTP and Pimidrome page heroes show an illustration of the screen (example data, labelled as an illustration). Send real screenshots and they will replace it.
- [ ] **[You] Publishing schedule** — who writes and approves posts; aim for one or two a month. Next topics: ZATCA Phase 2 for Saudi suppliers, UAE e-invoicing preparation, bank host-to-host payments from Oracle, Oracle APEX vs custom web apps.
- [ ] **[Dev] Share pictures for posts** — posts use the main share image for now; one per post can be generated like the case studies.

## 6. Code and repository housekeeping

- [x] **[Dev] Inline scripts in the security policy** — done 14 Dec: scripts moved to public/js; the policy no longer allows inline scripts.
- [ ] **[You] Before going live** — http→https redirect, and `TRUST_PROXY` set to match the host (otherwise the form limit counts the proxy instead of each visitor).
- [ ] **[You] The GitHub repository is public** (checked 1 Dec) — anyone can read the code, this TODO list (internal notes about clients, claims and the address) and the full history. Nothing secret was found in it (no passwords, keys or form submissions, in any commit), but making it **private** is recommended: GitHub → the repository → Settings → General → Danger Zone → Change visibility.
- [ ] **[You] Personal email in commits** — 23 commits list a personal Gmail address as the author, visible to anyone who can see the repository. For future commits, use GitHub's private address: run `git config user.email "133050868+MuhammadQaiser1921@users.noreply.github.com"` in the project folder (and turn on GitHub → Settings → Emails → "Keep my email addresses private"). Removing it from the existing commits means rewriting history; making the repository private is the simpler fix.
- [ ] **[You] `scratch/` folder** — scripts that scraped client websites plus the downloaded HTML. It is now left out of git; delete the folder when you no longer need it.

---

## Done

- **15 Dec (blog)** — Blog section with three posts; compact Career application form (intern fields show only for the internship).
- **15 Dec (copy edit)** — Full review of all 35 pages with the content-writing method (hook check, line edits, claims check), then every page edited: result-led case study titles and leads, plain-language feature cards, one main button label, sentence-case headings, consistent names and British spelling, PK · KSA · UAE in the figure rows, repeated blocks removed (Contact estimates block, product lead and feature list, double closing panel on Case Studies), sitemap's second Treet entry named for Daraz, footer Life link points to About.
- **15 Dec** — Home: "Trusted by" client logos in the hero, "See our work" button, How we work steps (light up on scroll), Ways to work with us, Technology stack, three case studies that stack on scroll on wide screens, new headline and copy edits, new share image. Motion: headings slide up from a mask, figures count up, main buttons lean toward the mouse (all off for reduced motion). Services menu icons. Services overview: How we work and engagement models instead of the office map. Contact: compact two-column form straight after the hero (fits one screen; budget and NDA fields), What happens next, direct WhatsApp / email / phone cards, FAQ. Products: feature cards, who it is for, deployment, FAQ. Case studies: challenge / solution / results at a glance, next case study link, Discuss a Similar Project. About: values and company registrations. Career: why work with us, hiring steps, Life gallery.

- **14 Dec** — Home FAQ (7 buyer questions, FAQPage data for search; FAQ layout heading-left on wide screens). Floating WhatsApp button (+92 335 5546497). Honest wording on internship, Life cards and ZATCA. Phone fixes (12px+ labels, 44px tap areas). Lighthouse: accessibility 100 on all checked pages, performance 98–100 (self-hosted fonts, image sizes, footer contrast, popup focus). DESIGN.md design system plus review fixes (button and card shapes, slate borders, heading size). Colour update (navy-black text, navy outline buttons, dark navy closing band and footer, teal success, darker orange on white). Integration map lines draw in; button press, card lift, valid-field ticks, scroll reveals; WebP images (2.7 MB → 1.3 MB). Career page merged with Internship; Life moved into About; Customers before About in the menu; single Book a Free Consultation call to action; sharper Home headline.

- [x] **PrepSaas case study** (11 Dec, from your write-up and screenshots) — /customers/case-studies/prepsaas: overview, challenge, the three portals, the nine-step flow, how it is built, and quality and security, with the dashboard, products and reports screenshots (demo prep center "Test Drive Prep", no real customer data). The dashboard is also on the PrepSaas card in the Home case studies and in the Home hero row, and the case study is in the Customers menu. Figures (3 portals, 5,140 tests, 27 PL/pgSQL packages, 83 migrations) are from your write-up.
- [x] **PrepSaas added as a customer** (11 Dec, your request) — their logo (mark and wordmark in their colours, from prepsaas.com) fills the tenth cell of the customer grid (Home and Customers), so the placeholder is gone; the Customers hero shows it and says 10 customers.
- [x] **About and Team pages merged** (11 Dec, your request) — /about now has: Introduction (who we are), Leadership, Team, Our Office (map) and Work With Us. The milestones timeline and How We Work were removed and About in the menu has no dropdown. /team redirects permanently to /about#team; no menu or footer link points to /team.
- [x] **3D integration map** (11 Dec, your request) — on desktop the board stays flat; each cluster is a slab tilted back slightly with a thin solid edge (6 px) and plain rounded corners, the logo badges float above it, and the pointer turns the cluster it is over. Signals still light the slabs orange. Phones keep the flat stacked view; `view3d: false` in `src/data/site-content.js` turns it off.
- [x] **Security and UI/UX check** (4 Dec) — case-study data written into the page is now escaped; static files already cache for 7 days in production with a versioned stylesheet; Contact form heading says "we reply within one working day" (your wording, keep it true).
- [x] **Treet card on Home** (4 Dec) — the case-study showcase shows the OMS dashboard in a window frame with the Treet logo as a badge.
- [x] **Treet case study screenshots** (2 Dec) — the OMS dashboard (under *Centralized Order Management Dashboard*) and the dispatch note form (under *Automated Courier and Dispatch Integration*), each with a caption. See *Treet data in the screenshots* above.
- [x] **Hero screenshot frames** (2 Dec) — the three window dots are red, yellow and green, like macOS / Linux window buttons.
- [x] **Integration map** (2 Dec) — Oracle, middleware and connected systems are all clusters of round logo badges on a dot-grid panel; the connected systems pack into two columns with curved dotted lines routed through the gaps; every 5 s two or three signals run at once; Punjab Revenue Authority added beside FBR (through Haball, confirmed); ZATCA shows its emblem; "two-way with Oracle" removed from the OMS label.

- [x] **First hero screenshot** (2 Dec) — the Vacuum Forming Quality Prediction app (a machine-learning app) is the first frame in the Home hero row, linking to App Development. The live site shows the row once at least three frames have screenshots, so two more are needed.

- [x] **Customer logos five per row** (2 Dec, your request) — the logo grid (Home and Customers) shows 5 logos per row (2 on phones). The 9 logos leave one empty cell, filled with a "Your logo here" placeholder; when you send a new customer logo it replaces the placeholder (`src/views/components/customers.ejs`, the placeholder count is noted there).

- [x] **Integration map routes confirmed** (2 Dec, you) — Bank APIs go through the Custom OMS and Windchill PLM through Dell Boomi. The OMS also sends data back to Oracle, so its line to Oracle has arrowheads at both ends and about one in three of its signals runs from the OMS into Oracle (EBS or Fusion). Logos are the brands' own (Oracle, PTC, ZATCA, Boomi, Shopify, WooCommerce from Wikipedia; FBR, FTA, Haball, TCS, Leopards, Flick from their websites; DHL from Simple Icons).

- [x] **"How we connect Oracle" map on Home** (2 Dec, your request, from your diagram) — after Our Services: Oracle EBS and Fusion Cloud on the left, Haball, Flick, Custom OMS and Dell Boomi (ORDS until 2 Dec) in the middle, and tax authorities, couriers, online stores, banks and PLM on the right, joined by grey dotted lines drawn in HTML/CSS/SVG (no image). Every 5 seconds a random route sends an orange signal along its lines and lights up each box it passes; it only runs while the map is on screen. Phones stack the columns and light the boxes in turn. Corrections to the diagram: "Dubai FTA" is the UAE Federal Tax Authority, reached through Flick (not through ZATCA); the two FBR boxes are one.

- [x] **Software screens moved into the Home hero** (2 Dec, your request) — **Then (2 Dec):** one row instead of two, and less space above the heading and around the figures, so the hero is about 1,140 px tall on a laptop instead of 1,520. Before that: the "Software we've built" cards section after Case Studies is removed. Its screens now sit in the hero, as on PixelPK: two rows of window frames between the buttons and the figures, drifting in opposite directions, paused while the pointer is over them and still for visitors who turn off animations (they can scroll the rows instead). Each software is linked once for keyboard and screen-reader users; the repeated frames are skipped.

- [x] **D-U-N-S number** (2 Dec) — Dun & Bradstreet D-U-N-S 775332506 added to the footer (every page), the Compliance page registrations and hero text, the Contact page registrations line, the company details Google reads (`duns`) and `llms.txt`.

- [x] **Hero tag lines removed** (2 Dec, your request) — the small rounded line above each page heading (orange tag, text and arrow, e.g. "SECP · A registered company: see our registrations", "Part of Tax & E-Invoicing Integration", "Case study") is gone from all 31 page heroes and the case studies; pages now open with the heading.

- [x] **Trustpilot, llms.txt and AI crawlers** (2 Dec) — your Trustpilot "Review Collector" widget (a "Review us on Trustpilot" button) sits under the client reviews on Home, Customers and Case Studies, with the line "Worked with us? Share your experience on Trustpilot."; the security settings allow Trustpilot's script, and your Trustpilot profile is in the company details Google reads. The free plan's widget collects reviews but does not display them; once you have Trustpilot reviews, a few can be added word for word to the site's reviews with a link back. `/llms.txt` added and the AI crawlers named in `robots.txt` (see the SEO table).

- [x] **Code check** (1 Dec) — no passwords, API keys or private keys in the code or anywhere in the git history; no `.env` or submissions file ever committed; email settings come only from the server environment; form submissions store only the fields filled in (no IP address) and are never served by the website. `.gitignore` now also covers `.env` (it only covered `.env.local` files), so a future file with the SMTP password cannot be committed by mistake. Duplicate code removed: the case-study card styles were written twice in `express.css`; 129 declarations that the second copy overrode were deleted (194 lines), checked to change nothing on screen (every element on 9 pages at 3 widths compared before and after); the case-study filter list is defined once. Test emails use reserved example domains.

- [x] **Company logo** (1 Dec, your file) — your logo, with the "CONSULTANT" line taken out at your request and "ORADIGITALS" centred on the symbol (letters and size unchanged), is kept in `public/images/logo/`. The header and footer keep the orange-and-white "ORADIGITALS" text (your choice, 1 Dec: no logo there). The symbol was redrawn as a sharp vector (`public/images/logo/oradigitals-mark.svg`, checked against your file) and is now the browser tab icon, the phone home-screen and app icons, and the logo Google reads; the share pictures for WhatsApp / LinkedIn carry the full logo. Files: `public/images/logo/`: white and navy versions of the logo, the original with "CONSULTANT" (`oradigitals-logo-consultant*.png`, not used on the site), and the symbol as SVG. A vector (SVG / AI / PDF) original of the full logo from your designer would make the wordmark sharper still.

- [x] **Old Home figures strip removed** (1 Dec, your answer) — the strip between the case studies and the reviews (50+ customers, 100+ integrations, 12+ services, 5+ years) is gone; the Home hero figures (10+ / 9 / 3 / 5+) remain.

- [x] **Your answers of 1 Dec** — the name stays **House of Bangles** (already used everywhere on the site). The "certified", client-figure and absolute claims were wrong, so they were removed:
  - **"Certified"** — taken out everywhere (Oracle, FBR, ZATCA, Shopify, APEX, the About menu, the case-study call-to-action); PCI-DSS, SOC 2 and GDPR claims replaced with plain descriptions (security basics, role-based access).
  - **Client figures** — Primmeshiper (35,000+ orders/day, 99.98 % sync, and with them < 1.2 s, 800 ms, 500+ webhooks/s, 30,000/day, 4 minutes) and InvestMenter (AED 120M+, 100 % FTA pass, and with them −75 % and 99.9 %). Both now show three plain highlights, like Treet. The Primmeshiper "VP of E-Commerce Operations" quote quoted the wrong figures, so it was removed from the reviews; Ertan's own reviews stay. The Customers menu's "100% Fiscal Compliance" and "< 1.2s Courier Dispatch" links became "Marketplace Orders in Oracle" (Treet Daraz) and "Automated Courier Booking".
  - **Absolutes** — "100% compliant", "zero downtime", "Zero tolerance for system downtime", "Ensure 100% UAE Tax Compliance", "24/7 support", "zero-compromise data privacy", "unlimited scalability", "in hours", "sub-second" removed.
- [x] **Orange buttons** (1 Dec, your choice) — the header "Contact Us", the hero buttons, the hero pill tags and the hero icon tiles use the brand orange #f09b4a with dark navy text and icons (8.1 : 1; white on it was only 2.2 : 1), so the buttons and the orange headings are the same orange. (A darker orange with white text was tried first and dropped.) **One orange everywhere** (2 Dec, your choice): the darker text orange and the lighter menu orange are gone. Text that was dark orange on white / grey is now navy (service card subtitles, phone and email links, timeline years, keyboard focus ring); the list ticks, FAQ "+" icons, rating stars and the highlighted menu item use the brand orange #f09b4a. Checked on every page at desktop and phone width: the only other orange left is in a client's own logo. The highlighted menu item on the navy header uses a lighter orange, `--accent-on-navy` #f3a865 (4.9 : 1, was 4.4 : 1). The logo and orange headings on navy keep the brand orange.
- [x] **AI-sounding wording rewritten** (1 Dec, your OK) — about 110 sentences on 30 pages, in plain language with no new claims. Home: hero "Oracle ERP and the systems around it, built by one team"; services "Our Services"; customers "Companies we work with / from manufacturing and retail to finance and real estate"; call-to-action "Tell Us What You Need to Connect". Also the "… Vectors" headings, "Robust bridges", "slick modern web portals", "Bespoke Architecture", "World-Class Working Environment", "Consulting Excellence", "top national talent", "seamlessly bridge", and the stock call-to-action titles on every service page. Home meta description now names Okara, Pakistan.

- [x] **Case study heading levels** (28 Nov) — the "Business Impact" headings in both Treet case studies were h4 directly under an h2; they are now h3, with the same look.

- [x] **Backed up to GitHub** (24 Nov) — all work up to the design pass is committed and pushed to branch `website-update-oct-2026` (commit 5a0f861).

- [x] **Answers of 5 Nov** — Home hero shows **9** enterprise services; the "Rated 5.0 on Google" card is confirmed; App Development rewritten around the real stack: Flutter (mobile), Oracle APEX (web), JavaFX (desktop, with EastFTP as the example) and Java Spring Boot (APIs).

- [x] **Contact form services** (5 Nov) — the service drop-down is built from the Services menu, so it lists all 17 services and sub-services (it used to miss System Integration and the new services).
- [x] **Section backgrounds** (5 Nov, changed 24 Nov) — every section now uses the same light grey (`--bg` #f3f6f5) instead of alternating white and grey; cards, logo tiles, forms and the map card stay white on it, and the hero waves are grey to match. Sections are separated by their spacing; none draws a divider line.

- [x] Arabic and German versions removed.
- [x] Navigation fixed: broken links and menu anchors, breadcrumbs follow the menu, current section highlighted, menu labels match the pages.
- [x] Case studies moved under Customers (`/customers/case-studies/…`); old URLs redirect.
- [x] Separate product pages for EastFTP and Pimidrome; menu uses the product-page wording.
- [x] Mobile menu: simple list with tap-to-open sub-menus; works with keyboard and touch tablets. Rounded corners on all drop-downs.
- [x] Inner pages restyled to match the landing page (landing-style section headings).
- [x] Brand spelling standardised to **OraDigitals**.
- [x] "Authorized by FBR / ZATCA / Dubai FTA / Oracle / Shopify" section removed from Customers.
- [x] Invented testimonials (Tariq Mansoor, Fahad Al-Sulaiman, Rashid Al-Nuaimi) replaced with the existing client quotes.
- [x] Team page: CEO & Founder section (Muhammad Faisal, with email) and a carousel of the 10 team members.
- [x] Compliance page: SECP directors (with email and phone) and the registered principal line of business.
- [x] Second office number (+92 309 1235777) added to the footer, location cards and Contact page.
- [x] WhatsApp button stays on +92 335 5546497 (your decision, 4 Nov); the Contact page's "Call Our Team Now" button also uses this number.
- [x] All work committed to git (29 Oct).
- [x] **Real customers only** (your answer, 4 Nov): the Home logo grid now shows just Treet, Primmeshiper, AgileCentral and InvestMenter, plus Neo Furniture (Dubai office furniture, logo from neofurniture.ae) and Asgard Real Estate (Dubai, JVC; asgardre.com is down for maintenance, so the logo came from the site's January 2026 copy on the Internet Archive and its white lettering was turned navy for the white grid — ask Asgard for their official dark-lettered logo), both added 4 Nov; and Flick Network (tax & e-invoicing software, logo from flick.network), added 4 Nov; the 21 unconfirmed logos (ExxonMobil, Volkswagen, Bosch, MAN and others) were removed. The Customers page now opens with the same logos, as the menu's "Client Overview" promises.
- [x] **Real office and team photos** (your folder, 4 Nov): About, Team, Life and Internship use real photos instead of the AI images (deleted). The Life page culture section now has a team photo (Independence Day, cropped above the two children) and a photo on each of its three cards (team under the wall logo, team trip, team at work; the trip photo keeps the child, as you asked). Photos were cropped, lightly colour-corrected, resized and compressed (87–173 KB each), with metadata removed. Not used: the two dinner photos and the empty-office photo. Team member avatars changed from circles to rounded rectangles (4 Nov).
- [x] **Gulf Logistics & Supply removed** (your answer, 4 Nov: not a client): its case study, share picture, menu link and Case Studies filter ("Fiscal & e-Invoicing", now empty) are gone, and its old addresses redirect to the Case Studies page. Figures taken from it were removed: "99.99% clearance" on the Home ZATCA card and "ZATCA" from the menu's "Zero penalty audits" line. The Customers and Case Studies page descriptions no longer mention Saudi Arabia.
- [x] **ZATCA and Dubai FTA clients confirmed** (your answer, 4 Nov): you have ZATCA and Dubai FTA clients through Flick Network, so the ZATCA page ("tested against thousands of real B2B and B2C transactions across Saudi Arabia") and the About timeline (2024 connectors for Saudi tax authorities) stay as they are. The word "certified" there still depends on the certifications question in section 1.
- [x] `robots.txt` added: allows all pages, keeps crawlers out of `/api/` and `/health`, and points to `sitemap.xml`.
- [x] Hero only on the landing page; breadcrumb trail and page-name title removed: every other page goes straight from the header into its content. Each page's first section heading is its H1 (one per page). The 404 / 500 pages show a short message with buttons instead.
- [x] White / grey section alternation like the landing page on every page (25 of 31 pages had neighbouring sections in the same colour). It is now automatic: the first section is white, then they alternate, so new pages follow the pattern by themselves.
- [x] Phone header is one row (73 px instead of 120 px): on phones "Support Desk" and "Contact Us" sit at the bottom of the ☰ menu, under Career. Tablets and desktops keep them in the header.
- [x] Tablet header fixed: the ☰ menu is now used up to 1,100 px (the full menu needs ~1,020 px), so pages no longer scroll sideways on iPads and small laptops; on tablets the ☰ button sits at the right edge of a single-row header.

**29 Oct 2026 — development items done without needing input**

- [x] **Forms protected**: the server checks every submission (required fields, email and phone format, length limits, dropdown values), a hidden spam-trap field catches bots, each visitor can send 5 forms per 10 minutes, and oversized requests are refused.
- [x] **Form emails built** (switched on by the server settings, see section 1).
- [x] **Test data removed**: `data/submissions.json` emptied (it held 170 test entries and nothing real); the tests now use a temporary file.
- [x] **Forms easier to use**: phone fields open the number keypad, the portfolio field opens the web-address keyboard, name / email / phone support browser autofill; a "Sending…" state blocks double submits; errors appear under each field in red; the result shows inside the form without reloading; focus ring is one colour (navy).
- [x] **Form messages can't be faked**: only built-in messages are shown, never text from the web address.
- [x] **Internship applicants** return to the internship form after applying (without JavaScript), not to `/career`.
- [x] **Contact page on phones**: a "Send Us a Message" button at the top jumps to the form; links to a section now stop below the sticky header.
- [x] **Footer**: taller, better-spaced links on phones (41 px); "Clients & Testimonials" now reads "Customers"; the Services column lists all 12 services with their menu names.
- [x] **Keyboard**: case-study filter buttons show a focus outline and announce which filter is on.
- [x] **Phone menu icon** switches between ☰ and × icons instead of turning into text.
- [x] **HTML sitemap** (`/sitemap`) built from the menu: all services, products, every case study, company and career pages — new pages appear by themselves.
- [x] **SEO technical fixes**: trailing-slash addresses redirect; 404 / 500 pages are "noindex" with no canonical; structured data fixed (no "&amp;amp;", PNG logo, province and postal code, both phone numbers); case-study titles shortened to ~60 characters ("Treet Corporation OMS & Oracle EBS Case Study - OraDigitals") and long descriptions trimmed; `sitemap.xml` shows real last-changed dates instead of today; article structured data on case studies.
- [x] **Share pictures**: a branded 1200 × 630 picture for the site and one for each case study and product (made with `npm run images`), replacing the AI office photo.
- [x] **Phone home-screen icon**, app icons, web manifest and header colour for phone browsers.
- [x] **Services ↔ case studies linked**: 10 service pages show their related case studies; each case study lists "Services Used in This Project" with links. Link text names the client ("Read the Treet Corporation case study").
- [x] **Speed**: photos compressed (office 896 → 204 KB, team 799 → 174 KB, internship 831 → 180 KB, same size and look); unused images removed (hero-illustration.png 742 KB, investmenter-logo.png); pages and CSS sent gzip-compressed; images, CSS and fonts cached by browsers for a week in production (the stylesheet address changes when it is edited, so updates still show at once); unused handwriting font and unused Inter weight dropped.
- [x] **Security**: standard security headers on every response (Content Security Policy, no MIME sniffing, no framing by other sites, HTTPS-only for this domain, server software hidden); dependency security updates applied (0 known vulnerabilities).
- [x] **Housekeeping**: `archive/` (218 MB, old Next.js build) left out of git but kept on disk; `scratch/` left out of git; README, QUICKSTART, PROJECT_SUMMARY, DEPLOYMENT and the pre-deployment checklist rewritten for the current site; unused `list` component and leftover language-cleanup script removed.
