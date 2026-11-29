# Vasai Realtors SEO

Updated 30 November 2026 (Asia/Kolkata). This PR changes canonical, Open Graph, and sitemap URLs to https://vasairealtors.clientscaleiq.com. The ChatGPT Sites URL remains available as the current hosted origin; DNS and Worker routing are separate and are not changed by this PR. OpenSEO research and crawl observations are recorded below. Google indexing and actual organic traffic remain unverified.

## Page intent

These are editorial target phrases based on the existing services, not measured search-volume or ranking claims.

| Page | Primary intent |
| --- | --- |
| / | Real estate agent in Vasai West |
| /properties | Property for sale and rent in Vasai, Nalasopara and Virar |
| /new-projects | New property projects in Vasai–Virar |
| /services/buying-selling | Buy, sell and resale property in Vasai–Virar |
| /services/rental-services | Residential and commercial rental assistance |
| /services/new-projects | New project consultation and site visits |
| /services/home-loan | Home loan coordination in Vasai–Virar |
| /services/interiors | Interior and renovation assistance |
| /services/documentation | Property documentation coordination |
| /emi-calculator | Home loan EMI and property calculators |
| /about | Vasai Realtors team and service coverage |
| /contact-card | Vasai Realtors phone, email and contact details |

## Implemented

- Unique titles/descriptions and matching social previews for all 16 public pages.
- Self-referencing canonical URLs; filter queries consolidate to their base listing page.
- Connected business, website, webpage, service, breadcrumb and listing structured data.
- Published property information supplied in initial server rendering through explicit public projections.
- Dynamic sitemap with published/available listings and real modification dates.
- Crawl access for public images under /api/media/; management/API/QR exclusions.
- JSON-LD escapes HTML delimiters. Private property contacts and internal settings stay out of page props.
- Existing visual design, business contacts and enquiry behavior retained.

## Remaining work

| Priority | Action | Completion evidence |
| --- | --- | --- |
| High | Verify the chosen public origin in Google Search Console, submit /sitemap.xml, and inspect home plus key service URLs. | Verified property, accepted sitemap and URL Inspection output. Submission is not proof of indexing. |
| High | Decide how the older clientscaleiq.com website and this newly public version coexist. Any migration needs a separate reviewed URL/redirect plan. | Approved primary-domain decision and tested redirects where appropriate. |
| High | Street address, postcode and daily hours verified from the supplied Google Maps profile and implemented. Business registration details remain owner-supplied and unverified. | Owner-confirmed details matching visible site content and listing. No directory information was copied as verified fact. |
| High | Add real, approved inventory with original photographs, useful location/transport details, specifications, applicable registration information and current availability. | Substantial public detail pages in the sitemap; no synthetic listings. |
| Medium | Initial OpenSEO India keyword and live SERP research completed. Choose additional location pages only when distinct verified inventory and useful original content justify them. | Dated query research and an intent map; avoid near-identical location pages. |
| Medium | Test deployed pages in PageSpeed Insights and Google's Rich Results Test; address measured mobile performance and eligible schema issues. | Dated public test reports. No Core Web Vitals score or Google rich-result validation has been claimed. |
| Medium | Configure GA4 with the owner's measurement ID and verify property enquiries, phone and WhatsApp events. | Realtime/DebugView observations and agreed conversion definitions. No ID was fabricated. |
| Medium | Align the Google Business Profile website URL and maintain accurate services, photos and genuine review responses. | Owner-authorized profile edits; use genuine reviews only. |
| Ongoing | Monitor Search Console queries, impressions, clicks, index coverage and live availability monthly. Improve pages using observed demand. | Monthly dated comparison and prioritized changes. |
| Ongoing | Earn relevant local citations/links through accurate business profiles and real partnerships. | Verified listings and relevant referring pages; no bulk link purchasing or unrequested outreach. |

## Operational notes

The user authorized public access for this Sites website. Publishing does not submit it to Google or guarantee rankings. Management pages still require an authorized signed-in account; robots rules are not authorization. The owner-supplied Google Maps profile was verified on 27 November 2026. The visible site, contact card and business schema now include the full address, coordinates and daily 09:00–21:00 opening hours. No self-serving AggregateRating markup is added.

Canonical origin is centralized in lib/seo.ts. Moving to another domain requires a coordinated update to that origin, existing hardcoded integration links/configuration and redirect planning; changing DNS alone is insufficient. No external hostname, repository deployment integration or business profile was changed in this task.


## Verified business profile and initial OpenSEO results

Official profile: https://maps.app.goo.gl/KbFWLrGvZ5gPrCx69

- Address: 1st Floor, 23, Dattani Mall Road, Umelman, Vasai West, Vasai-Virar, Maharashtra 401202, India.
- Phone: +91 77740 12351. Hours: daily, 9 AM–9 PM IST.
- Coordinate: 19.3594181, 72.8125437.
- Place ID: ChIJf1GX44Ov5zsRcq12woWWtxA; CID: 1204596926582271346, returned by OpenSEO's local search.
- The canonical URL target is https://vasairealtors.clientscaleiq.com. This repository change does not reroute or redirect the existing production hostname.
- The business schema and visible contact sections now use these verified details. A new /contact page, visible breadcrumbs, six original service guides and service FAQs are implemented.
- A targeted settings migration updates the confirmed Maps URL and Place ID, preserving unrelated settings and customer data.

OpenSEO project: https://app.openseo.so/p/0467555b-fa56-4169-8f20-05d87412d57a

The first OpenSEO crawl completed on 26 November UTC / 27 November IST: 18 URLs, all returned HTTP 200 and one H1. It reported no critical or warning issues, and 11 informational issues: 6 heading-order cases, 2 long titles and 3 intended filter canonicals. The new revision corrects the heading hierarchy and shortens the two titles. Filter URLs continue to declare /properties as their preferred version. A separate Python HTTP client was blocked with Cloudflare 1010; OpenSEO's successful crawl means that response is not evidence of a universal crawler block. Googlebot indexing still requires Search Console verification.

### Research shortlist

Provider-estimated monthly searches, India/English; retrieved 27 November 2026 IST. These are national estimates for location-specific phrases, not measured Vasai-only search counts, visits or lead forecasts. Keyword difficulty of 0 is a provider score, not proof that ranking is easy. Unknown values are not zero. Do not sum close variants.

| Keyword | Est. India searches/month | Difficulty | Intended destination |
| --- | ---: | ---: | --- |
| flats for rent in vasai west | 320 | 0 | /properties, with real rental inventory; /services/rental-services for assistance |
| flats for rent in virar | 320 | 0 | /properties, when real Virar rentals are published |
| property in vasai west | 170 | 0 | /properties |
| 1 bhk flat in vasai east | 70 | 46 | Matching published listing/detail pages |
| flats for sale in vasai west | 50 | 0 | /properties and real sale listing/detail pages |
| property brokers in vasai west | 10 | unknown | / and /services/buying-selling |
| commercial property for rent in vasai west | unknown | unknown | /properties when matching commercial stock exists |

A local Maps check for “real estate agent Vasai West”, mobile/English at the office coordinate, zoom 14, returned Vasai Realtors first among 20 rows, rated 5.0 from 11 reviews. This is a single near-office snapshot, not a citywide ranking or trend. The same result set included Star Real Estate Consultancy (162 reviews) and SARA property (17 reviews). No grid or across-area coverage claim is made.

The live India/English organic checks for “flats for rent in vasai west” and “property in vasai west” returned property portals and inventory pages. The requested Sites domain was not observed in the first-20-depth samples. No rank, traffic decline or penalty is inferred from this one snapshot. Prioritize real approved inventory and helpful property details over thin duplicate locality pages.

Google Search Console and GA4 still need creation, as confirmed by the user. OpenSEO is connected; its Google integration currently has no Google account/properties. The Places API key is also absent. Do not label Google indexing, analytics or live review sync complete.
