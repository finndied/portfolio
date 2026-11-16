import { useState } from 'react';
import CaseDetail from './CaseDetail';

import imgHero        from './hotel-alta/hotel-main.png';
import imgMoodboard   from './hotel-alta/moodboard.png';
import imgColorSystem from './hotel-alta/color.png';
import imgLogo        from './hotel-alta/logo.png';
import imgMenu        from './hotel-alta/print/menyu-obshee.png';
import imgNabor       from './hotel-alta/print/prezentaciya-podarochnogo-nabora.png';
import imgVizitka     from './hotel-alta/color.png';
import imgGuestExperience1 from './hotel-alta/print/print-na-fartuke.png';
import imgGuestExperience2 from './hotel-alta/print/prezentaciya-vizitki.png';
import imgGuestExperience3 from './hotel-alta/print/tablichka-na-dver.png';
import imgGuestExperience4 from './hotel-alta/print/prezentaciya-podarochnogo-nabora.png';
import imgStories1 from './hotel-alta/socials/stories.png';
import imgStories2 from './hotel-alta/socials/stories-2.png';
import imgKarusel1 from './hotel-alta/socials/karusel-1.png';
import imgKarusel2 from './hotel-alta/socials/karusel-2.png';
import imgKarusel3 from './hotel-alta/socials/karusel-3.png';
import imgKarusel4 from './hotel-alta/socials/karusel-4.png';
import imgKarusel5 from './hotel-alta/socials/karusel-5.png';
import imgKarusel6 from './hotel-alta/socials/karusel-6.png';
import imgOffer1    from './hotel-alta/socials/reklamniy-banner.png';
import imgOffer2    from './hotel-alta/socials/reklamniy-banner-2.png';
import imgOffer3    from './hotel-alta/socials/reklamniy-banner-3.png';

const caseSections = [
    {
        id: 'hero',
        title: 'ALTA HOTEL',
        description: 'Брендинг и визуальная коммуникация концептуального 5★ lifestyle-отеля в Новосибирске',
        year: '2026 · Concept Project',
        content: [
            'ALTA — концептуальный современный отель в Новосибирске, объединяющий проживание, гастрономию, SPA и городские впечатления.',
            'Задача проекта — разработать визуальную систему, которая одинаково органично работает в digital-среде, полиграфии, рекламе, сувенирной продукции и физическом пространстве отеля.',
        ],
        image: imgHero,
    },
    {
        id: 'context',
        title: '01. КОНТЕКСТ',
        content: [
            'ALTA позиционируется как современный городской отель с эстетикой quiet luxury и локальным характером.',
            'Отель объединяет:',
            'Rooms · Restaurant · SPA · Bar · Events',
            'Основная аудитория — гости города, деловые путешественники и люди, которые выбирают отель не только для проживания, но и как пространство для отдыха.',
        ],
    },
    {
        id: 'task',
        title: '02. ЗАДАЧА',
        content: [
            'Требовалось создать цельную визуальную систему, которую можно масштабировать на все основные точки контакта с гостем.',
            'Основные задачи',
            '01. Создать узнаваемую айдентику.',
            '02. Передать ощущение современной премиальности без избыточной декоративности.',
            '03. Связать цифровые и физические носители одной системой.',
            '04. Сделать визуальный язык достаточно гибким для разных подразделений отеля.',
        ],
    },
    {
        id: 'direction',
        title: '03. НАПРАВЛЕНИЕ',
        content: [
            'Вместо прямолинейного визуального образа Сибири я выбрал более сдержанную интерпретацию.',
            'Не горы, медведи, орнаменты, а: архитектура · тёмное дерево · камень · холодный городской пейзаж · спокойная роскошь.',
            'Так бренд остаётся современным и премиальным, но сохраняет связь с местом.',
            'Moodboard отражает визуальные референсы, которые легли в основу айдентики и коммуникации ALTA:',
        ],
        image: imgMoodboard,
    },
    {
        id: 'colors',
        title: '04. ЦВЕТОВАЯ СИСТЕМА',
        content: [
            'Gold: #DFB763',
            'Ink: #171817',
            'Wine: #5C121C',
            'Cream: #F1ECE4',
        ],
        image: imgColorSystem,
    },
    {
        id: 'logo',
        title: '05. ЛОГОТИП',
        content: [
            'Основой айдентики стал геометрический знак, построенный вокруг стилизованной буквы A.',
            'Знак состоит из нескольких геометрических элементов и может существовать самостоятельно без названия бренда.',
            'Логотип не имеет одного фиксированного цвета и был спроектирован как адаптивный элемент айдентики, а не как знак, привязанный к одному цвету.',
            'Он может менять цвет в зависимости от носителя: золото — премиальная физическая среда · белый — фотографии / dark background · графит — различные поверхности',
        ],
        image: imgLogo,
    },
    {
        id: 'advertising',
        title: '06. ADVERTISING OFFER',
        content: [
            'Универсальная система рекламных офферов для продвижения разных направлений ALTA.',
            'Для кампаний была разработана отдельная визуальная система, которая адаптируется под разные продукты бренда: номера, ресторан, SPA, специальные предложения и другие сервисы.',
            'Основной принцип: эмоциональный визуал — короткое преимущество — конкретный оффер — действие.',
            'Система позволяет сохранять единый стиль ALTA, меняя содержание и визуальный акцент в зависимости от продвигаемого направления.',
        ],
        images: [imgOffer1, imgOffer2, imgOffer3],
        layout: 'grid-3',
        aspectRatio: '4 / 5',
    },
    {
        id: 'social-carousel',
        title: '07. SOCIAL MEDIA',
        subtitle: 'Карусель',
        images: [imgKarusel1, imgKarusel2, imgKarusel3, imgKarusel4, imgKarusel5, imgKarusel6],
        layout: 'grid-3',
        aspectRatio: '4 / 5',
    },
    {
        id: 'social-stories',
        title: '07. SOCIAL MEDIA',
        subtitle: 'Сторис',
        images: [imgStories1, imgStories2],
        layout: 'grid-2',
        aspectRatio: '9 / 16',
    },
    {
        id: 'menu',
        title: '08. RESTAURANT MENU',
        content: [
            'Меню ресторана.',
            'В основе дизайна меню — текстура натурального дерева, глубокие бордово-коричневые оттенки, чёрные тарелки и выразительные фотографии блюд. Визуал сочетает брутальный и премиальный характер.',
        ],
        image: imgMenu,
    },
    {
        id: 'guest-experience',
        title: '09. GUEST EXPERIENCE',
        images: [imgGuestExperience1, imgGuestExperience2, imgGuestExperience3, imgGuestExperience4],
        layout: 'grid-2',
    },
    {
        id: 'reflection',
        title: '10. REFLECTION',
        content: [
            'Главной задачей было не создать отдельный набор красивых носителей, а выстроить систему, способную сохранять характер бренда при масштабировании на разные форматы и среды.',
            'В результате сформирована масштабируемая визуальная система, которая объединяет коммуникацию отеля, ресторана, SPA и гостевого опыта в единый бренд.',
        ],
    },
];

const CaseBlock = () => {
    const [openSection, setOpenSection] = useState(null);
    const handleOpenCase = (sectionId) => setOpenSection(sectionId ?? caseSections[0].id);

    const previewImages = [
        { id: 'hero',             img: imgHero },
        { id: 'logo',             img: imgLogo },
        { id: 'advertising',      img: imgOffer1 },
        { id: 'social-carousel',  img: imgKarusel1 },
        { id: 'social-carousel',  img: imgKarusel2 },
        { id: 'social-carousel',  img: imgKarusel3 },
        { id: 'menu',             img: imgMenu },
        { id: 'guest-experience', img: imgVizitka },
        { id: 'guest-experience', img: imgNabor },
    ];

    return (
        <>
            <div className="case-glass-block">
                <div className="case-header">
                    <div className="case-title-section">
                        <h3 className="case-subtitle">Кейс ALTA HOTEL</h3>
                        <p className="case-description">
                            [Social media, Digital banner, Print, Merch & Souvenir, Hotel campaign]
                        </p>
                    </div>
                    <button className="case-open-btn" onClick={() => handleOpenCase(null)}>
                        Открыть
                    </button>
                </div>

                <div className="case-preview-grid">
                    {previewImages.map((item, index) => (
                        <button
                            type="button"
                            key={index}
                            className="case-preview-item"
                            onClick={() => handleOpenCase(item.id)}
                        >
                            <img src={item.img} alt={caseSections.find((section) => section.id === item.id).title} />
                        </button>
                    ))}
                </div>
            </div>

            {openSection && (
                <CaseDetail
                    theme="alta"
                    sections={caseSections}
                    initialSection={openSection}
                    onClose={() => setOpenSection(null)}
                />
            )}
        </>
    );
};

export default CaseBlock;
