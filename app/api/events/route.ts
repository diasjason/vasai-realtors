import { database } from '../../../lib/server';
const allowed = ['page_view', 'whatsapp_click', 'phone_click', 'email_click', 'popup_view', 'popup_conversion', 'emi_calculation', 'service_view', 'property_view', 'project_view'];
export async function POST(request: Request) { try {
    const origin = request.headers.get('origin');
    if (origin && origin !== new URL(request.url).origin)
        return new Response(null, { status: 403 });
    const b = await request.json() as any;
    if (!allowed.includes(b.event) || typeof b.session !== 'string' || b.session.length > 40 || typeof b.path !== 'string' || b.path.length > 200)
        return new Response(null, { status: 400 });
    await database().prepare('INSERT INTO events(id,event,path,session,source,created_at) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(), b.event, b.path.split('?')[0], b.session, String(b.source || 'Direct').slice(0, 100), new Date().toISOString()).run();
    return new Response(null, { status: 204 });
}
catch {
    return new Response(null, { status: 503 });
} }
