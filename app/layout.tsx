import type { Metadata } from 'next';
import { env } from 'cloudflare:workers';
import { business } from '../lib/business';
import { defaultSettings } from '../lib/catalog';
import { absoluteURL, businessId, jsonLD, siteOrigin } from '../lib/seo';
import ClientScaleChat from '../components/ClientScaleChat';
import './globals.css';
export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: { default: 'Vasai Realtors | Property Assistance in Vasai–Virar', template: '%s | Vasai Realtors' },
  description: 'Buy, sell and rent residential and commercial property across Vasai, Nalasopara and Virar with local assistance from Vasai Realtors.',
  icons: { icon: '/images/logo.webp' },
};
const schema = {
  '@context': 'https://schema.org', '@graph': [
    { '@type': 'RealEstateAgent', '@id': businessId, name: 'Vasai Realtors', url: absoluteURL('/'), logo: absoluteURL('/images/logo.webp'), image: absoluteURL('/images/residential.webp'), telephone: defaultSettings.phone, email: defaultSettings.email, address: { '@type': 'PostalAddress', streetAddress: business.streetAddress, addressLocality: business.locality, addressRegion: business.region, postalCode: business.postalCode, addressCountry: business.country }, areaServed: ['Vasai', 'Nalasopara', 'Virar'], hasMap: business.mapsURL, geo: { '@type': 'GeoCoordinates', latitude: business.latitude, longitude: business.longitude }, openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '09:00', closes: '21:00' }, sameAs: [defaultSettings.instagram, defaultSettings.facebook, defaultSettings.youtube, defaultSettings.linkedin] },
    { '@type': 'WebSite', '@id': `${siteOrigin}/#website`, name: 'Vasai Realtors', url: absoluteURL('/'), inLanguage: 'en-IN', publisher: { '@id': businessId } },
  ],
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en-IN"><body>{children}<ClientScaleChat siteKey={env.CLIENTSCALE_PUBLIC_SITE_KEY}/><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLD(schema) }}/></body></html>;
}
