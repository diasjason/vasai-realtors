import { env } from 'cloudflare:workers';
import { adminAllowed } from '../../../../lib/server';
export async function GET(_: Request, { params }: {
    params: Promise<{
        key: string;
    }>;
}) { if (!await adminAllowed())
    return new Response('Admin authorization required', { status: 403 }); const { key } = await params; if (!/^[a-f0-9-]+\.(jpg|png|webp)$/.test(key))
    return new Response('Not found', { status: 404 }); const object = await env.BUCKET.get('private/' + key); if (!object)
    return new Response('Not found', { status: 404 }); return new Response(object.body, { headers: { 'Content-Type': object.httpMetadata?.contentType || 'application/octet-stream', 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'private,no-store' } }); }
