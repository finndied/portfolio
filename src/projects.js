const img = (file, alt, caption, zoom = false) => ({ file: file + '.webp', alt, caption, zoom })
const vid = (file, title, caption = title) => ({ file: file + '.mp4', alt: title, caption })
const row = (items, layout, title) => ({ items, layout, title })
const chapter = (id, title, text, ...rows) => ({ id, title, text, rows })

const cards = [
  ['dexter', 'Декстер'], ['succession', 'Наследники'], ['walking-dead', 'Ходячие мертвецы'],
  ['hannibal', 'Ганнибал'], ['akira', 'Акира'], ['spirited-away', 'Унесённые призраками'],
  ['mononoke', 'Принцесса Мононоке'], ['leon', 'Леон'], ['taxi', 'Такси'], ['saw', 'Пила'],
]

const kinotaro = {
  slug: 'kinotaro',
  title: 'Кинотаро',
  subtitle: 'Карты, которые помогают выбрать, что посмотреть',
  cover: img('kinotaro-kv', 'Ключевой визуал «Кинотаро». Карта «Акира» в синем ночном переулке. Слева — «Что посмотреть?»'),
  hero: vid('kinotaro-main', 'Главный ролик кампании', null),
  facts: [
    ['Формат', 'независимый концепт для Okko'],
    ['Направления', 'коммуникационный дизайн, дизайн колоды, упаковка, моушн'],
  ],
  intro: 'Когда не знаешь, что посмотреть, вытяни карту. Каждый аркан предлагает фильм, сериал или анимацию.',
  chapters: [
    chapter('card', 'Как устроена карта',
      'Слева на карте «Акира» — капсула, символ фильма, справа — Башня, символ аркана. Сверху стоит его номер XVI. На рубашке остаётся вопрос «Что посмотреть?».',
      row([vid('kinotaro-card', 'Видеоразбор карты «Акира»', null)]),
      row([
        img('card-akira', 'Лицевая сторона карты «Акира» с капсулой, номером XVI и Башней', 'Лицевая сторона · Акира', true),
        img('card-back', 'Синяя рубашка карты с вопросом «Что посмотреть?»', 'Рубашка', true),
      ], 'card-spread')),
    chapter('deck', 'Колода и символы',
      'У всех десяти карт общая схема. В двух роликах видны оба набора иконок: символы арканов и отсылки к фильмам и сериалам.',
      row(cards.map(([key, title]) => img('card-' + key, 'Карта «' + title + '»', undefined, true)), 'original-deck'),
      row([vid('kinotaro-arcana', 'Арканы таро'), vid('kinotaro-symbols', 'Символы кино')], 'square-duo')),
    chapter('packaging', 'Упаковка',
      'На лицевой стороне коробки — вопрос «Что посмотреть?», на обратной — MMXXVI. Пенал с колодой выдвигается снизу за тканевую ленту.',
      row([vid('box-opening', 'Открытие коробки', null)]),
      row([
        img('box-front', 'Лицевая сторона коробки с надписью «Что посмотреть?»', 'Лицевая сторона', true),
        img('box-back', 'Обратная сторона коробки с надписью MMXXVI', 'Обратная сторона', true),
      ], 'packaging-views')),
    chapter('campaign', 'Адаптации',
      'Вопрос «Что посмотреть?» и силуэт карты переходят на изогнутый экран, в пост и digital-баннеры.',
      row([vid('kinotaro-billboard', 'Изогнутый билборд · «Акира» · мокап', null)]),
      row([vid('story-spirited-motion', 'Сторис «Унесённые призраками»'), vid('story-leon-motion', 'Сторис «Леон»')], 'story-duo'),
      row([img('banner-wide', 'Горизонтальный баннер с вопросом «Что посмотреть?» и веером карт', undefined, true)]),
      row([
        img('kinotaro-post', 'Пост «Что посмотреть?» с тремя картами', 'Пост', true),
        img('banner-tall', 'Вертикальный баннер с веером карт и призывом вытянуть карту', 'Вертикальный баннер', true),
      ], 'portrait-duo')),
  ],
  outro: vid('kinotaro-finale', 'Пролёт синих рубашек карт', null),
  role: 'Концепция, дизайн колоды, упаковки и материалов кампании.',
}


const altaImg = (file, alt, caption) => img('hotel-alta-' + file, alt, caption, true)
const alta = {
  slug: 'alta-hotel', title: 'ALTA HOTEL',
  subtitle: 'Брендинг и визуальная коммуникация концептуального отеля в Новосибирске',
  meta: 'Концепт · Айдентика, digital, полиграфия · 2026',
  theme: 'dark',
  cover: altaImg('hotel-main', 'Вечерний фасад концептуального отеля ALTA'),
  chapters: [
    chapter('direction', 'Характер городского отеля',
      'ALTA объединяет проживание, гастрономию, SPA и городские впечатления. В основе визуального направления — архитектура, тёмное дерево, камень и холодный городской пейзаж.',
      row([altaImg('moodboard', 'Мудборд отеля: архитектура и интерьеры')])),
    chapter('identity', 'Знак и палитра',
      'Геометрический знак построен вокруг стилизованной буквы A. На физических носителях он может быть золотым, на фотографиях — белым, а на других поверхностях — графитовым.',
      row([altaImg('logo', 'Варианты логотипа ALTA'), altaImg('color', 'Фирменная палитра ALTA')], 'pair')),
    chapter('campaign', 'Офферы и социальные сети',
      'Офферы номеров, ресторана и SPA построены по общей схеме: эмоциональный визуал, короткое преимущество, конкретное предложение и действие.',
      row(['reklamniy-banner','reklamniy-banner-2','reklamniy-banner-3'].map((key,i) => altaImg(key, 'Рекламный оффер ' + (i+1))), 'triple'),
      row(Array.from({ length: 6 }, (_, index) => altaImg('karusel-' + (index + 1), 'Карусель ALTA, слайд ' + (index + 1))), 'carousel', 'Карусель'),
      row([altaImg('stories','Сторис о ресторане ALTA'), altaImg('stories-2','Сторис о баре ALTA')], 'stories', 'Сторис')),
    chapter('print', 'Ресторан и гостевой опыт',
      'В меню фактура дерева и глубокие бордовые оттенки сочетаются с фотографиями блюд. Тот же визуальный язык работает на предметах, с которыми гость встречается в отеле.',
      row([altaImg('menyu-obshee', 'Разворот меню ресторана ALTA')]),
      row([altaImg('print-na-fartuke','Логотип на фартуке','Фартук'),altaImg('prezentaciya-vizitki','Визитки ALTA','Визитки')], 'pair'),
      row([altaImg('tablichka-na-dver','Дверные таблички','Таблички на дверь'),altaImg('prezentaciya-podarochnogo-nabora','Подарочный набор ALTA','Подарочный набор')], 'pair')),
  ],
}

const staySlayImg = (file, alt, caption) => img('stay-slay-' + file, alt, caption, true)
const ozonSlides = {
  cover: 'Обложка', details: 'Детали худи', patch: 'Фирменный патч',
  colors: 'Три расцветки', fit: 'Посадка на модели', sizes: 'Размерная сетка', ozon: 'Мокап в выдаче Ozon',
}
const variants = [['white','Белое худи'], ['black','Чёрное худи'], ['orange','Оранжевое худи']]
const staySlay = {
  slug: 'stay-slay', title: 'STAY SLAY', short: 'STAY SLAY',
  subtitle: 'Карточки одежды для Ozon',
  meta: 'Концепт · Айдентика и маркетплейс · 2026',
  cover: staySlayImg('cover', 'Объёмный фиолетовый логотип STAY SLAY'),
  chapters: [
    chapter('product-cards', 'Худи оверсайз в трёх цветах',
      'Обложка помогает распознать модель в выдаче. Фото показывает посадку и детали, а схема связывает мерки на изделии с цифрами в таблице.',
      ...variants.map(([color, label]) => row(Object.entries(ozonSlides)
        .filter(([key]) => key !== 'colors' || color === 'white')
        .map(([key,title]) => staySlayImg(color + '-' + key, label + ' · ' + title, title)), 'carousel', label))),
    chapter('identity', 'Айдентика уличной одежды',
      'Граффити-леттеринг, монограмма SS и фиолетовый акцент связывают фирменный стиль с карточками товаров, фирменным чеком и аксессуарами.',
      row([
        staySlayImg('concept','Концепция бренда и фиолетовая монограмма SS'),
        staySlayImg('moodboard','Коллаж с референсами из скейткультуры, граффити и музыкальной сцены'),
        staySlayImg('identity','Логотип, монограмма, палитра, шрифт и фирменный чек'),
        staySlayImg('merchandise','Брелоки, жетон-открывашка и скрепки-заколки с монограммой STAY SLAY'),
      ], 'stack')),
  ],
}

const candy = {
  slug: 'monster-energy-candy', title: 'Monster Energy Candy',
  subtitle: 'Концепт продукта в эстетике Monster Energy Ultra Rosa',
  meta: 'Независимый концепт · Упаковка, 3D и рекламные материалы · 2026',
  cover: img('candy-candy-hero','Промоизображение концептуальной конфеты Monster Energy Candy'),
  chapters: [
    chapter('product', 'От символа к форме конфеты',
      'Фирменный символ задаёт форму конфеты. Розовый цвет Ultra Rosa и металлические детали переходят с продукта на упаковку.',
      row([img('candy-visual-concept','Эскизы формы конфеты и палитра'), img('candy-packaging','Варианты упаковки с розовым цветом и металлическими деталями')], 'pair')),
    chapter('render', 'Предметный визуал',
      '3D-модель использована как основа для продуктовых композиций. Генеративные инструменты помогли подобрать визуальную среду и разработать рекламные сцены.',
      row([img('candy-3d','Форма конфеты в трёх ракурсах')]),
      row([img('candy-advertising','Печатный рекламный макет','Рекламный макет',true),
           img('candy-digital-creative','Вертикальный цифровой макет','Digital',true)],'pair')),
  ],
}

const label = (n, title) => img('labels-refresh-' + n, title, title, true)
const labels = {
  slug: 'print-labels', title: 'Этикетки для печати', subtitle: 'Рабочие макеты для продуктов, напитков и косметики',
  meta: 'Полиграфия · Рабочие материалы типографии',
  cover: img('labels-refresh-5259', 'Van Classen: этикетка сливочного масла «Традиционное»', null, true),
  chapters: [
    chapter('drinks', 'Напитки', null,
      row([label(5258, 'Толмачёвская пивоварня · НСК → Петербург'),
           label(5257, 'Толмачёвская пивоварня · НСК → Лагерборг')], 'pair'),
      row([label(5249, 'Самый сок')], 'portrait')),
    chapter('food', 'Продукты', null,
      row([label(5256, 'Лавка · Рваная говядина'),
           label(5255, 'Лавка · Гречка с куриным филе'),
           label(5254, 'Лавка · Плов с говядиной')], 'triple'),
      row([label(5253, 'Волков · Свиные сардельки'),
           label(5252, 'Волков · Бедро су-вид'),
           label(5251, 'Волков · Обыкновенные сардельки')], 'triple'),
      row([label(5250, 'Печенье «Лихачёвское Нежное»'),
           label(5246, 'Van Classen · Творог 9%')], 'pair')),
    chapter('cosmetics', 'Косметика', null,
      row([label(5248, 'Unipector · Этикетка косметического средства'),
           label(5247, 'Biotime · Azelaic Smart Peel')], 'pair')),
  ],
}

const vectorRows = [
  [['01_01_02','Безопасная дистанция'],['01_01_07','Контроль давления в шинах']],
  [['01_01_09','Зеркала и поле зрения'],['01_01_12','Состояния водителя'],['01_01_13','Отвлекающие факторы']],
  [['03','Грузовик на дороге'],['04','Элементы кабины грузовика']],
  [['05','Дорожная ситуация'],['06','Скорость, погода и тормозной путь']],
]
const vector = ([key,title]) => img('vector-' + key,title,title,true)
const illustration = {
  slug: 'vector-graphics', title: 'Учебная графика', subtitle: 'Иллюстрации и экраны учебных мини-игр',
  meta: 'Векторная графика · Adobe Illustrator',
  cover: img('vector-08','Обзор экранов учебных мини-игр',null,true),
  chapters: [
    chapter('road','Схемы и ситуации на дороге','Примеры векторных иллюстраций для учебных материалов в Adobe Illustrator.',
      ...vectorRows.map((items) => row(items.map(vector),items.length === 2 ? 'pair' : 'triple'))),
    chapter('scenes','Сюжетные сцены', null,
      row([['03_09_01','Сцена общения'],['03_10_10','Мимика персонажей']].map(vector),'pair'),
      row([['03_10_19','Диалог персонажей'],['03_10_20','Продолжение диалога']].map(vector),'pair')),
    chapter('games','Экраны мини-игр', null,
      row([['02','Экраны учебной мини-игры'],['07','Расстановка объектов на перекрёстке'],['09','Экран учебного симулятора']].map(vector),'triple')),
  ],
}

const motion = {
  slug: 'motion', title: 'Видеомонтаж', subtitle: 'Ролики, монтаж и анимация',
  meta: 'Видеомонтаж и моушн',
  cover: img('motion-2','Кадр из анимации дорожной схемы'),
  chapters: [
    chapter('explainers','Объясняющие ролики',null,
      row([vid('motion-1','Устройство электросамоката')]), row([vid('motion-2','Видео для автоюриста')])),
    chapter('promo','Проморолики',null,
      row([vid('motion-3','Видео для авиакомпании S7')],'portrait'),
      row([vid('motion-4','Проморолик для Siberian Wellness')])),
  ],
}

export const projects = [kinotaro, alta, staySlay, candy, labels, illustration, motion]



