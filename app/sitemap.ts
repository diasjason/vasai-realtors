import type { MetadataRoute } from 'next';
import { publicInventoryWhere } from '../lib/platform';
import { database } from '../lib/server';
import { absoluteURL, publicPagePaths } from '../lib/seo';
export const dynamic = 'force-dynamic';
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const rows = await database().prepare(`SELECT kind,slug,updated_at FROM inventory WHERE ${publicInventoryWhere}`).all();
  const listings = rows.results.map((row: any) => ({
    url: absoluteURL((row.kind === 'project' ? '/projects/' : '/properties/') + row.slug),
    ...(row.updated_at && Number.isFinite(Date.parse(row.updated_at)) ? { lastModified: new Date(row.updated_at).toISOString() } : {}),
  }));
  return [...publicPagePaths.map(path => ({ url: absoluteURL(path) })), ...listings];
}
