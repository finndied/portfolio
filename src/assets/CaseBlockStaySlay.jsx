import { useState } from 'react';
import CaseDetail from './CaseDetail';
import cover from './stay-slay/cover.png';
import concept from './stay-slay/concept.png';
import moodboard from './stay-slay/moodboard.png';
import identity from './stay-slay/identity.png';
import merchandise from './stay-slay/merchandise.png';

const cardFiles = import.meta.glob('./stay-slay/ozon/*.jpg', { eager: true, query: '?url', import: 'default' });

const slideTypes = [
    { key: 'cover', title: 'Обложка' },
    { key: 'details', title: 'Детали худи' },
    { key: 'patch', title: 'Фирменный патч' },
    { key: 'colors', title: 'Три расцветки' },
    { key: 'fit', title: 'Посадка на модели' },
    { key: 'sizes', title: 'Размерная сетка' },
    { key: 'ozon', title: 'Мокап в выдаче Ozon' },
];

const variants = [
    { key: 'white', label: 'Белый' },
    { key: 'black', label: 'Чёрный' },
    { key: 'orange', label: 'Оранжевый' },
].map((variant) => ({
    ...variant,
    slides: slideTypes.map(({ key, title }) => ({
        src: cardFiles[`./stay-slay/ozon/${variant.key}-${key}.jpg`],
        alt: `${title} · ${variant.label}`,
        title,
    })),
}));

const whiteSlides = variants[0].slides;
const sections = [
    {
        id: 'stay-slay-cover',
        title: 'Дизайн карточек одежды для Ozon',
        navigationTitle: 'Карточки для Ozon',
        description: 'Худи оверсайз STAY SLAY в трёх цветах',
        year: '2026 · Концепт',
    },
    {
        id: 'stay-slay-breakdown',
        title: 'Разбор карточки',
        content: [
            'На примере белого худи — три слайда, которые помогают быстро понять, что за модель перед покупателем, как она сидит и какой размер выбрать.',
        ],
        media: [
            { ...whiteSlides[0], caption: 'Обложка. Крупный заголовок и контрастный силуэт помогают распознать модель в выдаче.' },
            { ...whiteSlides[1], caption: 'Детали. Фото на модели показывает свободную посадку, а выноски обращают внимание на особенности худи.' },
            { ...whiteSlides[5], caption: 'Размерная сетка. Буквы на схеме связывают мерки на изделии с цифрами в таблице.' },
        ],
        layout: 'grid-3',
        aspectRatio: '3 / 4',
    },
    {
        id: 'stay-slay-identity',
        title: 'Визуальная айдентика для бренда уличной одежды',
        content: [
            'Граффити-леттеринг, монограмма SS и фиолетовый акцент связывают фирменный стиль с карточками товаров. В исходной концепции этот язык также показан на фирменном чеке и аксессуарах.',
        ],
        media: [
            { src: cover, alt: 'Обложка STAY SLAY с объёмным фиолетовым логотипом' },
            { src: concept, alt: 'Концепция бренда и фиолетовая монограмма SS' },
            { src: moodboard, alt: 'Коллаж с референсами из скейткультуры, граффити и музыкальной сцены' },
            { src: identity, alt: 'Основной логотип, монограмма, палитра, образцы шрифта и фирменный чек' },
            { src: merchandise, alt: 'Брелоки, жетон-открывашка и скрепки-заколки с монограммой STAY SLAY' },
        ],
    },
];

function OzonShowcase({ initialVariant, openGallery }) {
    const [variantIndex, setVariantIndex] = useState(initialVariant);
    const [slideIndex, setSlideIndex] = useState(0);
    const { slides } = variants[variantIndex];
    const slide = slides[slideIndex];

    const step = (direction) => {
        setSlideIndex((index) => (index + direction + slides.length) % slides.length);
    };

    return (
        <section className="stay-slay-showcase" aria-label="Витрина карточек Ozon">
            <div className="stay-slay-variants">
                <h2>Цвет худи</h2>
                <div className="stay-slay-swatches" role="group" aria-label="Цвет худи">
                    {variants.map((variant, index) => (
                        <button
                            key={variant.key}
                            type="button"
                            aria-pressed={index === variantIndex}
                            onClick={() => setVariantIndex(index)}
                        >
                            <img src={variant.slides[0].src} alt="" width="1200" height="1600" />
                            <span>{variant.label}</span>
                        </button>
                    ))}
                </div>
            </div>
            <div className="stay-slay-slider" onKeyDown={(event) => {
                if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
                event.preventDefault();
                step(event.key === 'ArrowLeft' ? -1 : 1);
            }}>
                <button type="button" className="stay-slay-stage" aria-label={`Увеличить: ${slide.alt}`} onClick={() => openGallery(slides, slideIndex)}>
                    <img src={slide.src} alt={slide.alt} draggable={false} />
                    <span aria-hidden="true">↗</span>
                </button>
                <div className="stay-slay-slider-controls">
                    <button type="button" aria-label="Предыдущий слайд" onClick={() => step(-1)}>←</button>
                    <p aria-live="polite"><strong>{slide.title}</strong> <span>{slideIndex + 1} / {slides.length}</span></p>
                    <button type="button" aria-label="Следующий слайд" onClick={() => step(1)}>→</button>
                </div>
            </div>
        </section>
    );
}

export default function CaseBlockStaySlay() {
    const [openVariant, setOpenVariant] = useState(null);

    return (
        <>
            <div className="case-glass-block">
                <div className="case-header">
                    <div className="case-title-section">
                        <h2 className="case-subtitle" id="stay-slay-title">{sections[0].title}</h2>
                        <p className="case-description">{sections[0].description}</p>
                    </div>
                    <button type="button" className="case-open-btn" onClick={() => setOpenVariant(0)}>Открыть</button>
                </div>
                <div className="case-preview-grid stay-slay-preview-grid">
                    {variants.map((variant, index) => (
                        <button
                            key={variant.key}
                            type="button"
                            className="case-preview-item"
                            aria-label={`Открыть серию: ${variant.label.toLowerCase()} худи`}
                            onClick={() => setOpenVariant(index)}
                        >
                            <img src={variant.slides[0].src} alt="" width="1200" height="1600" loading="lazy" />
                        </button>
                    ))}
                </div>
            </div>
            {openVariant !== null && (
                <CaseDetail
                    theme="stay-slay"
                    sections={sections}
                    initialSection={sections[0].id}
                    onClose={() => setOpenVariant(null)}
                    renderHeroMedia={(openGallery) => <OzonShowcase initialVariant={openVariant} openGallery={openGallery} />}
                />
            )}
        </>
    );
}
