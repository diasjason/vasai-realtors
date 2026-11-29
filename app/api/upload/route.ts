import { env } from 'cloudflare:workers';
import { currentActor,can } from '../../../lib/auth';
export async function POST(request: Request) { if (!can(await currentActor(),'upload'))
    return Response.json({ error: 'Admin authorization required' }, { status: 403 }); if (request.headers.get('origin') !== new URL(request.url).origin)
    return Response.json({ error: 'Invalid origin' }, { status: 403 }); try {
    const form = await request.formData();
    const file = form.get('file') as File;
    if (!file || !file.size || file.size > 8 * 1024 * 1024 || !['image/jpeg', 'image/png', 'image/webp', 'application/pdf'].includes(file.type))
        return Response.json({ error: 'Upload JPG, PNG, WebP or PDF files up to 8 MB.' }, { status: 400 });
    const data = await file.arrayBuffer();
    const bytes = new Uint8Array(data);
    const signature = file.type === 'application/pdf' ? String.fromCharCode(...bytes.slice(0, 5)) === '%PDF-' : file.type === 'image/jpeg' ? bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255 : file.type === 'image/png' ? [137,80,78,71,13,10,26,10].every((byte,index)=>bytes[index]===byte) : String.fromCharCode(...bytes.slice(0, 4)) === 'RIFF' && String.fromCharCode(...bytes.slice(8, 12)) === 'WEBP';
    if (!signature)
        return Response.json({ error: 'File content does not match its format.' }, { status: 400 });
    const extension = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'application/pdf': 'pdf' }[file.type];
    const key = crypto.randomUUID() + '.' + extension;
    await env.BUCKET.put(key, data, { httpMetadata: { contentType: file.type } });
    return Response.json({ url: '/api/media/' + key });
}
catch {
    return Response.json({ error: 'Upload failed. Please retry.' }, { status: 503 });
} }
