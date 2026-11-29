import {database} from './server';
import {auditStatement,can,type Actor} from './auth';
import {propertyStatuses,propertyTypes,furnishingOptions,parseJSON,httpsURL,publicInventoryWhere,publicListing} from './platform';
export async function saveProperty(actor:Actor,input:any){
  const db=database();const existing=input.id?await db.prepare('SELECT * FROM inventory WHERE id=?').bind(input.id).first() as any:null;
  if(input.id&&!existing)throw Error('Property not found.');
  const x={...input};x.title=String(x.title||'').trim();x.slug=String(x.slug||'').trim();x.location=String(x.location||'').trim();x.description=String(x.description||'').trim();x.details=x.details||{};x.privateData=x.privateData||{};
  if(!x.title||x.title.length>200||!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(x.slug)||x.slug.length>150||!['Buy','Rent'].includes(x.transaction)||!['Residential','Commercial'].includes(x.type)||!['property','project'].includes(x.kind)||!x.location||x.location.length>100||!Number.isFinite(x.price)||x.price<=0||!Number.isFinite(x.area)||x.area<=0||!x.configuration||!x.description||x.description.length>15000)throw Error('Complete the title, unique URL, transaction, category, location, price, BHK/configuration, carpet area and description.');
  if(!Array.isArray(x.images)||!x.images.length||x.images.length>20||x.images.some((url:any)=>typeof url!=='string'||!(/^\/api\/media\/[\w.-]+$/.test(url)||httpsURL(url))))throw Error('Add 1–20 property photos using secure uploads or authorized HTTPS image URLs.');
  if(!String(x.privateData.contactName||'').trim()||!/^\+?[\d ()-]{10,20}$/.test(String(x.privateData.contactPhone||'')))throw Error('Add the property contact name and phone. These details stay private.');
  if(x.details.propertyType&&!propertyTypes.includes(x.details.propertyType)||x.details.furnishing&&!furnishingOptions.includes(x.details.furnishing))throw Error('Choose a valid property type and furnishing status.');
  for(const [key,value] of Object.entries(x.details)){if(typeof value!=='string'||value.length>3000)throw Error('Property detail values must be text under 3,000 characters.');if(['video','brochure'].includes(key)&&value&&!(/^\/api\/media\/[\w.-]+$/.test(value)||httpsURL(value)))throw Error('Use a secure video or brochure URL.');}
  if(JSON.stringify(x.privateData).length>10000||JSON.stringify(x.details).length>40000)throw Error('Property notes are too long.');
  let status=x.workflowStatus||'Draft';if(!propertyStatuses.includes(status))throw Error('Invalid property status.');
  if(status==='Published'&&(!can(actor,'approve')||x.verified!==true||!String(x.details.verificationSummary||'').trim()))throw Error('An approving administrator must confirm the details, advertising rights, applicable registration information and current availability, with a public verification summary.');
  if(existing&&existing.transaction!==x.transaction)throw Error('The transaction type is fixed to its permanent ID. Archive this record and create a new property if the transaction changes.');
  if(existing?.published_at&&existing.slug!==x.slug)throw Error('A published property URL is permanent. Keep its existing slug.');
  if(existing&&Number(x.revision)!==existing.revision)throw Error('Someone updated this property. Refresh before saving again.');
  let id=existing?.id;
  if(!id){const key=x.transaction==='Rent'?'RENT':'SALE';const sequence=await db.prepare('INSERT INTO property_counters(key,value) VALUES(?,1) ON CONFLICT(key) DO UPDATE SET value=value+1 RETURNING value').bind(key).first() as any;id='VR-'+key+'-'+String(sequence.value).padStart(4,'0');}
  const now=new Date().toISOString(),available=status==='Published'?'Available':status;
  const approvedBy=status==='Published'?actor.email:'',approvedAt=status==='Published'?now:null,publishedAt=existing?.published_at||(status==='Published'?now:null);
  const values=[x.slug,x.kind,x.title,available,x.transaction,x.type,x.location,x.configuration,x.price,x.area,x.description,JSON.stringify(x.images),JSON.stringify(x.details),now,status,x.featured?1:0,approvedBy,approvedAt,publishedAt,JSON.stringify(x.privateData)];
  if(existing){const result=await db.batch([db.prepare('UPDATE inventory SET slug=?,kind=?,title=?,status=?,"transaction"=?,type=?,location=?,configuration=?,price=?,area=?,description=?,images=?,details=?,updated_at=?,workflow_status=?,featured=?,approved_by=?,approved_at=?,published_at=?,private_data=?,revision=revision+1 WHERE id=? AND revision=?').bind(...values,id,existing.revision),auditStatement(actor,'property_updated',id,{from:existing.workflow_status,to:status},true)]);if(!result[0].meta.changes)throw Error('This property changed during save. Refresh before trying again.');}
  else await db.batch([db.prepare('INSERT INTO inventory(slug,kind,title,status,"transaction",type,location,configuration,price,area,description,images,details,updated_at,workflow_status,featured,approved_by,approved_at,published_at,private_data,id,created_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)').bind(...values,id,now),auditStatement(actor,'property_created',id,{status})]);
  return {id};
}
export async function getPublishedListing(slug:string,kind='property'){const row=await database().prepare(`SELECT * FROM inventory WHERE slug=? AND kind=? AND ${publicInventoryWhere}`).bind(slug,kind).first();return row?publicListing(row):null;}
export function adminListing(row:any){return {...row,images:parseJSON(row.images,[]),details:parseJSON(row.details),privateData:parseJSON(row.private_data),workflowStatus:row.workflow_status==='Legacy'?(row.status==='Available'?'Published':row.status):row.workflow_status};}
