import React, { useEffect, useState } from 'react';
import { cx } from './styles';

export default function LiquidFilter(){
 const [map,setMap]=useState('');
 useEffect(()=>{
  const size=128,canvas=document.createElement('canvas');canvas.width=canvas.height=size;
  const ctx=canvas.getContext('2d');if(!ctx)return;
  const image=ctx.createImageData(size,size);
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
   const nx=(x+.5-size/2)/(size/2),ny=(y+.5-size/2)/(size/2);
   const radius=Math.hypot(nx,ny),edge=Math.max(0,Math.min(1,(radius-.65)/.35));
   const bend=Math.sin(edge*Math.PI/2)*Math.min(1,radius/.15);
   const i=(y*size+x)*4;
   image.data[i]=128+Math.round(nx*bend*75);
   image.data[i+1]=128+Math.round(ny*bend*75);
   image.data[i+2]=128;image.data[i+3]=255;
  }
  ctx.putImageData(image,0,0);setMap(canvas.toDataURL());
 },[]);
 return <svg className={cx('kt-glass-filter')} aria-hidden="true"><defs><filter id="kt-liquid-refraction" x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB"><feImage href={map} x="0" y="0" width="100%" height="100%" preserveAspectRatio="none" result="lensMap"/><feDisplacementMap in="SourceGraphic" in2="lensMap" scale="18" xChannelSelector="R" yChannelSelector="G"/></filter></defs></svg>
}
