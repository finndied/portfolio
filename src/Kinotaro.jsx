import React from 'react';
import { src } from './kinotaro/data';
import { cx } from './kinotaro/styles';
import Model from './kinotaro/Model';
import Video from './kinotaro/Video';
import LiquidFilter from './kinotaro/LiquidFilter';
import { Copy, Image, Media, PortfolioHeader } from './kinotaro/Elements';
import { CardSlider, VisualSlider } from './kinotaro/Sliders';

export default function Kinotaro() {
    return <div className={cx('kt')} id="top"><LiquidFilter /><PortfolioHeader /><main>
        <section className={cx('kt-hero')} style={{ backgroundImage: `url("${src('photo_3_2026-12-03_18-02-10.jpg')}")` }}><div className={cx('kt-hero-text')}><p>концепт для <span className={cx("kt-okko-logo")} role="img" aria-label="Okko" /></p><h1>КИНОТАРО</h1><p>когда не знаешь, что посмотреть</p></div><Model hero /></section>
        <Copy title="о проекте">«Кинотаро» предлагает вытянуть карту, когда не знаешь, что посмотреть. Десять арканов ведут к десяти фильмам, сериалам и анимационным работам. Это самостоятельный концепт для Okko.</Copy>
        <Media><Video file="Kinotaro.mp4" label="Главный ролик кампании" /></Media>
        <Copy title="как устроена карта">Слева отсылка к фильму, справа символ аркана. Иллюстрация выходит за рамку, а на рубашке остаётся один вопрос: «Что посмотреть?».</Copy>
        <Media><Video file="Kinotaro-.mp4" label="Как устроена карта — Акира" /></Media>
        <Copy title="десять карт">У всех карт одна композиция: название и номер аркана легко найти на привычном месте. Иллюстрации и символы меняются от карты к карте, передавая характер каждой истории.</Copy>
        <CardSlider />
        <Media extra="kt-video-pair"><div data-mobile-snap><Video file="IMG_5152.MP4" label="Арканы таро" /></div><div data-mobile-snap><Video file="IMG_5153.MP4" label="Символы кино" /></div></Media>
        <Media><Video file="Kinotaro-Color-Reel-1920x1080.mp4" label="Палитра" /></Media>
        <Copy title="физическая упаковка">Вопрос с рубашки переходит на коробку. Колода выдвигается снизу: достаточно потянуть за тканевую ленту.</Copy>
        <Media extra="kt-package">{[['Frame 17.png', 'задняя сторона коробки'], ['Frame 39.png', 'передняя сторона коробки'], ['Frame 38.png', 'пенал с картами']].map(([f, t]) => <figure key={f} data-mobile-snap><Image file={f} alt={t} /><figcaption>{t}</figcaption></figure>)}</Media>
        <Copy title="key visuals">Каждый визуал рекомендует один фильм или сериал. Для каждого фильма и сериала я собрал своё окружение. Главная идея - продолжить атмосферу иллюстрации за пределами карты. Композиция при этом остаётся общей для всей серии.</Copy>
        <VisualSlider />
        <Media><Video file="IMG_5148.MP4" label="Prime Plaza" /></Media>
        <Copy title="сторис">Каждая сторис предлагает один фильм. После переворота карты зритель видит название, жанр и короткое описание, чтобы сразу понять, подходит ли ему рекомендация.</Copy>
        <Media extra="kt-stories" id="stories" videoGroup>{[['Kinotaro-Spirited-Away-Story-Frame29.mp4', 'Унесённые призраками'], ['Kinotaro-Leon-Story-Frame30.mp4', 'Леон'], ['Kinotaro-Saw-Story-Frame50.mp4', 'Пила']].map(([f, l]) => <div key={f} data-mobile-snap><Video file={f} label={l} /></div>)}</Media>
        <Copy title="постер и диджитал-баннеры">Постер знакомит с механикой «Кинотаро» в ленте: вытягиваешь карту и получаешь рекомендацию. В баннерах задача другая: привести к выбору. Поэтому в обоих форматах заголовок и кнопку «Вытянуть карту» вынес в отдельный блок, чтобы их было легко найти даже на узком рекламном месте.</Copy>
        <Media extra="kt-print-pair"><div data-mobile-snap><Image file="Frame 34.png" alt="Постер" /></div><div data-mobile-snap><Image file="Frame 37.png" alt="Вертикальный баннер" /></div></Media>
        <Media><Image file="Frame 36.png" alt="Широкий баннер" /></Media>
        <Copy title="итог">«Кинотаро» превращает вопрос «Что посмотреть?» в простое действие: вместо того чтобы листать каталог, зритель вытягивает карту и получает конкретную рекомендацию. В рамках независимого концепта для Okko я разработал колоду из десяти карт, упаковку и рекламную кампанию. Во всех форматах сохранил одну механику: постер знакомит с идеей, сторис показывает её в действии, а баннер предлагает самому вытянуть карту.</Copy>
        <Media><Video file="Kinotaro-Card-Counterflow-Tuned.mp4" label="Пролёт рубашек карт" continuous /></Media>
    </main><footer className={cx('kt-footer')}><a href="#top">наверх ↑</a></footer></div>
}



