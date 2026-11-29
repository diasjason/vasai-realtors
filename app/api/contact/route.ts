import { business } from '../../../lib/business';
import { siteOrigin } from '../../../lib/seo';
const escapeVCard = (value: string) => value.replace(/\\/g, '\\\\').replace(/,/g, '\\,').replace(/;/g, '\\;').replace(/\n/g, '\\n');
export async function GET(){const vcf=['BEGIN:VCARD','VERSION:3.0','FN:Vasai Realtors','ORG:Vasai Realtors','TEL;TYPE=WORK,VOICE:+917774012351','EMAIL;TYPE=WORK:vasairealtors18@gmail.com',`ADR;TYPE=WORK:;;${escapeVCard(business.streetAddress)};${escapeVCard(business.locality)};${business.region};${business.postalCode};India`,`URL:${siteOrigin}/`,'END:VCARD'].join('\r\n');return new Response(vcf,{headers:{'Content-Type':'text/vcard; charset=utf-8','Content-Disposition':'attachment; filename="Vasai-Realtors.vcf"','X-Content-Type-Options':'nosniff'}})}
