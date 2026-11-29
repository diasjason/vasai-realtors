import {currentActor,auditStatement} from '../../../lib/auth';
import { database, adminAllowed, readSettings, relayCRM } from '../../../lib/server';
import { env } from 'cloudflare:workers';
import { googleUrl, validateManualReviews, suppliedGoogleSearchUrl } from '../../../lib/google-reviews';
import { pipeline, locations } from '../../../lib/catalog';
export async function GET() { if (!await adminAllowed())
    return Response.json({ error: 'Admin access requires a signed-in account listed in ADMIN_EMAILS. Configure this Site runtime variable to enable management.' }, { status: 403 }); try {
    const db = database();
    const [inventory, enquiries, daily, events, sources, pages] = await Promise.all([db.prepare('SELECT * FROM inventory ORDER BY updated_at DESC').all(), db.prepare('SELECT * FROM enquiries ORDER BY created_at DESC LIMIT 1000').all(), db.prepare("SELECT substr(created_at,1,10) AS day,COUNT(*) AS views,COUNT(DISTINCT session) AS visitors FROM events WHERE event='page_view' AND created_at>? GROUP BY day ORDER BY day").bind(new Date(Date.now() - 30 * 86400000).toISOString()).all(), db.prepare('SELECT event,COUNT(*) AS count FROM events GROUP BY event').all(), db.prepare("SELECT source,COUNT(*) AS count FROM events WHERE event='page_view' GROUP BY source ORDER BY count DESC").all(), db.prepare("SELECT path,COUNT(*) AS count FROM events WHERE event='page_view' GROUP BY path ORDER BY count DESC LIMIT 10").all()]);
    return Response.json({ inventory: inventory.results.map((r: any) => ({ ...r, images: JSON.parse(r.images), details: JSON.parse(r.details) })), enquiries: enquiries.results.map((r: any) => ({ ...r, data: JSON.parse(r.data) })), daily: daily.results, events: events.results, sources: sources.results, pages: pages.results, settings: await readSettings(), reviewIntegration: { apiKeyConfigured: !!(env as any).GOOGLE_PLACES_API_KEY, provider: 'Google Places API (New)' } }, { headers: { 'Cache-Control': 'private,no-store' } });
}
catch {
    return Response.json({ error: 'Management data is currently unavailable.' }, { status: 503 });
} }
export async function POST(request: Request) { if (!await adminAllowed())
    return Response.json({ error: 'Admin authorization required.' }, { status: 403 }); const origin = request.headers.get('origin'); if (!origin || origin !== new URL(request.url).origin)
    return Response.json({ error: 'Invalid origin' }, { status: 403 }); try {
    const b = await request.json() as any;
    const db = database();
    if (['saveListing','deleteListing'].includes(b.action)) return Response.json({error:'Use the Properties workspace to save, approve or archive records.'},{status:409});
    if (b.action === 'updateEnquiry') {
        if (!pipeline.includes(b.status))
            return Response.json({ error: 'Invalid status' }, { status: 400 });
        await db.prepare('UPDATE enquiries SET status=? WHERE id=?').bind(b.status, b.id).run();
        return Response.json({ ok: true });
    }
    if (b.action === 'retryCRM') {
        const row = await db.prepare('SELECT * FROM enquiries WHERE id=?').bind(b.id).first() as any;
        if (!row)
            return Response.json({ error: 'Enquiry not found' }, { status: 404 });
        if (row.crm_status === 'accepted')
            return Response.json({ ok: true });
        return Response.json(await relayCRM(row));
    }
    if (b.action === 'saveManualReviews') {
        if(b.confirmed!==true)return Response.json({error:'Confirm these are genuine, unchanged reviews from the official Vasai Realtors Google profile.'},{status:400});
        let reviews;try{reviews=validateManualReviews(b.reviews)}catch(error){return Response.json({error:error instanceof Error?error.message:'Invalid reviews.'},{status:400})}
        const value={reviews,updatedAt:new Date().toISOString()};
        await db.batch([db.prepare('INSERT INTO settings(key,value) VALUES(?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value').bind('manualGoogleReviews',JSON.stringify(value)),auditStatement((await currentActor())!,'manual_reviews_updated','settings',{count:reviews.length})]);
        return Response.json({ok:true});
    }
    if (b.action === 'saveSettings') {
        const allowed = ['googleBusinessProfileUrl', 'googleReviewSubmissionUrl', 'googlePlaceId', 'googleProfileConfirmed', 'popupEnabled', 'popupDelay', 'popupFrequency', 'heroTitle', 'heroDescription', 'instagram', 'facebook', 'youtube', 'linkedin', 'brokerBuy', 'brokerSell', 'brokerRent'];
        const reviewSettings = b.settings;
        for (const key of ['googleBusinessProfileUrl','googleReviewSubmissionUrl']) {
            if (reviewSettings[key] && !googleUrl(reviewSettings[key])) return Response.json({error:'Use the actual HTTPS Google Business Profile or Google review link.'},{status:400});
        }
        if (reviewSettings.googlePlaceId && !/^[a-zA-Z0-9_-]{4,256}$/.test(String(reviewSettings.googlePlaceId).trim())) return Response.json({error:'Please enter a valid Google Place ID.'},{status:400});
        if (((reviewSettings.googleBusinessProfileUrl && reviewSettings.googleBusinessProfileUrl!==suppliedGoogleSearchUrl) || reviewSettings.googleReviewSubmissionUrl || reviewSettings.googlePlaceId) && reviewSettings.googleProfileConfirmed !== true) return Response.json({error:'Confirm that the Google links and Place ID belong to Vasai Realtors.'},{status:400});
        const statements = [];
        for (const key of allowed) {
            if (b.settings[key] === undefined)
                continue;
            let value = b.settings[key];
            if (key === 'googleProfileConfirmed') value = value === true;
            if (key === 'googlePlaceId') value = String(value).trim();
            if (key === 'popupDelay')
                value = Math.max(5, Math.min(120, Number(value) || 5));
            if (key === 'popupEnabled')
                value = !!value;
            if (key === 'popupFrequency' && !['session', 'day'].includes(value))
                continue;
            if (['instagram', 'facebook', 'youtube', 'linkedin'].includes(key) && value && !/^https:\/\//.test(value))
                continue;
            if (key.startsWith('broker'))
                value = Math.max(0, Math.min(100, Number(value) || 0));
            statements.push(db.prepare('INSERT INTO settings(key,value) VALUES(?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value').bind(key, JSON.stringify(value)));
        }
        if (statements.length)
            await db.batch([...statements,auditStatement((await currentActor())!,'website_settings_updated','settings',{keys:allowed.filter(k=>b.settings[k]!==undefined)})]);
        return Response.json({ ok: true });
    }
    return Response.json({ error: 'Unknown operation' }, { status: 400 });
}
catch {
    return Response.json({ error: 'Unable to save. Check required fields and ensure the URL slug is unique.' }, { status: 400 });
} }
