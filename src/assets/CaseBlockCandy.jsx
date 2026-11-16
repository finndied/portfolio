import { useState } from 'react';
import CaseDetail from './CaseDetail';

import imgCandyHero from './candy/candy-hero.png';
import imgVisualConcept from './candy/visual-concept.png';
import imgPackaging from './candy/packaging.png';
import imgAi3d from './candy/3d.png';
import imgAdvertising from './candy/advertising.png';
import imgDigitalCreative from './candy/digital-creative.png';

// Превью-сетка (9 превью)
const previewList = [
    { sectionId: 'candy-hero', img: imgCandyHero },
    { sectionId: 'candy-visual', img: imgVisualConcept },
    { sectionId: 'candy-packaging', img: imgPackaging },
    { sectionId: 'candy-advertising', img: imgAdvertising },
    { sectionId: 'candy-ai3d', img: imgAi3d },
    { sectionId: 'candy-digital', img: imgDigitalCreative },
    { sectionId: 'candy-ai3d', img: imgAi3d },
    { sectionId: 'candy-packaging', img: imgPackaging },
    { sectionId: 'candy-hero', img: imgCandyHero },
];

// ─────────────────────────────────────────────────────────────────────────────
// Секции детального просмотра
// ─────────────────────────────────────────────────────────────────────────────
const candySections = [
    {
        id: 'candy-hero',
        title: 'MONSTER ENERGY CANDY',
        subtitle: 'Visual Concept · 3D · AI Generation · Advertising',
        description: 'Концептуальная рекламная кампания для Monster Energy Candy',
        year: '2026 · Concept Project',
        image: imgCandyHero,
    },
    {
        id: 'candy-context',
        title: '01. КОНТЕКСТ',
        content: [
            'Monster Energy Candy.',
            'Концептуальная конфета в эстетике Monster Energy Ultra Rosa, объединяющая характер бренда, визуальную энергию продукта и эстетику современной digital-рекламы.',
            'Задача проекта — создать 3D-визуал продукта и рекламную систему, которая выглядела бы как полноценная коммерческая кампания.',
        ],
    },
    {
        id: 'candy-task',
        title: '02. ЗАДАЧА',
        content: [
            'Требовалось создать 3D-визуальный образ нового продукта и несколько рекламных коммуникаций на его основе.',
            'Основные задачи',
            '01. Разработать форму конфеты.',
            '02. Создать упаковку и продуктовый визуал.',
            '03. Сформировать единую визуальную концепцию.',
            '04. Создать рекламные композиции и баннеры.',
        ],
    },
    {
        id: 'candy-visual',
        title: '03. ВИЗУАЛЬНАЯ КОНЦЕПЦИЯ',
        content: [
            'От идеи к продукту.',
            'Концепция строилась как последовательность: брендовый символ — форма конфеты — упаковка — 3D-объект.',
        ],
        image: imgVisualConcept,
    },
    {
        id: 'candy-packaging',
        title: '04. УПАКОВКА',
        content: [
            'Следующим этапом 3D-продукт был перенесён в упаковочную концепцию.',
            'Упаковка повторяет визуальный язык продукта:',
            'Ultra Rosa pink — конфета — metallic details — Monster identity',
        ],
        image: imgPackaging,
    },
    {
        id: 'candy-ai3d',
        title: '05. AI + 3D',
        content: [
            'AI использовался как инструмент для ускорения визуальной разработки и создания рекламных сцен.',
            '01. Создание и поиск подходящей визуальной среды.',
            '02. Разработка конфеты.',
            '03. Объединение 3D-продукта, фона и дополнительных элементов.',
        ],
        image: imgAi3d,
    },
    {
        id: 'candy-advertising',
        title: '06. ADVERTISING CAMPAIGN',
        image: imgAdvertising,
        layout: 'portrait',
        aspectRatio: '4 / 5',
    },
    {
        id: 'candy-digital',
        title: '07. DIGITAL CREATIVE',
        image: imgDigitalCreative,
        layout: 'portrait',
        aspectRatio: '2 / 3',
    },
    {
        id: 'candy-reflection',
        title: '08. REFLECTION',
        content: [
            'В результате была разработана цельная визуальная концепция вымышленного продукта, объединяющая 3D-моделирование, AI-generated imagery, предметную композицию и рекламный дизайн.',
        ],
        image: imgCandyHero,
    },
];

const CaseBlockCandy = () => {
    const [openSection, setOpenSection] = useState(null);
    const handleOpenCase = (sectionId) => setOpenSection(sectionId ?? candySections[0].id);

    return (
        <>
            <div className="case-glass-block">
                <div className="case-header">
                    <div className="case-title-section">
                        <h3 className="case-subtitle">Кейс MONSTER ENERGY CANDY</h3>
                        <p className="case-description">
                            [Visual Concept, 3D, AI Generation, Advertising]
                        </p>
                    </div>
                    <button className="case-open-btn" onClick={() => handleOpenCase(null)}>
                        Открыть
                    </button>
                </div>

                <div className="case-preview-grid">
                    {previewList.map((item, index) => (
                        <button
                            type="button"
                            key={index}
                            className="case-preview-item"
                            onClick={() => handleOpenCase(item.sectionId)}
                        >
                            <img src={item.img} alt={candySections.find((section) => section.id === item.sectionId).title} />
                        </button>
                    ))}
                </div>
            </div>

            {openSection && (
                <CaseDetail
                    theme="candy"
                    sections={candySections}
                    initialSection={openSection}
                    onClose={() => setOpenSection(null)}
                />
            )}
        </>
    );
};

export default CaseBlockCandy;
