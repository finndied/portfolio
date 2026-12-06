import React, { useEffect, useRef, useState } from 'react';
import Model from './Model';
import { Arrows, Image, Media } from './Elements';
import { cards, visuals, mod, src } from './data';
import { cx } from './styles';

export function CardSlider(){
 const [card,setCard]=useState(0);
 const moveCard=(direction)=>setCard(current=>mod(current+direction,cards.length));
 return <Media extra="kt-card-slider"><Model index={card}/><Arrows onPrev={()=>moveCard(-1)} onNext={()=>moveCard(1)}/><p className={cx('kt-slider-label')}>{cards[card][0]}</p></Media>;
}

const kinotaroSlides = visuals.map(([title, file]) => ({ title, file }))

export function VisualSlider({ slides = kinotaroSlides, renderSlide, imageSource = src, compact = false } = {}){
 const [visual,setVisual]=useState(0),[previousVisual,setPreviousVisual]=useState(null),[visualDirection,setVisualDirection]=useState(1);
 const visualBusy=useRef(false),visualTimers=useRef([]);
 useEffect(()=>()=>{visualTimers.current.forEach(clearTimeout)},[]);
 useEffect(() => {
  const images = slides.map(({ file }) => {
   const image = new window.Image();
   image.fetchPriority = 'low';
   image.src = imageSource(file);
   return image;
  });
  return () => images.forEach(image => image.removeAttribute('src'));
 }, [slides, imageSource]);
 const moveVisual=(direction)=>{
  if(visualBusy.current)return;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){setVisual(v=>mod(v+direction,slides.length));return;}
  visualBusy.current=true;setVisualDirection(direction);setPreviousVisual(visual);setVisual(v=>mod(v+direction,slides.length));
  visualTimers.current.push(setTimeout(()=>{setPreviousVisual(null);visualBusy.current=false},480));
 };
 return (
  <Media extra={compact ? 'kt-visual-slider kt-visual-slider-compact' : 'kt-visual-slider'}>
    <div className={cx('kt-visual-stack')}>
      {[visual, ...(previousVisual === null ? [] : [previousVisual])].map((current, layer) => (
        <div className={cx('kt-visual-track' + (layer ? ' kt-visual-previous' + (visualDirection < 0 ? ' kt-visual-reveal-right' : '') : ''))}
          aria-hidden={layer ? true : undefined} key={layer ? 'previous' : 'current'}>
          {[-1, 0, 1].map(offset => {
            const item = slides[mod(current + offset, slides.length)]
            return (
              <div key={item.file} className={cx('kt-visual kt-v' + (offset + 1))}>
                {renderSlide ? renderSlide(item, !layer && offset === 0) : <Image file={item.file} alt={layer ? '' : item.title} />}
              </div>
            )
          })}
        </div>
      ))}
    </div>
    <Arrows onPrev={() => moveVisual(1)} onNext={() => moveVisual(-1)} />
    <p className={cx('kt-slider-label')} aria-live="polite">{slides[visual].title}</p>
  </Media>
 )
}
