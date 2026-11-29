import {env} from 'cloudflare:workers';
import {readSettings,database} from '../../../lib/server';
import {configuredReviewLinks,normalizeGoogleReviews,manualReviewFeed,suppliedGoogleMapsUrl,officialGooglePlace,type GoogleReviewFeed} from '../../../lib/google-reviews';
export async function GET(){
  let fallback:GoogleReviewFeed|undefined;
  const respond=(data:GoogleReviewFeed)=>Response.json(data,{headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
  try{
    const settings=await readSettings();const links=configuredReviewLinks(settings);
    const manual=manualReviewFeed(settings);fallback=manual||{state:'unavailable',reviews:[],...links};
    const key=(env as any).GOOGLE_PLACES_API_KEY;const placeId=String(settings.googlePlaceId||'').trim();
    if(!settings.googleProfileConfirmed||!key)return respond(manual||{state:'unconfigured',reason:!settings.googleProfileConfirmed?'profile_not_confirmed':'api_key_missing',reviews:[],...links});
    if(!placeId){
      if(settings.googleBusinessProfileUrl!==suppliedGoogleMapsUrl)return respond(manual||{state:'unconfigured',reason:'place_id_missing',reviews:[],...links});
      const lookup=await fetch('https://places.googleapis.com/v1/places:searchText',{method:'POST',headers:{'Content-Type':'application/json','X-Goog-Api-Key':String(key),'X-Goog-FieldMask':'places.id,places.displayName,places.internationalPhoneNumber,places.rating,places.userRatingCount,places.reviews,places.googleMapsUri,places.googleMapsLinks,places.attributions'},body:JSON.stringify({textQuery:'+91 7774012351',regionCode:'IN',pageSize:5}),cache:'no-store',signal:AbortSignal.timeout(12000)});
      if(!lookup.ok)return respond(manual||{state:'unavailable',reason:'google_lookup_error',reviews:[],...links});
      const match=officialGooglePlace((await lookup.json() as any).places);
      if(!match)return respond(manual||{state:'unavailable',reason:'business_identity_not_verified',reviews:[],...links});
      // Place IDs are the only provider response content persisted here.
      await database().prepare('INSERT INTO settings(key,value) VALUES(?,?) ON CONFLICT(key) DO UPDATE SET value=CASE WHEN settings.value=\'""\' THEN excluded.value ELSE settings.value END').bind('googlePlaceId',JSON.stringify(match.id)).run();
      return respond(normalizeGoogleReviews(match,settings));
    }
    if(!/^[a-zA-Z0-9_-]{4,256}$/.test(placeId))return respond(manual||{state:'unconfigured',reason:'invalid_place_id',reviews:[],...links});
    const response=await fetch('https://places.googleapis.com/v1/places/'+encodeURIComponent(placeId),{
      headers:{'X-Goog-Api-Key':String(key),'X-Goog-FieldMask':'displayName,internationalPhoneNumber,rating,userRatingCount,reviews,googleMapsUri,googleMapsLinks,attributions'},
      cache:'no-store',signal:AbortSignal.timeout(12000),
    });
    if(!response.ok)return respond(manual||{state:'unavailable',reason:'google_api_error',reviews:[],...links});
    const live=normalizeGoogleReviews(await response.json(),settings);
    return respond(live.state==='ready'?live:manual||live);
  }catch{return respond(fallback||{state:'unavailable',reason:'connection_unavailable',reviews:[]});}
}
