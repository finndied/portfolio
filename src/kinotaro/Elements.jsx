import React from 'react';
import { src } from './data';
import { cx } from './styles';

export function PortfolioHeader({ home = false }) {
  return (
    <header className={cx(home ? 'kt-header kt-header-home' : 'kt-header')}>
      <a href={home ? '#top' : '/#projects'}>
        <img src={src(home ? 'Group 29 black.png' : 'Group 29.png')} alt="wöæy" />
      </a>
      <nav aria-label="Основная навигация">
        <a href={home ? '#projects' : '/#projects'}>проекты</a>
        {home ? <button type="button" className="home-contact-trigger" popoverTarget="home-contact-popover">контакты</button> : <a href="/#contacts">контакты</a>}
      </nav>
    </header>
  );
}

export function Copy({title,children}) {return <section className={cx('kt-copy')}><h2 data-text-reveal>{title}</h2>{children&&<p data-text-reveal>{children}</p>}</section>}
export function Media({children,extra='',id,videoGroup=false}) {return <div className={cx('kt-media '+extra)} id={id} data-snap data-video-snap-group={videoGroup || undefined}>{children}</div>}
export function Image({file,alt}) {return <img src={src(file)} alt={alt} loading="eager" decoding="async"/>}
export function Arrows({onPrev,onNext}) {return <><button className={cx('kt-arrow kt-prev')} onClick={onPrev} aria-label="Предыдущая работа"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M19 12H5m0 0 5-4m-5 4 5 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg></button><button className={cx('kt-arrow kt-next')} onClick={onNext} aria-label="Следующая работа"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14m0 0-5-4m5 4-5 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg></button></>}
