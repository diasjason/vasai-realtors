import { env } from 'cloudflare:workers';
export async function GET(_: Request, { params }: {
    params: Promise<{
        key: string;
    }>;
}) { const { key } = await params; if (!/^[a-f0-9-]+\.(jpg|png|webp|pdf)$/.test(key))
    return new Response('Not found', { status: 404 }); const object = await env.BUCKET.get(key); if (!object)
    return new Response('Not found', { status: 404 }); return new Response(object.body, { headers: { 'Content-Type': object.httpMetadata?.contentType || 'application/octet-stream', 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'public,max-age=31536000,immutable', ...(key.endsWith('.pdf') ? { 'Content-Disposition': 'inline; filename="property-brochure.pdf"','Content-Security-Policy':"sandbox; default-src 'none';" } : {}) } }); }
