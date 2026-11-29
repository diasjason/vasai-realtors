import { business } from './business';
export type GoogleReview = {
  id:string; author:string; authorUrl?:string; photoUrl?:string;
  rating:number; text:string; publishedAt?:string; relativeDate?:string; url?:string;
};
export type GoogleReviewFeed = {
  state:'ready'|'unconfigured'|'unavailable';
  source?:'google-api'|'manual';
  updatedAt?:string;
  reason?:string;
  businessName?:string;
  rating?:number;
  reviewCount?:number;
  reviews:GoogleReview[];
  readUrl?:string;
  writeUrl?:string;
  fetchedAt?:string;
  attributions?:{name:string;url?:string}[];
};
export function googleUrl(value:unknown):string|undefined {
  if(typeof value!=='string'||!value.trim())return;
  try{const url=new URL(value.trim());const host=url.hostname.toLowerCase();
    if(url.protocol!=='https:'||url.username||url.password)return;
    if(host==='google.com'||host.endsWith('.google.com')||host==='google.co.in'||host.endsWith('.google.co.in')||host==='maps.app.goo.gl'||host==='goo.gl'||host==='g.page')return url.href;
  }catch{}
}
function httpsUrl(value:unknown):string|undefined{try{const url=new URL(String(value));if(url.protocol==='https:'&&!url.username&&!url.password)return url.href;}catch{}}
export const suppliedGoogleSearchUrl='https://www.google.com/search?q=vasai+realtors';
export function configuredReviewLinks(settings:any){return {readUrl:(settings.googleProfileConfirmed===true&&googleUrl(settings.googleBusinessProfileUrl))||suppliedGoogleSearchUrl,writeUrl:settings.googleProfileConfirmed===true?googleUrl(settings.googleReviewSubmissionUrl):undefined};}
export function manualReviewFeed(settings:any):GoogleReviewFeed|undefined{
  const saved=settings.manualGoogleReviews;
  if(!saved?.reviews?.length)return;
  try{return {state:'ready',source:'manual',businessName:'Vasai Realtors',reviews:validateManualReviews(saved.reviews),updatedAt:saved.updatedAt,...configuredReviewLinks(settings)};}catch{return;}
}
export function validateManualReviews(value:unknown):GoogleReview[]{
  if(!Array.isArray(value)||value.length>20)throw new Error('Add up to 20 genuine Google reviews.');
  const seen=new Set<string>();
  return value.map((item:any)=>{
    if(!item||typeof item.author!=='string'||!item.author.trim()||item.author.length>150||!Number.isInteger(item.rating)||item.rating<1||item.rating>5||typeof item.text!=='string'||item.text.length>10000||!googleUrl(item.url))throw new Error('Each review needs the actual customer name, rating and a Google source link.');
    if(item.publishedAt&&(!/^\d{4}-\d{2}-\d{2}$/.test(item.publishedAt)||!Number.isFinite(Date.parse(item.publishedAt))||new Date(item.publishedAt).toISOString().slice(0,10)!==item.publishedAt||Date.parse(item.publishedAt)>Date.now()))throw new Error('Use the actual review date, or leave it blank if unavailable.');
    if(item.authorUrl&&!googleUrl(item.authorUrl))throw new Error('Reviewer profiles must use an HTTPS Google link.');
    if(item.photoUrl&&!httpsUrl(item.photoUrl))throw new Error('Profile photos must use an HTTPS public image URL.');
    const fingerprint=[item.author,item.text,item.rating].join('|');if(seen.has(fingerprint))throw new Error('Remove the duplicate review.');seen.add(fingerprint);
    return {id:typeof item.id==='string'&&/^[\w-]{1,100}$/.test(item.id)?item.id:crypto.randomUUID(),author:item.author,rating:item.rating,text:item.text,publishedAt:item.publishedAt||undefined,url:googleUrl(item.url),authorUrl:googleUrl(item.authorUrl),photoUrl:httpsUrl(item.photoUrl)};
  });
}
export function normalizeGoogleReviews(data:any,settings:any):GoogleReviewFeed{
  const links=configuredReviewLinks(settings);
  const name=String(data?.displayName?.text||'');
  const phone=String(data?.internationalPhoneNumber||'').replace(/\D/g,'').slice(-10);
  if(!/vasai\s*realtors/i.test(name)||(phone&&phone!=='7774012351'))return{state:'unavailable',reason:'business_identity_mismatch',reviews:[],...links};
  const reviews:GoogleReview[]=(Array.isArray(data.reviews)?data.reviews:[]).slice(0,5).filter((item:any)=>typeof item?.authorAttribution?.displayName==='string'&&Number.isInteger(item.rating)&&item.rating>=1&&item.rating<=5&&Number.isFinite(Date.parse(item.publishTime))).map((item:any)=>({
    id:item.name||item.googleMapsUri||`${item.authorAttribution.displayName}-${item.publishTime}`,
    author:item.authorAttribution.displayName,
    authorUrl:googleUrl(item.authorAttribution.uri),
    photoUrl:httpsUrl(item.authorAttribution.photoUri),
    rating:item.rating,
    text:String(item.originalText?.text??item.text?.text??''),
    publishedAt:item.publishTime,
    relativeDate:item.relativePublishTimeDescription,
    url:googleUrl(item.googleMapsUri),
  }));
  return{state:'ready',source:'google-api',businessName:name,reviews,
    rating:typeof data.rating==='number'&&data.rating>=1&&data.rating<=5?data.rating:undefined,
    reviewCount:Number.isInteger(data.userRatingCount)&&data.userRatingCount>=0?data.userRatingCount:undefined,
    readUrl:links.readUrl||googleUrl(data.googleMapsLinks?.reviewsUri)||googleUrl(data.googleMapsUri),
    writeUrl:links.writeUrl||googleUrl(data.googleMapsLinks?.writeAReviewUri),
    fetchedAt:new Date().toISOString(),
    attributions:(data.attributions||[]).map((item:any)=>({name:String(item.provider||''),url:httpsUrl(item.providerUri)})).filter((item:any)=>item.name),
  };
}

export const suppliedGoogleMapsUrl=business.mapsURL;
export function officialGooglePlace(places:unknown){if(!Array.isArray(places))return;const matches=places.filter((place:any)=>/^vasai\s+realtors$/i.test(String(place?.displayName?.text||'').trim())&&String(place?.internationalPhoneNumber||'').replace(/\D/g,'').slice(-10)==='7774012351'&&/^[a-zA-Z0-9_-]{4,256}$/.test(String(place?.id||'')));return matches.length===1?matches[0]:undefined;}
