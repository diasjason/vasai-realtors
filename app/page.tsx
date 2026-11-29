import Website from '../components/Website';
import { readPublicCatalog } from '../lib/public-catalog';
import { jsonLD, pageMetadata, pageStructuredData } from '../lib/seo';
export const dynamic = 'force-dynamic';
export const metadata = pageMetadata('/');
export default async function Page() {
  const catalog = await readPublicCatalog().catch(() => undefined);
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLD(pageStructuredData('/')) }}/><Website path="/" initialCatalog={catalog}/></>;
}
