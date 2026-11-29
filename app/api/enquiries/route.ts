import {customerStatements,consentStatement} from '../../../lib/crm';
import { env } from 'cloudflare:workers';
import { database, relayCRM } from '../../../lib/server';
import { enquiryInterests, enquiryLocations, enquiryConfigurations, purchaseBudgets, rentalBudgets, isRentalCategory } from '../../../lib/enquiry';
import { categories } from '../../../lib/catalog';
export async function POST(request: Request) {
    const multipart = request.headers.get('content-type')?.includes('multipart/form-data');
    if (!multipart && !request.headers.get('content-type')?.includes('application/json'))
        return Response.json({ error: 'Unsupported request' }, { status: 415 });
    const origin = request.headers.get('origin');
    if (origin && origin !== new URL(request.url).origin)
        return Response.json({ error: 'Invalid origin' }, { status: 403 });
    try {
        const form = multipart ? await request.formData() : null;
        const body = form ? JSON.parse(String(form.get('payload') || '{}')) : await request.json() as any;
        if (body.formVariant === 'master' || body.formVariant === 'homepage') {
            const interest = enquiryInterests.find(item => item.label === body.interestedIn);
            if (!interest || !enquiryLocations.includes(body.location) || !enquiryConfigurations.includes(body.configuration) || !(isRentalCategory(interest.category) ? rentalBudgets : purchaseBudgets).includes(body.budget))
                return Response.json({ error: 'Please select your requirement, location, configuration and budget.' }, { status: 400 });
            body.category = interest.category;
            body.service = String(body.service || interest.label).slice(0, 200);
        }
        const files = form?.getAll('propertyImages').filter((f): f is File => f instanceof File && f.size > 0) || [];
        if (files.length > 5 || files.some(f => f.size > 5 * 1024 * 1024 || !['image/jpeg', 'image/png', 'image/webp'].includes(f.type)))
            return Response.json({ error: 'Choose up to 5 JPG, PNG or WebP images, no larger than 5 MB each.' }, { status: 400 });
        const name = String(body.name || '').trim();
        const phone = String(body.phone || '').replace(/\D/g, '').replace(/^91(?=\d{10}$)/, '');
        if (!name || name.length > 100 || !/^[6-9]\d{9}$/.test(phone) || !categories.includes(body.category) || body.consent !== true || String(body.website || '') || !Number.isFinite(body.renderedAt) || Date.now() - body.renderedAt < 1500)
            return Response.json({ error: 'Please enter your name, a valid Indian mobile number, category and contact consent.' }, { status: 400 });
        if (body.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email))
            return Response.json({ error: 'Please enter a valid email.' }, { status: 400 });
        if (JSON.stringify(body).length > 30000)
            return Response.json({ error: 'Your enquiry is too long.' }, { status: 400 });
        const requestId = String(body.requestId || '');
        if (!/^[\da-f-]{36}$/i.test(requestId))
            return Response.json({ error: 'Please refresh and retry.' }, { status: 400 });
        const prior = await database().prepare('SELECT id,crm_status FROM enquiries WHERE request_id=?').bind(requestId).first() as any;
        if (prior)
            return Response.json({ id: prior.id, crmAccepted: prior.crm_status === 'accepted', saved: true });
        const recent = await database().prepare("SELECT COUNT(*) AS count FROM enquiries WHERE phone=? AND created_at>?").bind(phone, new Date(Date.now() - 600000).toISOString()).first() as any;
        if (recent.count >= 5)
            return Response.json({ error: 'Too many requests. Please call us for assistance.' }, { status: 429 });
        const id = crypto.randomUUID();
        const attachments = [];
        for (const file of files) {
            const bytes = await file.arrayBuffer();
            const b = new Uint8Array(bytes);
            const valid = file.type === 'image/jpeg' ? b[0] === 255 && b[1] === 216 : file.type === 'image/png' ? b[0] === 137 && b[1] === 80 : String.fromCharCode(...b.slice(0, 4)) === 'RIFF' && String.fromCharCode(...b.slice(8, 12)) === 'WEBP';
            if (!valid)
                return Response.json({ error: 'An attached image has an invalid file format.' }, { status: 400 });
            const ext = file.type === 'image/jpeg' ? 'jpg' : file.type === 'image/png' ? 'png' : 'webp';
            const key = crypto.randomUUID() + '.' + ext;
            await env.BUCKET.put('private/' + key, bytes, { httpMetadata: { contentType: file.type } });
            attachments.push('/api/attachments/' + key);
        }
        const enquiredAt = new Date().toISOString();
        const data = { ...body, phone: undefined, name: undefined, email: undefined, attachments, enquiredAt };
        await database().batch([...customerStatements({name,phone,email:String(body.email||''),now:enquiredAt}),database().prepare('INSERT INTO enquiries(id,request_id,name,phone,email,category,service,location,budget,data,customer_id,created_at) VALUES(?,?,?,?,?,?,?,?,?,?,(SELECT id FROM customers WHERE phone=?),?)').bind(id,requestId,name,phone,String(body.email||''),body.category,String(body.service||''),String(body.location||''),String(body.budget||''),JSON.stringify(data),phone,enquiredAt),consentStatement(phone,id,String(body.source||'/').slice(0,200),enquiredAt),database().prepare('INSERT INTO notifications(id,recipient,title,entity_id,created_at) VALUES(?,?,?,?,?)').bind(crypto.randomUUID(),'administrators','New property enquiry',id,enquiredAt),database().prepare('INSERT INTO events(id,event,path,session,source,created_at) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),'enquiry_submitted',String(body.source||'/').slice(0,200),'enquiry-'+id,String(body.utm?.utm_source||'Enquiry form').slice(0,100),enquiredAt)]);
        const crm = await relayCRM({ id, name, phone, email: body.email, category: body.category, service: body.service, location: body.location, budget: body.budget, data });
        return Response.json({ id, saved: true, crmAccepted: crm.accepted });
    }
    catch {
        return Response.json({ error: 'Your enquiry could not be confirmed. Your entries are kept here; please retry or contact us directly.' }, { status: 503 });
    }
}
