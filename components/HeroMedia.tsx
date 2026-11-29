'use client';
import {useEffect,useRef,useState} from 'react';
import {heroMedia} from '../lib/hero-media';
export default function HeroMedia(){
  const ref=useRef<HTMLVideoElement>(null);
  const [src,setSrc]=useState<string|null>(null);
  const [playing,setPlaying]=useState(false);
  useEffect(()=>{
    const media=window.matchMedia('(max-width: 600px)');
    const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
    const select=()=>{const connection=(navigator as Navigator&{connection?:{saveData?:boolean}}).connection;setPlaying(false);setSrc(motion.matches||connection?.saveData?null:media.matches?(heroMedia.mobile||heroMedia.desktop):heroMedia.desktop)};
    select();media.addEventListener('change',select);motion.addEventListener('change',select);
    return()=>{media.removeEventListener('change',select);motion.removeEventListener('change',select)};
  },[]);
  useEffect(()=>{if(!src)return;const player=ref.current;if(player){player.muted=true;player.play().catch(()=>setPlaying(false));}},[src]);
  return <div className="hero-media" aria-hidden="true"><img className="hero-poster" src={heroMedia.poster} alt="" fetchPriority="high"/>{src&&<video key={src} ref={ref} className={'hero-video'+(playing?' is-playing':'')} src={src} poster={heroMedia.poster} autoPlay muted loop playsInline preload="metadata" disablePictureInPicture onPlaying={()=>setPlaying(true)} onError={()=>setPlaying(false)}/>}</div>;
}
