import { env } from 'cloudflare:workers';
import { getChatGPTUser } from '../app/chatgpt-auth';
import { defaultSettings } from './catalog';
export const database = () => env.DB;
export async function adminAllowed(){const {currentActor,can}=await import('./auth');return can(await currentActor(),'settings');}
export async function readSettings() { const rows = await database().prepare('SELECT key,value FROM settings').all(); const result: any = { ...defaultSettings }; for (const row of rows.results as any[]) {
    try {
        result[row.key] = JSON.parse(row.value);
    }
    catch { }
} return result; }
export async function relayCRM(row: any) { const data = typeof row.data === 'string' ? JSON.parse(row.data) : row.data; try {
    const payload = { pageKey: 'lp_2d8d0cf0ff45a37aff20a16544f76e036d722ebc13223fd5', renderedAt: data.renderedAt, website: '', name: row.name, phone: row.phone, email: row.email || undefined, budget: row.budget || undefined, bhk: data.configuration || undefined, message: JSON.stringify({ category: row.category, service: row.service, location: row.location, ...data }), utm: data.utm };
    const response = await fetch('https://www.clientscaleiq.com/api/landing/leads', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload), signal: AbortSignal.timeout(12000) });
    if (!response.ok)
        throw new Error(`CRM returned HTTP ${response.status}`);
    await database().prepare("UPDATE enquiries SET crm_status='accepted',crm_error='' WHERE id=?").bind(row.id).run();
    return { accepted: true };
}
catch (error) {
    const message = error instanceof Error ? error.message : 'CRM connection failed';
    await database().prepare("UPDATE enquiries SET crm_status='retry',crm_error=? WHERE id=?").bind(message, row.id).run();
    return { accepted: false };
} }
