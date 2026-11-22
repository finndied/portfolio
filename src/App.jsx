import React, { useState, useEffect, useRef } from 'react';
import './App.scss';
import CaseBlock from './assets/CaseBlock';
import CaseBlockCandy from './assets/CaseBlockCandy';
import CaseBlockStaySlay from './assets/CaseBlockStaySlay';
import CaseDetail from './assets/CaseDetail';
import label1 from './assets/makets/photo_1_2026-11-16_19-57-46.jpg';
import label2 from './assets/makets/photo_2_2026-11-16_19-57-46.jpg';
import label3 from './assets/makets/photo_3_2026-11-16_19-57-46.jpg';
import label4 from './assets/makets/photo_4_2026-11-16_19-57-46.jpg';
import label5 from './assets/makets/photo_5_2026-11-16_19-57-46.jpg';
import label6 from './assets/makets/photo_6_2026-11-16_19-57-46.jpg';
import label7 from './assets/makets/photo_7_2026-11-16_19-57-46.jpg';
import label8 from './assets/makets/photo_8_2026-11-16_19-57-46.jpg';
import label9 from './assets/makets/photo_9_2026-11-16_19-57-46.jpg';

// Импорт изображений шапки и меню
import headerImage from './assets/header-bg.webp';
import aboutBg from './assets/about-bg.png';
import imgAuraCover from './assets/creative/aura-cover.png';
import decor1Left from './assets/decor1-left.png';
import decor1Right from './assets/decor1-right.png';
import decor2Left from './assets/decor2-left.png';
import decor2Right from './assets/decor2-right.png';
import decor3Left from './assets/decor3-left.png';
import decor3Right from './assets/decor3-right.png';
import decor4Left from './assets/decor4-left.png';
import decor4Right from './assets/decor4-right.png';

// Импорт PDF документов
import pdfAura from './assets/creative/pdfAura.pdf';

// Импорт картинок для портфолио векторной графики
import img01_01_02 from './assets/vector/01_01_02.png';
import img01_01_07 from './assets/vector/01_01_07.png';
import img01_01_09 from './assets/vector/01_01_09.png';
import img01_01_12 from './assets/vector/01_01_12.png';
import img01_01_13 from './assets/vector/01_01_13.png';
import img03_09_01 from './assets/vector/03_09_01.png';
import img03_10_10 from './assets/vector/03_10_10.png';
import img03_10_19 from './assets/vector/03_10_19.png';
import img03_10_20 from './assets/vector/03_10_20.png';


import imgCarousel from './assets/creative/Карусель ОБЩЕЕ.png';
import imgInfographics from './assets/creative/Карточка маркетплейс.png';
import imgD3 from './assets/creative/D3 Siberian Wellness.png';
import imgEmailKuper from './assets/creative/EmailKuper.png';
import imgPlanner1 from './assets/creative/Ежедневник.png';
import imgPlanner2 from './assets/creative/Ежедневник-2.png';
import imgStories from './assets/creative/Сторис.png';
import imgMoon from './assets/creative/Главный пост.png';

// --- КОМПОНЕНТ КАРТИНКИ С ЗУМОМ ПО КЛИКУ ---
const labelWorks = [
  { img: label1, title: '«Триаль» — пиво «Фирменное»' },
  { img: label2, title: '«Триаль» — пиво «Гаусс»' },
  { img: label3, title: '«Мельница» — хлеб «Деревенский»' },
  { img: label4, title: '«Мельница» — булочка с повидлом' },
  { img: label5, title: '«Крекеры» — хлебцы с луком' },
  { img: label6, title: 'Van Classen — сливочное масло' },
  { img: label7, title: 'Biotime — крем для кожи вокруг глаз' },
  { img: label8, title: 'Van Classen — сметана 25%' },
  { img: label9, title: 'Unipector — увлажняющий крем' },
];

const labelSections = [
  {
    id: 'labels-cover',
    title: 'Этикетки для печати',
    description: 'Рабочие макеты из типографии для продуктов, напитков и косметики',
  },
  {
    id: 'label-gallery',
    title: 'Печатные макеты',
    layout: 'grid-3',
    media: labelWorks.map(({ img, title }) => ({ src: img, alt: title, caption: title })),
  },
];

const ZoomableImage = ({ src, alt, zoomScale = 3 }) => {
  const [isZoomed, setIsZoomed] = useState(false);
  const [transformOrigin, setTransformOrigin] = useState('50% 50%');
  const [translate, setTranslate] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const startPosRef = useRef({ x: 0, y: 0 });
  const hasDraggedRef = useRef(false);

  useEffect(() => {
    setIsZoomed(false);
    setTransformOrigin('50% 50%');
    setTranslate({ x: 0, y: 0 });
    setIsDragging(false);
  }, [src]);

  const handleMouseDown = (e) => {
    e.stopPropagation();
    if (e.button !== 0) return;
    if (isZoomed) {
      setIsDragging(true);
      hasDraggedRef.current = false;
      startPosRef.current = { x: e.clientX - translate.x, y: e.clientY - translate.y };
    }
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isDragging) return;
      const dx = Math.abs(e.clientX - (startPosRef.current.x + translate.x));
      const dy = Math.abs(e.clientY - (startPosRef.current.y + translate.y));
      if (dx > 5 || dy > 5) hasDraggedRef.current = true;
      if (hasDraggedRef.current)
        setTranslate({ x: e.clientX - startPosRef.current.x, y: e.clientY - startPosRef.current.y });
    };
    const handleMouseUp = () => { if (isDragging) setIsDragging(false); };
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, translate]);

  const handleClick = (e) => {
    e.stopPropagation();
    if (hasDraggedRef.current) { hasDraggedRef.current = false; return; }
    if (isZoomed) {
      setIsZoomed(false);
      setTranslate({ x: 0, y: 0 });
    } else {
      const rect = e.currentTarget.getBoundingClientRect();
      setTransformOrigin(`${((e.clientX - rect.left) / rect.width) * 100}% ${((e.clientY - rect.top) / rect.height) * 100}%`);
      setTranslate({ x: 0, y: 0 });
      setIsZoomed(true);
    }
  };

  return (
    <img
      src={src} alt={alt}
      onClick={handleClick}
      onMouseDown={handleMouseDown}
      onDragStart={(e) => e.preventDefault()}
      style={{
        cursor: isDragging ? 'grabbing' : isZoomed ? 'zoom-out' : 'zoom-in',
        transform: isZoomed
          ? `translate(${translate.x}px,${translate.y}px) scale(${zoomScale})`
          : 'translate(0px,0px) scale(1)',
        transformOrigin,
        transition: isDragging ? 'none' : 'transform 0.3s cubic-bezier(0.25,1,0.5,1)',
        maxHeight: '85vh', maxWidth: '90vw', objectFit: 'contain', userSelect: 'none',
      }}
    />
  );
};

function CaseDecor({ left, right }) {
  return (
    <>
      <img src={left} className="case-decor case-decor-left" alt="" loading="lazy" />
      <img src={right} className="case-decor case-decor-right" alt="" loading="lazy" />
    </>
  );
}

// --- ГЛАВНЫЙ КОМПОНЕНТ ПРИЛОЖЕНИЯ ---
function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);
  const [selectedCreativeIndex, setSelectedCreativeIndex] = useState(null);
  const [selectedLabelIndex, setSelectedLabelIndex] = useState(null);
  const [isLabelCaseOpen, setIsLabelCaseOpen] = useState(false);
  const [selectedPdf, setSelectedPdf] = useState(null);
  const [activeSectionId, setActiveSectionId] = useState('hero-section');

  const containerRef = useRef(null);

  const portfolioNavItems = [
    { id: 'stay-slay-section', title: 'Дизайн карточек одежды для Ozon' },
    { id: 'creative-section', title: 'Monster Energy Candy' },
    { id: 'alta-section', title: 'ALTA HOTEL' },
    { id: 'labels-section', title: 'Этикетки для печати' },
    { id: 'creative-works-section', title: 'Рекламные креативы' },
    { id: 'vector-section', title: 'Векторная графика' },
  ];

  const creativeWorks = [
    { id: 1, img: imgCarousel, title: 'Карусель в социальной сети' },
    { id: 2, img: imgInfographics, title: 'Инфографика для маркетплейса' },
    { id: 3, img: imgStories, title: 'История для социальной сети' },
    { id: 4, img: imgD3, title: 'Пост в социальной сети для Siberian Wellness' },
    { id: 5, img: imgMoon, title: 'Пост для социальной сети' },
    { id: 6, img: imgEmailKuper, title: 'Email-рассылка Купер' },
    { id: 7, img: imgAuraCover, file: pdfAura, isPdf: true, title: 'Презентация Клубного дома' },
    { id: 8, img: imgPlanner1, title: 'Полиграфия для Авиасейлс' },
    { id: 9, img: imgPlanner2, title: 'Полиграфия для Авиасейлс' },
  ];

  const vectorWorks = [
    { id: 1, img: img01_01_02, title: 'Векторная иллюстрация 01' },
    { id: 2, img: img01_01_07, title: 'Векторная иллюстрация 02' },
    { id: 3, img: img01_01_09, title: 'Векторная иллюстрация 03' },
    { id: 4, img: img01_01_12, title: 'Векторная иллюстрация 04' },
    { id: 5, img: img01_01_13, title: 'Векторная иллюстрация 05' },
    { id: 6, img: img03_09_01, title: 'Векторная иллюстрация 06' },
    { id: 7, img: img03_10_10, title: 'Векторная иллюстрация 07' },
    { id: 8, img: img03_10_19, title: 'Векторная иллюстрация 08' },
    { id: 9, img: img03_10_20, title: 'Векторная иллюстрация 09' },
  ];

  const showPrevCreative = (e) => { if (e) e.stopPropagation(); setSelectedCreativeIndex((p) => (p === 0 ? creativeWorks.length - 1 : p - 1)); };
  const showNextCreative = (e) => { if (e) e.stopPropagation(); setSelectedCreativeIndex((p) => (p === creativeWorks.length - 1 ? 0 : p + 1)); };
  const showPrevImage = (e) => { if (e) e.stopPropagation(); setSelectedImageIndex((p) => (p === 0 ? vectorWorks.length - 1 : p - 1)); };
  const showNextImage = (e) => { if (e) e.stopPropagation(); setSelectedImageIndex((p) => (p === vectorWorks.length - 1 ? 0 : p + 1)); };

  const stepLabel = (direction) => {
    setSelectedLabelIndex((index) => (
      index === null ? null : (index + direction + labelWorks.length) % labelWorks.length
    ));
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedCreativeIndex(null);
        setSelectedImageIndex(null);
        setSelectedPdf(null);
        setSelectedLabelIndex(null);
      }
      if (selectedLabelIndex !== null) {
        if (e.key === 'ArrowLeft') stepLabel(-1);
        if (e.key === 'ArrowRight') stepLabel(1);
      }
      if (selectedCreativeIndex !== null) {
        if (e.key === 'ArrowLeft') showPrevCreative();
        if (e.key === 'ArrowRight') showNextCreative();
      }
      if (selectedImageIndex !== null) {
        if (e.key === 'ArrowLeft') showPrevImage();
        if (e.key === 'ArrowRight') showNextImage();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCreativeIndex, selectedImageIndex, selectedLabelIndex]);

  useEffect(() => {
    const container = containerRef.current;
    const sections = Array.from(container.querySelectorAll('.snap-section'));
    const updateActiveSection = () => {
      const viewportCenter = window.innerHeight / 2;
      const current = sections.find((section) => section.getBoundingClientRect().bottom > viewportCenter);
      setActiveSectionId(current?.id ?? sections.at(-1)?.id);
    };

    let wheelUnlock;
    let tickerTimeout;
    const handlePageScroll = (event) => {
      if (event.target !== container && event.target !== document && event.target !== document.body) return;
      updateActiveSection();
      container.classList.add('is-page-scrolling');
      window.clearTimeout(tickerTimeout);
      tickerTimeout = window.setTimeout(() => container.classList.remove('is-page-scrolling'), 120);
    };
    const handleSectionWheel = (event) => {
      if (event.defaultPrevented || event.ctrlKey || !event.deltaY || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
      if (document.body.classList.contains('case-open') || event.target.closest?.('.modal-overlay, .image-modal-overlay, .pdf-modal-overlay')) return;

      if (wheelUnlock !== undefined) {
        event.preventDefault();
        return;
      }

      const viewportHeight = window.innerHeight;
      const index = sections.findIndex((section) => section.getBoundingClientRect().bottom > 2);
      if (index === -1) return;

      const bounds = sections[index].getBoundingClientRect();
      const forward = event.deltaY > 0;
      const canScrollInside = bounds.height > viewportHeight + 2 &&
        (forward ? bounds.top <= 2 && bounds.bottom > viewportHeight + 2 : bounds.top < -2);
      if (canScrollInside) {
        const scroller = [container, document.body, document.scrollingElement]
          .find((element) => element && element.scrollHeight > element.clientHeight + 2);
        const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? viewportHeight : 1;
        const distanceToEdge = forward ? bounds.bottom - viewportHeight : -bounds.top;
        event.preventDefault();
        scroller?.scrollBy({ top: Math.sign(event.deltaY) * Math.min(Math.abs(event.deltaY) * unit, distanceToEdge), behavior: 'instant' });
        return;
      }

      const nextIndex = forward ? index + (bounds.top > 2 ? 0 : 1) : index - 1;
      const next = sections[nextIndex];
      if (!next) return;

      event.preventDefault();
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      next.scrollIntoView({
        behavior: reducedMotion ? 'instant' : 'smooth',
        block: !forward && next.offsetHeight > viewportHeight + 2 ? 'end' : 'start',
      });
      wheelUnlock = window.setTimeout(() => { wheelUnlock = undefined; }, reducedMotion ? 220 : 750);
    };

    window.addEventListener('scroll', handlePageScroll, { capture: true, passive: true });
    window.addEventListener('resize', updateActiveSection);
    window.addEventListener('wheel', handleSectionWheel, { passive: false });
    updateActiveSection();
    return () => {
      window.removeEventListener('scroll', handlePageScroll, true);
      window.removeEventListener('resize', updateActiveSection);
      window.removeEventListener('wheel', handleSectionWheel);
      window.clearTimeout(wheelUnlock);
      window.clearTimeout(tickerTimeout);
      container.classList.remove('is-page-scrolling');
    };
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      block: 'start',
    });
  };

  const showSidebar = activeSectionId !== 'hero-section' && activeSectionId !== 'about-section';

  return (
    <div className="snap-container" ref={containerRef}>

      {/* ПЛАВАЮЩАЯ НАВИГАЦИЯ */}
      <nav className={`frutiger-bubble-nav ${showSidebar ? 'visible' : ''}`} aria-label="Разделы портфолио" inert={!showSidebar}>
        {portfolioNavItems.map((item, index) => (
          <button
            key={item.id}
            type="button"
            className={`aero-bubble-btn ${activeSectionId === item.id ? 'active' : ''}`}
            onClick={() => scrollToSection(item.id)}
            title={item.title}
            aria-label={`${index + 1}. ${item.title}`}
            aria-current={activeSectionId === item.id ? 'location' : undefined}
          >
            {index + 1}
          </button>
        ))}
      </nav>

      {/* СЕКЦИЯ 1: HERO */}
      <section className="snap-section hero-section" id="hero-section">
        <header className="header-nav-aero">
          <button className="aero-glass-btn" onClick={() => scrollToSection('about-section')}>ОБО МНЕ</button>
          <button className="aero-glass-btn" onClick={() => scrollToSection('stay-slay-section')}>РАБОТЫ</button>
          <button className="aero-glass-btn" onClick={() => setIsModalOpen(true)}>СВЯЗАТЬСЯ</button>
        </header>
        <img src={headerImage} alt="Портфолио Ильи" className="hero-background-img" />
        <button type="button" className="scroll-next-arrow hero-scroll-arrow" aria-label="Перейти к разделу «Обо мне»" onClick={() => scrollToSection('about-section')}>↓</button>
      </section>

      {/* СЕКЦИЯ 2: ОБО МНЕ */}
      <section className="snap-section hero-section" id="about-section">
        <img src={aboutBg} alt="About Background" className="hero-background-img" />
        <div className="about-page-wrapper">
          <div className="about-card-modern">
            <h1 className="about-title">Обо мне</h1>
            <div className="about-row">
              <p className="about-text">Меня зовут Илья. Я графический дизайнер из Новосибирска. Работаю с полиграфией и создаю графику для цифровых проектов.</p>
            </div>
            <div className="about-divider" />
            <div className="about-row column">
              <span className="about-tag">[ ТЕКУЩАЯ РАБОТА ]</span>
              <p className="about-text">Работаю в типографии. В CorelDRAW верстаю и адаптирую этикетки для продуктов, напитков и косметики. Готовлю макеты к флексопечати с учётом размеров, контура высечки и требований к цвету.</p>
            </div>
            <div className="about-divider" />
            <div className="about-row column">
              <span className="about-tag">[ ПРЕДЫДУЩИЙ ОПЫТ ]</span>
              <p className="about-text">В Forward Development создавал рекламную графику, иллюстрации и элементы интерфейсов. Разработал визуальную концепцию и отрисовал графику для 12 обучающих мини-игр «Forward. Дорога без опасности», оформлял плакаты и стенды для «Интерактивной автошколы». Самостоятельно доводил задачи до готовых материалов для публикации и печати, создавал 2D-анимацию в After Effects.</p>
            </div>
            <div className="about-divider" />
            <div className="about-tools">CORELDRAW - ADOBE PHOTOSHOP - ADOBE ILLUSTRATOR - AFTER EFFECTS - FIGMA</div>
          </div>
        </div>
        <div className="scroll-next-arrow hero-scroll-arrow" onClick={() => scrollToSection('stay-slay-section')}>↓</div>
      </section>

      <div className="blue-ticker-banner">
        <div className="ticker-track">
          <span>РЕКЛАМНЫЕ КРЕАТИВЫ • РЕКЛАМНЫЕ КРЕАТИВЫ • РЕКЛАМНЫЕ КРЕАТИВЫ • РЕКЛАМНЫЕ КРЕАТИВЫ • РЕКЛАМНЫЕ КРЕАТИВЫ • РЕКЛАМНЫЕ КРЕАТИВЫ • РЕКЛАМНЫЕ КРЕАТИВЫ • РЕКЛАМНЫЕ КРЕАТИВЫ</span>
        </div>
      </div>

      <section className="snap-section case-section" id="stay-slay-section" aria-labelledby="stay-slay-title">
        <CaseDecor left={decor3Left} right={decor3Right} />
        <div className="app-container">
          <div className="section-title">1. РЕКЛАМНЫЕ КРЕАТИВЫ</div>
          <CaseBlockStaySlay />
        </div>
        <button
          type="button"
          className="scroll-next-arrow hero-scroll-arrow"
          aria-label="К кейсу Monster Energy Candy"
          onClick={() => scrollToSection('creative-section')}
        >
          ↓
        </button>
      </section>

      {/* СЕКЦИЯ 4а: КЕЙС MONSTER ENERGY CANDY */}
      <section className="snap-section case-section" id="creative-section">
        <CaseDecor left={decor1Left} right={decor1Right} />
        <div className="app-container">
          <div className="section-title">1. РЕКЛАМНЫЕ КРЕАТИВЫ</div>
          <CaseBlockCandy />
        </div>
        <div className="scroll-next-arrow hero-scroll-arrow" onClick={() => scrollToSection('alta-section')}>↓</div>
      </section>

      <div className="blue-ticker-banner">
        <div className="ticker-track">
          <span>РЕКЛАМНЫЕ КРЕАТИВЫ • РЕКЛАМНЫЕ КРЕАТИВЫ • РЕКЛАМНЫЕ КРЕАТИВЫ • РЕКЛАМНЫЕ КРЕАТИВЫ • РЕКЛАМНЫЕ КРЕАТИВЫ • РЕКЛАМНЫЕ КРЕАТИВЫ • РЕКЛАМНЫЕ КРЕАТИВЫ • РЕКЛАМНЫЕ КРЕАТИВЫ</span>
        </div>
      </div>

      {/* СЕКЦИЯ 4б: КЕЙС ALTA HOTEL */}
      <section className="snap-section case-section" id="alta-section">
        <CaseDecor left={decor2Left} right={decor2Right} />
        <div className="app-container">
          <CaseBlock />
        </div>
        <div className="scroll-next-arrow hero-scroll-arrow" onClick={() => scrollToSection('labels-section')}>↓</div>
      </section>

      <div className="blue-ticker-banner">
        <div className="ticker-track">
          <span>{Array(8).fill('ЭТИКЕТКИ ДЛЯ ПЕЧАТИ').join(' • ')}</span>
        </div>
      </div>

      <section className="snap-section case-section" id="labels-section" aria-labelledby="labels-title">
        <CaseDecor left={decor3Left} right={decor3Right} />
        <div className="app-container">
          <div className="case-glass-block">
            <div className="case-header">
              <div className="case-title-section">
                <h2 className="case-subtitle" id="labels-title">Этикетки для печати</h2>
                <p className="case-description">Рабочие макеты из типографии для продуктов, напитков и косметики</p>
              </div>
              <button type="button" className="case-open-btn" onClick={() => setIsLabelCaseOpen(true)}>Открыть</button>
            </div>
            <div className="case-preview-grid labels-preview-grid">
              {labelWorks.map((work, index) => (
                <button
                  key={work.img}
                  type="button"
                  className="case-preview-item"
                  onClick={() => setSelectedLabelIndex(index)}
                >
                  <img src={work.img} alt={work.title} loading="lazy" />
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="scroll-next-arrow hero-scroll-arrow" onClick={() => scrollToSection('creative-works-section')}>↓</div>
      </section>

      <div className="blue-ticker-banner">
        <div className="ticker-track">
          <span>РЕКЛАМНЫЕ КРЕАТИВЫ • РЕКЛАМНЫЕ КРЕАТИВЫ • РЕКЛАМНЫЕ КРЕАТИВЫ • РЕКЛАМНЫЕ КРЕАТИВЫ • РЕКЛАМНЫЕ КРЕАТИВЫ • РЕКЛАМНЫЕ КРЕАТИВЫ • РЕКЛАМНЫЕ КРЕАТИВЫ • РЕКЛАМНЫЕ КРЕАТИВЫ</span>
        </div>
      </div>

      {/* СЕКЦИЯ 4в: ОСТАЛЬНЫЕ РЕКЛАМНЫЕ КРЕАТИВЫ */}
      <section className="snap-section work-gallery-section" id="creative-works-section">
        <CaseDecor left={decor4Left} right={decor4Right} />
        <div className="app-container">
          <div className="section-title">1. РЕКЛАМНЫЕ КРЕАТИВЫ</div>
          <div className="vector-grid">
            {creativeWorks.map((work, index) => (
              <div
                key={work.id}
                className="vector-card aero-card doc-card"
                onClick={() => { if (work.isPdf) setSelectedPdf(work.file); else setSelectedCreativeIndex(index); }}
              >
                <div className="vector-img-wrapper">
                  <img src={work.img} alt={work.title} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '10px' }} />
                </div>
                <span className="doc-card-title" style={{ marginTop: '12px' }}>{work.title}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="scroll-next-arrow hero-scroll-arrow" onClick={() => scrollToSection('vector-section')}>↓</div>
      </section>

      <div className="blue-ticker-banner">
        <div className="ticker-track">
          <span>ВЕКТОРНАЯ ГРАФИКА • ВЕКТОРНАЯ ГРАФИКА • ВЕКТОРНАЯ ГРАФИКА • ВЕКТОРНАЯ ГРАФИКА • ВЕКТОРНАЯ ГРАФИКА • ВЕКТОРНАЯ ГРАФИКА</span>
        </div>
      </div>

      {/* СЕКЦИЯ 8: 2. ВЕКТОРНАЯ ГРАФИКА */}
      <section className="snap-section work-gallery-section" id="vector-section">
        <div className="app-container">
          <div className="section-title">2. ВЕКТОРНАЯ ГРАФИКА</div>
          <div className="vector-grid">
            {vectorWorks.map((work, index) => (
              <div key={work.id} className="vector-card aero-card" onClick={() => setSelectedImageIndex(index)}>
                <div className="vector-img-wrapper"><img src={work.img} alt={work.title} /></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* МОДАЛЬНЫЕ ОКНА */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-content aero-card" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setIsModalOpen(false)}>×</button>
            <div className="section-titles">СВЯЗАТЬСЯ</div>
            <div className="contact-buttons-container">
              <a href="https://t.me/qwexkmmk" target="_blank" rel="noreferrer" className="circle-contact-btn tg-btn"><span>TG</span></a>
              <a href="https://hh.ru/resume/0a43e06dff0bc693600039ed1f674b584c344c" target="_blank" rel="noreferrer" className="circle-contact-btn hh-btn"><span>HH</span></a>
            </div>
          </div>
        </div>
      )}

      {isLabelCaseOpen && (
        <CaseDetail
          theme="labels"
          sections={labelSections}
          initialSection={labelSections[0].id}
          onClose={() => setIsLabelCaseOpen(false)}
        />
      )}

      {selectedLabelIndex !== null && (
        <div className="image-modal-overlay" onClick={() => setSelectedLabelIndex(null)} onWheel={(e) => e.stopPropagation()}>
          <button type="button" className="nav-arrow left-arrow" aria-label="Предыдущая этикетка" onClick={(e) => { e.stopPropagation(); stepLabel(-1); }}>‹</button>
          <div className="image-modal-wrapper" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-close-btn" aria-label="Закрыть" onClick={() => setSelectedLabelIndex(null)}>×</button>
            <ZoomableImage key={selectedLabelIndex} src={labelWorks[selectedLabelIndex].img} alt={labelWorks[selectedLabelIndex].title} />
          </div>
          <button type="button" className="nav-arrow right-arrow" aria-label="Следующая этикетка" onClick={(e) => { e.stopPropagation(); stepLabel(1); }}>›</button>
        </div>
      )}

      {selectedCreativeIndex !== null && (
        <div className="image-modal-overlay" onClick={() => setSelectedCreativeIndex(null)}>
          <button className="nav-arrow left-arrow" onClick={showPrevCreative}>‹</button>
          <div className="image-modal-wrapper" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setSelectedCreativeIndex(null)}>×</button>
            <ZoomableImage src={creativeWorks[selectedCreativeIndex].img} alt={creativeWorks[selectedCreativeIndex].title} />
          </div>
          <button className="nav-arrow right-arrow" onClick={showNextCreative}>›</button>
        </div>
      )}

      {selectedImageIndex !== null && (
        <div className="image-modal-overlay" onClick={() => setSelectedImageIndex(null)}>
          <button className="nav-arrow left-arrow" onClick={showPrevImage}>‹</button>
          <div className="image-modal-wrapper" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setSelectedImageIndex(null)}>×</button>
            <ZoomableImage src={vectorWorks[selectedImageIndex].img} alt={vectorWorks[selectedImageIndex].title} />
          </div>
          <button className="nav-arrow right-arrow" onClick={showNextImage}>›</button>
        </div>
      )}

      {selectedPdf !== null && (
        <div className="pdf-modal-overlay" onClick={() => setSelectedPdf(null)}>
          <div className="pdf-modal-wrapper" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setSelectedPdf(null)}>×</button>
            <iframe src={`${selectedPdf}#toolbar=1`} title="PDF Viewer" width="100%" height="100%" />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
