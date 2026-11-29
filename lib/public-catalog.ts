import { database, readSettings } from './server';
import { publicInventoryWhere, publicListing, publicSettings } from './platform';

// Keep private inventory contacts and internal settings out of server HTML.
export async function readPublicCatalog() {
  const rows = await database().prepare(`SELECT * FROM inventory WHERE ${publicInventoryWhere} ORDER BY featured DESC,published_at DESC,updated_at DESC`).all();
  return { inventory: rows.results.map(publicListing), settings: publicSettings(await readSettings()) };
}
