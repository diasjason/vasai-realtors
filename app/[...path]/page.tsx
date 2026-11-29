import { notFound } from 'next/navigation';
import Website from '../../components/Website';
import { getPublishedListing } from '../../lib/properties-server';
import { readPublicCatalog } from '../../lib/public-catalog';
import { jsonLD, pageMetadata, pageSEO, pageStructuredData } from '../../lib/seo';
type PageProps = { params: Promise<{ path: string[] }> };
export const dynamic = 'force-dynamic';
async function resolvePage(params: PageProps['params']) {
  const { path } = await params;
  const route = '/' + path.join('/');
  if (path.length === 2 && ['properties', 'projects'].includes(path[0])) {
    const listing = await getPublishedListing(path[1], path[0] === 'projects' ? 'project' : 'property');
    if (!listing) notFound();
    return { route, listing };
  }
  if (!pageSEO[route]) notFound();
  return { route, listing: undefined };
}
export async function generateMetadata({ params }: PageProps) {
  const { route, listing } = await resolvePage(params);
  return pageMetadata(route, listing);
}
export default async function Page({ params }: PageProps) {
  const { route, listing } = await resolvePage(params);
  const catalog = await readPublicCatalog().catch(() => undefined);
  const initialCatalog = listing ? { settings: catalog?.settings || {}, inventory: [listing, ...(catalog?.inventory || []).filter(item => item.id !== listing.id)] } : catalog;
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLD(pageStructuredData(route, listing)) }}/><Website path={route} initialCatalog={initialCatalog}/></>;
}
