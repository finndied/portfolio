import { useId, useLayoutEffect, useRef, useState } from 'react';
import CaseImageModal from './CaseImageModal';
import './CaseBlock.scss';
import './CaseDetail.scss';

const sectionTitles = {
    context: 'Контекст',
    task: 'Задача',
    direction: 'Визуальное направление',
    colors: 'Цветовая система',
    logo: 'Логотип',
    advertising: 'Рекламная кампания',
    'social-carousel': 'Карусель для соцсетей',
    'social-stories': 'Сторис',
    menu: 'Меню ресторана',
    'guest-experience': 'Гостевой опыт',
    reflection: 'Итог',
    visual: 'Визуальная концепция',
    packaging: 'Упаковка',
    ai3d: 'AI и 3D',
    digital: 'Цифровые креативы',
};

function getSectionTitle(section) {
    return sectionTitles[section.id.replace(/^candy-/, '')] ?? section.title;
}

function CaseMedia({ media, onOpen, cover = false }) {
    return (
        <figure className="case-media">
            <button type="button" onClick={onOpen} aria-label={`Увеличить: ${media.alt}`}>
                <img src={media.src} alt={media.alt} loading={cover ? 'eager' : 'lazy'} />
                <span aria-hidden="true">↗</span>
            </button>
            {media.caption && <figcaption>{media.caption}</figcaption>}
        </figure>
    );
}

function getMedia(section) {
    if (section.media) return section.media;
    const title = getSectionTitle(section);
    if (section.image) return [{ src: section.image, alt: title }];
    return (section.images ?? []).map((src, index) => ({
        src,
        alt: `${title} · ${index + 1}`,
    }));
}

function scrollToHeading(scroller, heading, behavior = 'instant') {
    const offset = parseFloat(getComputedStyle(scroller).scrollPaddingTop);
    const top = heading.tagName === 'H1'
        ? 0
        : scroller.scrollTop + heading.getBoundingClientRect().top - scroller.getBoundingClientRect().top - offset;
    heading.focus({ preventScroll: true });
    scroller.scrollTo({ top, behavior });
}

export default function CaseDetail({ theme, sections, initialSection, onClose, renderHeroMedia }) {
    const dialogRef = useRef(null);
    const scrollerRef = useRef(null);
    const sectionMenuRef = useRef(null);
    const sectionButtonRef = useRef(null);
    const initialSectionRef = useRef(initialSection);
    const headingsRef = useRef(new Map());
    const [sectionsOpen, setSectionsOpen] = useState(false);
    const [gallery, setGallery] = useState(null);
    const caseId = useId();
    const [hero, ...chapters] = sections;
    const cover = getMedia(hero)[0];

    useLayoutEffect(() => {
        const dialog = dialogRef.current;
        document.body.classList.add('case-open');
        dialog.showModal();
        const initialHeading = headingsRef.current.get(initialSectionRef.current);
        if (initialHeading) scrollToHeading(scrollerRef.current, initialHeading);
        return () => {
            dialog.close();
            document.body.classList.remove('case-open');
        };
    }, []);

    const jumpTo = (id) => {
        const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
        setSectionsOpen(false);
        scrollToHeading(scrollerRef.current, headingsRef.current.get(id), behavior);
    };

    const dismissSections = () => {
        setSectionsOpen(false);
        sectionButtonRef.current.focus({ preventScroll: true });
    };

    const openGallery = (items, index) => setGallery({ items, index });
    const stepGallery = (direction) => {
        setGallery(({ items, index }) => ({
            items,
            index: (index + direction + items.length) % items.length,
        }));
    };

    return (
        <dialog
            ref={dialogRef}
            className={`case-detail-overlay case-theme-${theme}`}
            aria-labelledby={`${caseId}-title`}
            onPointerDown={(event) => {
                if (sectionsOpen && !sectionMenuRef.current.contains(event.target)) setSectionsOpen(false);
            }}
            onCancel={(event) => {
                event.preventDefault();
                if (sectionsOpen) dismissSections();
                else onClose();
            }}
        >
            <header className="case-detail-header">
                <button type="button" className="case-detail-back" onClick={onClose}>← Все работы</button>
                <div
                    ref={sectionMenuRef}
                    className="case-section-menu"
                    onBlur={(event) => {
                        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setSectionsOpen(false);
                    }}
                >
                    <button
                        ref={sectionButtonRef}
                        type="button"
                        className="case-section-menu-toggle"
                        aria-expanded={sectionsOpen}
                        aria-controls={`${caseId}-sections`}
                        onClick={() => {
                            sectionButtonRef.current.focus({ preventScroll: true });
                            setSectionsOpen((open) => !open);
                        }}
                    >
                        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path d="M2 3.5h12M2 8h12M2 12.5h8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                        </svg>
                        К разделу
                        <svg className="case-section-menu-chevron" aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none">
                            <path d="m3 4.5 3 3 3-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                    <nav id={`${caseId}-sections`} className="case-section-menu-panel" aria-label="Разделы кейса" hidden={!sectionsOpen}>
                        <ul>
                            {sections.map((section) => (
                                <li key={section.id}>
                                    <button type="button" onClick={() => jumpTo(section.id)}>
                                        {section === hero ? hero.navigationTitle ?? 'Обложка' : getSectionTitle(section)}
                                        <span aria-hidden="true">↗</span>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>
            </header>

            <div ref={scrollerRef} className="case-detail-scroll">
                <article className="case-detail-content">
                    <header className="case-detail-hero">
                        <h1 id={`${caseId}-title`} tabIndex={-1} ref={(node) => { headingsRef.current.set(hero.id, node); }}>
                            {hero.title}
                        </h1>
                        <div className="case-detail-summary">
                            {hero.year && <p className="case-detail-meta">{hero.year}</p>}
                            <p className="case-detail-description">{hero.description}</p>
                            {hero.subtitle && <p className="case-detail-meta">{hero.subtitle}</p>}
                        </div>
                    </header>

                    {renderHeroMedia
                        ? renderHeroMedia(openGallery)
                        : cover && <CaseMedia media={cover} cover onOpen={() => openGallery([cover], 0)} />}

                    {hero.content && (
                        <div className="case-detail-intro">
                            {hero.content.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                        </div>
                    )}

                    {chapters.map((section) => {
                        const media = getMedia(section);
                        return (
                            <section className="case-detail-section" key={section.id}>
                                <div className="case-detail-section-heading">
                                    <h2 tabIndex={-1} ref={(node) => { headingsRef.current.set(section.id, node); }}>
                                        {getSectionTitle(section)}
                                    </h2>
                                    {section.content && (
                                        <div className="case-detail-text">
                                            {section.content.map((line) => <p key={line}>{line}</p>)}
                                        </div>
                                    )}
                                </div>
                                {media.length > 0 && (
                                    <div
                                        className={`case-detail-gallery ${section.layout ?? ''}`}
                                        style={section.aspectRatio ? { '--media-ratio': section.aspectRatio } : undefined}
                                    >
                                        {media.map((item, index) => (
                                            <CaseMedia key={item.src} media={item} onOpen={() => openGallery(media, index)} />
                                        ))}
                                    </div>
                                )}
                            </section>
                        );
                    })}

                    <footer className="case-detail-footer">
                        <button type="button" onClick={onClose}>← Все работы</button>
                        <button type="button" onClick={() => jumpTo(hero.id)}>Наверх ↑</button>
                    </footer>
                </article>
            </div>

            {gallery && (
                <CaseImageModal
                    key={gallery.items[gallery.index].src}
                    {...gallery.items[gallery.index]}
                    onClose={() => setGallery(null)}
                    onStep={gallery.items.length > 1 ? stepGallery : undefined}
                />
            )}
        </dialog>
    );
}
