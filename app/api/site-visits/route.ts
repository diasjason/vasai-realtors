import {database,relayCRM} from '../../../lib/server';
import {customerStatements,consentStatement} from '../../../lib/crm';
import {sameOrigin,requestJSON,problem,requireActor,can,auditStatement,privateHeaders} from '../../../lib/auth';
import {mobileNumber,publicInventoryWhere,visitTimes} from '../../../lib/platform';
export async function POST(request:Request){try{sameOrigin(request);const body=await requestJSON(request,15000),db=database(),now=new Date().toISOString();
  if(body.action==='updateVisit'){
    const actor=await requireActor('crm');const row=await db.prepare('SELECT * FROM site_visits WHERE id=?').bind(body.id).first() as any;
    if(!row||!can(actor,'export')&&row.assigned_to!==actor.id)throw new Response('Visit access denied',{status:403});
    if(!['Confirmed','Rescheduled','Cancelled','Completed'].includes(body.status))throw Error('Choose a valid appointment status.');
    const assigned=body.assignedTo||row.assigned_to;if(!can(actor,'export')&&assigned!==actor.id)throw new Response('Only administrators assign staff',{status:403});
    if(['Confirmed','Rescheduled','Completed'].includes(body.status)&&!assigned)throw Error('Assign staff before confirming or completing a visit.');
    if(assigned&&assigned!==actor.id&&!await db.prepare('SELECT id FROM staff WHERE id=? AND active=1').bind(assigned).first())throw Error('Choose active staff.');
    let times={startAt:row.start_at,endAt:row.end_at,slots:[0,15,30,45].map(n=>new Date(Date.parse(row.start_at)+n*60000).toISOString())};
    if(['Confirmed','Rescheduled'].includes(body.status))times=visitTimes(body.startAt||row.start_at);
    if(String(body.feedback||'').length>5000)throw Error('Visit feedback must be under 5,000 characters.');
    const statements=[db.prepare('DELETE FROM visit_slots WHERE visit_id=?').bind(row.id),db.prepare('UPDATE site_visits SET assigned_to=?,start_at=?,end_at=?,status=?,feedback=?,updated_at=? WHERE id=?').bind(assigned||null,times.startAt,times.endAt,body.status,String(body.feedback||''),now,row.id)];
    if(['Confirmed','Rescheduled'].includes(body.status))for(const slot of times.slots)statements.push(db.prepare('INSERT INTO visit_slots(key,visit_id,staff_id,start_at) VALUES(?,?,?,?)').bind(assigned+'|'+slot,row.id,assigned,slot));
    if(row.lead_id)statements.push(db.prepare('UPDATE enquiries SET assigned_to=COALESCE(assigned_to,?),status=? WHERE id=?').bind(assigned||null,body.status==='Completed'?'Site Visit Completed':body.status==='Cancelled'?'Follow-up':'Site Visit Scheduled',row.lead_id));
    if(row.lead_id&&String(body.feedback||'').trim())statements.push(db.prepare('INSERT INTO activities(id,lead_id,type,note,actor,created_at) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),row.lead_id,'Visit feedback',body.feedback,actor.email,now));
    statements.push(auditStatement(actor,'visit_'+body.status.toLowerCase(),row.id));
    try{await db.batch(statements)}catch(error){if(/unique|constraint/i.test(String(error)))return Response.json({error:'This staff member already has an overlapping visit. Choose another time or staff member.'},{status:409});throw error}
    return Response.json({ok:true},{headers:privateHeaders});
  }
  const phone=mobileNumber(body.phone),name=String(body.name||'').trim(),requestId=String(body.requestId||'');
  if(!name||name.length>100||!phone||body.consent!==true||!Number.isFinite(body.renderedAt)||Date.now()-body.renderedAt<1500||Date.now()-body.renderedAt>86400000||!/^[\da-f-]{36}$/i.test(requestId)||String(body.website||''))throw Error('Enter your name, a valid Indian mobile number and contact consent.');
  const prior=await db.prepare('SELECT id FROM site_visits WHERE request_id=?').bind(requestId).first() as any;if(prior)return Response.json({id:prior.id,saved:true,confirmed:false});
  const count=await db.prepare('SELECT COUNT(*) AS count FROM site_visits v JOIN customers c ON c.id=v.customer_id WHERE c.phone=? AND v.created_at>?').bind(phone,new Date(Date.now()-600000).toISOString()).first() as any;if(count.count>=5)return Response.json({error:'Too many requests. Please call the team.'},{status:429});
  const property=await db.prepare(`SELECT * FROM inventory WHERE id=? AND ${publicInventoryWhere}`).bind(body.propertyId).first() as any;if(!property)throw Error('This property is not currently available. Please choose another property.');
  const times=visitTimes(body.startAt),id=crypto.randomUUID(),leadId=crypto.randomUUID(),message=String(body.message||'');if(message.length>5000)throw Error('Your message is too long.');
  const category=property.kind==='project'?'New Project':property.type==='Commercial'?'Commercial Property':property.transaction==='Rent'?'Rental Tenant':'Buyer';
  const data={formVariant:'site_visit',renderedAt:body.renderedAt,consent:true,propertyId:property.id,propertyTitle:property.title,configuration:property.configuration,source:String(body.source||'/properties/'+property.slug).slice(0,200),notes:message,startAt:times.startAt,enquiredAt:now};
  await db.batch([...customerStatements({name,phone,now}),db.prepare('INSERT INTO enquiries(id,request_id,name,phone,category,service,location,budget,data,customer_id,created_at) VALUES(?,?,?,?,?,?,?,?,?,(SELECT id FROM customers WHERE phone=?),?)').bind(leadId,requestId,name,phone,category,'Site visit request',property.location,String(property.price),JSON.stringify(data),phone,now),db.prepare('INSERT INTO site_visits(id,request_id,customer_id,lead_id,property_id,start_at,end_at,message,created_at,updated_at) VALUES(?,?,(SELECT id FROM customers WHERE phone=?),?,?,?,?,?,?,?)').bind(id,requestId,phone,leadId,property.id,times.startAt,times.endAt,message,now,now),consentStatement(phone,leadId,data.source,now),db.prepare('INSERT INTO notifications(id,recipient,title,entity_id,created_at) VALUES(?,?,?,?,?)').bind(crypto.randomUUID(),'administrators','New site visit request',id,now),db.prepare('INSERT INTO events(id,event,path,session,source,created_at) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),'site_visit_booking',data.source,'booking-'+id,'Site visit form',now)]);
  const crm=await relayCRM({id:leadId,name,phone,category,service:'Site visit request',location:property.location,budget:String(property.price),data});return Response.json({id,saved:true,confirmed:false,crmAccepted:crm.accepted});
}catch(error){return problem(error)}}
