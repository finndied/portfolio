import React, { useEffect, useRef, useState } from 'react';
import { src } from './data';
import { cx } from './styles';

export default function Video({file,label,continuous=false}) {
 const ref=useRef(null), choice=useRef(false), started=useRef(false);
 const [paused,setPaused]=useState(false);
 const [ratio,setRatio]=useState();
 const updateRatio=({currentTarget: video})=>{
  if(video.videoHeight) setRatio(video.videoWidth / video.videoHeight);
 };
 useEffect(()=>{
  const video=ref.current;
  if(continuous){video.play().catch(()=>{});return;}
  const sync=()=>{
   const r=video.getBoundingClientRect();
   const outside=r.bottom<=0||r.top>=innerHeight||r.right<=0||r.left>=innerWidth;
   const visible=Math.max(0,Math.min(innerHeight,r.bottom)-Math.max(0,r.top));
   if(!outside&&visible>=Math.min(r.height*.3,innerHeight*.3)) started.current=true;
   if(outside||document.hidden){video.pause();started.current=false;}
   else if(started.current&&!choice.current) video.play().catch(()=>{});
  };
  const observer=new IntersectionObserver(sync,{threshold:[0,.5,.99,1]});observer.observe(video);
  window.addEventListener('scroll',sync,{passive:true});window.addEventListener('resize',sync);document.addEventListener('visibilitychange',sync);sync();
  return()=>{observer.disconnect();window.removeEventListener('scroll',sync);window.removeEventListener('resize',sync);document.removeEventListener('visibilitychange',sync)};
 },[continuous]);
 const toggle=()=>{const v=ref.current;choice.current=!choice.current;setPaused(choice.current);if(choice.current)v.pause();else{started.current=true;v.play().catch(()=>{})}};
 return <div className={cx('kt-video')} data-video-snap style={{'--video-ratio': ratio}}><video ref={ref} src={src(file)} muted loop playsInline autoPlay={continuous} preload="metadata" onLoadedMetadata={updateRatio} aria-label={label}/>{!continuous&&<button className={cx('kt-pause')} onClick={toggle} aria-label={paused?'Воспроизвести':'Пауза'}><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">{paused?<path d="M8.5 5.2v13.6L19 12z" fill="currentColor"/>:<><rect x="7.5" y="5.5" width="3.2" height="13" rx=".4" fill="currentColor"/><rect x="13.3" y="5.5" width="3.2" height="13" rx=".4" fill="currentColor"/></>}</svg></button>}</div>
}
