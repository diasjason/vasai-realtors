import type { Metadata } from 'next';
import { services, type Listing } from './catalog';

// Canonical URLs use the approved Vasai Realtors production host. DNS and Worker routing are managed separately.
export const siteOrigin = 'https://vasairealtors.clientscaleiq.com';
export const businessId = `${siteOrigin}/#business`;
export const absoluteURL = (path: string) => new URL(path, siteOrigin).href;
export const jsonLD = (value: unknown) => JSON.stringify(value).replace(/</g, '\\u003c');
export const pageSEO: Record<string, { title: string; description: string; label: string }> = {
  '/': { title: 'Real Estate Agent in Vasai West | Vasai Realtors', description: 'Buy, sell or rent residential and commercial property in Vasai, Nalasopara and Virar. Contact Vasai Realtors for local assistance and site visits.', label: 'Home' },
  '/contact': { title: 'Contact Vasai Realtors in Vasai West', description: 'Visit Vasai Realtors at 1st Floor, 23, Dattani Mall Road, Umelman, Vasai West 401202. Open daily, 9 AM–9 PM. Call +91 77740 12351.', label: 'Contact us' },
  '/about': { title: 'About Our Vasai–Virar Property Team', description: 'Meet Vasai Realtors, your property assistance team in Vasai West. Get support with buying, selling, rentals, site visits and documentation coordination.', label: 'About us' },
  '/properties': { title: 'Property for Sale & Rent in Vasai–Virar', description: 'Explore published residential and commercial properties in Vasai, Nalasopara and Virar. Filter by location, budget and configuration, then arrange a visit.', label: 'Properties' },
  '/new-projects': { title: 'New Property Projects in Vasai–Virar', description: 'Explore published new property projects in Vasai, Nalasopara and Virar. Request current availability, project documents, pricing and site visits.', label: 'New projects' },
  '/services': { title: 'Real Estate Services in Vasai–Virar', description: 'Property buying, selling, rentals, new projects, home loan coordination, interiors and documentation assistance across Vasai, Nalasopara and Virar.', label: 'Services' },
  '/emi-calculator': { title: 'Home Loan EMI & Property Calculators', description: 'Estimate home loan EMIs, down payments, eligibility and rental yield. Plan your Vasai–Virar property enquiry with calculators from Vasai Realtors.', label: 'Property calculators' },
  '/privacy': { title: 'Privacy Policy', description: 'Read how Vasai Realtors collects and handles website enquiries, contact preferences, site visit requests and website activity information.', label: 'Privacy policy' },
  '/terms': { title: 'Terms & Conditions', description: 'Read the terms for Vasai Realtors property information, assistance services, enquiries and indicative property calculators.', label: 'Terms and conditions' },
  '/contact-card': { title: 'Vasai Realtors Digital Business Card', description: 'Call Vasai Realtors on +91 77740 12351 or email vasairealtors18@gmail.com for property assistance in Vasai, Nalasopara and Virar.', label: 'Contact' },
};
const serviceSEO: Record<string, [string, string]> = {
  'buying-selling': ['Buy & Sell Property in Vasai–Virar', 'Buy or sell residential, commercial and resale property in Vasai, Nalasopara and Virar with requirement matching, site visits and transaction coordination.'],
  'rental-services': ['Rental Property Services in Vasai–Virar', 'Find a home, shop or office to rent, or discuss tenant finding for your property in Vasai, Nalasopara and Virar. Share your rental requirements.'],
  'new-projects': ['New Project Assistance in Vasai–Virar', 'Discuss new launches, under-construction and ready-to-move projects in Vasai–Virar. Request current project information, MahaRERA details and a visit.'],
  'home-loan': ['Home Loan Assistance in Vasai–Virar', 'Get assistance coordinating home loan enquiries, documentation and down payment planning with Vasai Realtors. Loan terms are decided by the lender.'],
  interiors: ['Interior & Renovation in Vasai–Virar', 'Discuss interiors, modular kitchens, painting, renovation and home improvement in Vasai–Virar. Share your scope and budget for service coordination.'],
  documentation: ['Property Documentation in Vasai–Virar', 'Coordinate property documentation, agreements, registration and verification with Vasai Realtors. Legal advice must come from a qualified professional.'],
};
for (const service of services) {
  const [title, description] = serviceSEO[service.slug];
  pageSEO[`/services/${service.slug}`] = { title, description, label: service.title };
}
export const publicPagePaths = Object.keys(pageSEO);

export function pageMetadata(path: string, listing?: Listing): Metadata {
  const entry = listing ? {
    title: `${listing.title} | ${listing.location}`,
    description: `${listing.configuration} ${listing.type.toLowerCase()} property ${listing.transaction === 'Rent' ? 'for rent' : 'for sale'} in ${listing.location}. ${listing.description.replace(/\s+/g, ' ').trim()}`.slice(0, 160),
  } : pageSEO[path];
  if (!entry) return { robots: { index: false, follow: false } };
  const title = path === '/' ? entry.title : `${entry.title} | Vasai Realtors`;
  const image = listing?.images[0] || '/images/residential.webp';
  return {
    title: { absolute: title }, description: entry.description,
    alternates: { canonical: absoluteURL(path) },
    openGraph: { type: 'website', locale: 'en_IN', siteName: 'Vasai Realtors', url: absoluteURL(path), title, description: entry.description, images: [{ url: absoluteURL(image), alt: listing?.title || 'Illustrative residential architecture — Vasai Realtors' }] },
    twitter: { card: 'summary_large_image', title, description: entry.description, images: [absoluteURL(image)] },
  };
}

export function pageBreadcrumbs(path: string, listing?: Listing) {
  const service = services.find(item => path === `/services/${item.slug}`);
  const parent = listing ? (listing.kind === 'project' ? '/new-projects' : '/properties') : service ? '/services' : null;
  const crumbs = [{ name: 'Home', path: '/' }];
  if (parent) crumbs.push({ name: pageSEO[parent].label, path: parent });
  if (path !== '/') crumbs.push({ name: listing?.title || pageSEO[path]?.label || 'Property', path });
  return crumbs;
}
export function pageStructuredData(path: string, listing?: Listing) {
  const entry = pageSEO[path];
  const service = services.find(item => path === `/services/${item.slug}`);
  const crumbs = pageBreadcrumbs(path, listing);
  const graph: object[] = [{ '@type': 'WebPage', '@id': `${absoluteURL(path)}#webpage`, url: absoluteURL(path), name: listing?.title || entry?.title, description: listing?.description || entry?.description, inLanguage: 'en-IN', isPartOf: { '@id': `${siteOrigin}/#website` }, about: { '@id': businessId } }];
  if (path !== '/') graph.push({ '@type': 'BreadcrumbList', itemListElement: crumbs.map((crumb, i) => ({ '@type': 'ListItem', position: i + 1, name: crumb.name, item: absoluteURL(crumb.path) })) });
  if (service) graph.push({ '@type': 'Service', '@id': `${absoluteURL(path)}#service`, name: service.title, serviceType: service.title, description: service.description, url: absoluteURL(path), provider: { '@id': businessId }, areaServed: ['Vasai', 'Nalasopara', 'Virar'] });
  if (listing) graph.push({ '@type': 'RealEstateListing', '@id': `${absoluteURL(path)}#listing`, name: listing.title, description: listing.description, datePosted: listing.publishedAt || undefined, dateModified: listing.updatedAt || undefined, image: listing.images.map(absoluteURL), url: absoluteURL(path), identifier: listing.id });
  return { '@context': 'https://schema.org', '@graph': graph };
}
