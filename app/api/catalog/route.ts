import { readPublicCatalog } from '../../../lib/public-catalog';
export async function GET(){try{return Response.json(await readPublicCatalog(),{headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}})}catch{return Response.json({inventory:[],error:'Inventory is temporarily unavailable. Please contact the team.'},{status:503})}}
