/* =========================================================
   ОБЩИЕ ДАННЫЕ: ТУРЫ И МЕСТА
   ========================================================= */

const TOURS = [
  {
    id: 'mir',
    title: 'Мирский замок + Несвиж',
    region: 'Минская область',
    days: 2,
    tags: ['museum', 'nature', 'gastro'],
    transportTo: 'car',
    transportIn: 'walk',
    food: ['national'],
    basePrice: 180,
    entertainmentScore: 9,
    cover: 'https://images.unsplash.com/photo-1584559133583-7c4a23ac46ff?auto=format&fit=crop&w=1200&q=80',
    lat: 53.4513, lng: 26.4730,
    schedule: [
      { day: 1, items: [
        ['08:00', 'Выезд из Минска'],
        ['10:00', 'Экскурсия в Мирском замке'],
        ['13:00', 'Обед (национальная кухня)'],
        ['15:00', 'Прогулка по парку'],
        ['18:00', 'Заселение в гостиницу']
      ]},
      { day: 2, items: [
        ['09:00', 'Завтрак'],
        ['10:30', 'Несвижский замок'],
        ['13:00', 'Обед'],
        ['15:00', 'Возвращение в Минск']
      ]}
    ],
    cost: { transport: 40, food: 50, tickets: 30, hotel: 60 },
    includes: ['Транспорт', 'Проживание', 'Экскурсии', 'Завтраки'],
    excludes: ['Обеды и ужины (кроме указанных)', 'Личные расходы', 'Сувениры']
  },
  {
    id: 'brest',
    title: 'Брестская крепость и Беловежская пуща',
    region: 'Брестская область',
    days: 2,
    tags: ['museum', 'nature'],
    transportTo: 'train',
    transportIn: 'public',
    food: ['national', 'fastfood'],
    basePrice: 160,
    entertainmentScore: 8,
    cover: 'https://images.unsplash.com/photo-1547036967-23d11aacaee0?auto=format&fit=crop&w=1200&q=80',
    lat: 52.0976, lng: 23.7341,
    schedule: [
      { day: 1, items: [
        ['07:00', 'Поезд Минск → Брест'],
        ['11:00', 'Брестская крепость'],
        ['14:00', 'Обед'],
        ['16:00', 'Прогулка по Советской'],
        ['19:00', 'Ужин, гостиница']
      ]},
      { day: 2, items: [
        ['08:00', 'Завтрак, выезд в Пущу'],
        ['10:00', 'Беловежская пуща'],
        ['13:00', 'Обед'],
        ['16:00', 'Возвращение']
      ]}
    ],
    cost: { transport: 35, food: 45, tickets: 40, hotel: 40 },
    includes: ['Поезд', 'Проживание', 'Экскурсии', 'Завтраки'],
    excludes: ['Обеды и ужины', 'Личные расходы']
  },
  {
    id: 'grodno',
    title: 'Гродно: старый город и замки',
    region: 'Гродненская область',
    days: 1,
    tags: ['museum', 'gastro', 'park'],
    transportTo: 'bus',
    transportIn: 'walk',
    food: ['national'],
    basePrice: 85,
    entertainmentScore: 7,
    cover: 'https://images.unsplash.com/photo-1600870877563-3b1eaeea5bc9?auto=format&fit=crop&w=1200&q=80',
    lat: 53.6667, lng: 23.8333,
    schedule: [
      { day: 1, items: [
        ['08:00', 'Автобус Минск → Гродно'],
        ['12:00', 'Старый замок'],
        ['14:00', 'Обед'],
        ['15:30', 'Новый замок и Коложа'],
        ['18:00', 'Прогулка по Советской'],
        ['20:00', 'Возвращение']
      ]}
    ],
    cost: { transport: 30, food: 35, tickets: 20, hotel: 0 },
    includes: ['Автобус', 'Экскурсии', 'Обед'],
    excludes: ['Ужин', 'Личные расходы']
  },
  {
    id: 'minsk',
    title: 'Минск за выходные: ТРЦ, кино и парки',
    region: 'Минск',
    days: 1,
    tags: ['mall', 'cinema', 'park'],
    transportTo: 'car',
    transportIn: 'public',
    food: ['fastfood', 'vegetarian'],
    basePrice: 60,
    entertainmentScore: 6,
    cover: 'https://images.unsplash.com/photo-1561542112-1c4cb86e3db2?auto=format&fit=crop&w=1200&q=80',
    lat: 53.9082, lng: 27.5494,
    schedule: [
      { day: 1, items: [
        ['10:00', 'Парк Победы'],
        ['12:00', 'ТРЦ Galleria, обед'],
        ['15:00', 'Киносеанс'],
        ['18:00', 'Прогулка по Немиге']
      ]}
    ],
    cost: { transport: 10, food: 30, tickets: 20, hotel: 0 },
    includes: ['Транспорт', 'Билет в кино'],
    excludes: ['Питание', 'Личные расходы']
  },
  {
    id: 'vitebsk',
    title: 'Витебск: Шагал и набережная',
    region: 'Витебская область',
    days: 2,
    tags: ['museum', 'park', 'gastro'],
    transportTo: 'train',
    transportIn: 'walk',
    food: ['national', 'vegetarian'],
    basePrice: 140,
    entertainmentScore: 8,
    cover: 'https://images.unsplash.com/photo-1519677100203-a0e668c92439?auto=format&fit=crop&w=1200&q=80',
    lat: 55.1953, lng: 30.2056,
    schedule: [
      { day: 1, items: [
        ['07:00', 'Поезд Минск → Витебск'],
        ['11:00', 'Музей Шагала'],
        ['14:00', 'Обед'],
        ['16:00', 'Набережная, арт-объекты'],
        ['19:00', 'Ужин, гостиница']
      ]},
      { day: 2, items: [
        ['09:00', 'Завтрак'],
        ['10:00', 'Успенский собор'],
        ['13:00', 'Обед'],
        ['15:00', 'Возвращение']
      ]}
    ],
    cost: { transport: 30, food: 40, tickets: 25, hotel: 45 },
    includes: ['Поезд', 'Проживание', 'Экскурсии', 'Завтраки'],
    excludes: ['Обеды и ужины', 'Личные расходы']
  },
  {
    id: 'nesvizh',
    title: 'Несвижский замок: выходные у Радзивиллов',
    region: 'Минская область',
    days: 1,
    tags: ['museum', 'park', 'gastro'],
    transportTo: 'car',
    transportIn: 'walk',
    food: ['national'],
    basePrice: 100,
    entertainmentScore: 8,
    cover: 'https://images.unsplash.com/photo-1569945880941-6f48b0c1b8ae?auto=format&fit=crop&w=1200&q=80',
    lat: 53.2228, lng: 26.6764,
    schedule: [
      { day: 1, items: [
        ['08:00', 'Выезд из Минска'],
        ['10:30', 'Экскурсия по Несвижскому замку'],
        ['13:00', 'Обед'],
        ['15:00', 'Прогулка по парку'],
        ['17:30', 'Возвращение']
      ]}
    ],
    cost: { transport: 30, food: 35, tickets: 35, hotel: 0 },
    includes: ['Транспорт', 'Экскурсия', 'Обед'],
    excludes: ['Личные расходы', 'Сувениры']
  }
];

const PLACES = [
  {
    id: 'mir-castle',
    name: 'Мирский замок',
    category: 'Достопримечательность',
    city: 'Мир',
    address: 'г. Мир, ул. Красноармейская, 2',
    lat: 53.4513, lng: 26.4730,
    hours: '10:00 – 18:00 (ежедневно)',
    ticket: '12 BYN',
    cover: 'https://images.unsplash.com/photo-1584559133583-7c4a23ac46ff?auto=format&fit=crop&w=1400&q=80',
    facts: [
      'Замок построен в начале XVI века и входит в список Всемирного наследия ЮНЕСКО.',
      'Стены сложены из кирпича, толщина кладки достигает 3 метров.'
    ],
    famousVisitors: ['Николай II (по преданию, посещал окрестности)', 'Адам Мицкевич (воспел Мирский край)'],
    nearby: [
      { name: 'Мирский пруд', type: 'Прогулка', distance: '200 м' },
      { name: 'Кафе «У фонтана»', type: 'Кафе', distance: '300 м' }
    ],
    toilets: [
      { name: 'Туалет у входа в замок', distance: '50 м', hours: '10:00–18:00', free: true }
    ],
    transport: [
      { name: 'Остановка «Мирский замок»', routes: 'автобус №6', interval: '20 мин' }
    ],
    photoSpots: [
      { name: 'Смотровая у пруда', note: 'Классический ракурс с отражением' },
      { name: 'Ворота замка', note: 'Утренний свет — лучший' }
    ]
  },
  {
    id: 'galleria',
    name: 'ТРЦ Galleria Minsk',
    category: 'ТРЦ',
    city: 'Минск',
    address: 'пр-т Победителей, 9',
    lat: 53.9082, lng: 27.5494,
    hours: '10:00 – 22:00',
    ticket: 'Бесплатно',
    cover: 'https://images.unsplash.com/photo-1561542112-1c4cb86e3db2?auto=format&fit=crop&w=1400&q=80',
    facts: [
      'Один из крупнейших ТРЦ Беларуси — более 300 магазинов.',
      'На крыше — смотровая с видом на Свислочь.'
    ],
    famousVisitors: ['Звёзды кинофестиваля «Лістапад»'],
    nearby: [
      { name: 'Кинотеатр Silver Screen', type: 'Кино', distance: 'внутри ТРЦ' },
      { name: 'Парк Победы', type: 'Парк', distance: '800 м' }
    ],
    toilets: [
      { name: 'Бесплатные санузлы на каждом этаже', distance: '0 м', hours: '10:00–22:00', free: true }
    ],
    transport: [
      { name: 'Ст. м. «Немига»', routes: 'метро, автобусы', interval: '5 мин' },
      { name: 'Остановка «Galleria»', routes: 'автобус №1, 100', interval: '10 мин' }
    ],
    photoSpots: [
      { name: 'Смотровая на крыше', note: 'Закат над Свислочью' },
      { name: 'Фонтан перед входом', note: 'Вечерняя подсветка' }
    ]
  },
  {
    id: 'shagal',
    name: 'Музей Марка Шагала',
    category: 'Музей',
    city: 'Витебск',
    address: 'ул. Покровская, 11',
    lat: 55.1953, lng: 30.2056,
    hours: '10:00 – 18:00 (кроме пн)',
    ticket: '8 BYN',
    cover: 'https://images.unsplash.com/photo-1519677100203-a0e668c92439?auto=format&fit=crop&w=1400&q=80',
    facts: [
      'Музей в доме, где прошло детство художника.',
      'Экспозиция включает личные вещи и подлинные гравюры.'
    ],
    famousVisitors: ['Марк Шагал (родился здесь)', 'Ив Сен-Лоран'],
    nearby: [
      { name: 'Арт-центр Марка Шагала', type: 'Галерея', distance: '250 м' },
      { name: 'Набережная Витьбы', type: 'Прогулка', distance: '600 м' }
    ],
    toilets: [
      { name: 'Туалет музея', distance: '0 м', hours: '10:00–18:00', free: false }
    ],
    transport: [
      { name: 'Остановка «Покровская»', routes: 'трамвай №4, автобус №7', interval: '12 мин' }
    ],
    photoSpots: [
      { name: 'Фасад музея', note: 'Мурал с ангелом Шагала' },
      { name: 'Арт-центр', note: 'Инсталляция «Летающие влюблённые»' }
    ]
  },
  {
    id: 'art-museum',
    name: 'Национальный художественный музей',
    category: 'Музей',
    city: 'Минск',
    address: 'ул. Ленина, 20',
    lat: 53.9013, lng: 27.5580,
    hours: '11:00 – 19:00 (кроме вт)',
    ticket: '10 BYN',
    cover: 'https://images.unsplash.com/photo-1564399579883-451a5d44ec08?auto=format&fit=crop&w=1400&q=80',
    facts: [
      'Крупнейшее собрание белорусского искусства — более 30 000 экспонатов.',
      'Хранит коллекцию икон XVI–XVIII веков.'
    ],
    famousVisitors: ['Сальвадор Дали (выставка работ)', 'Мстислав Ростропович'],
    nearby: [
      { name: 'Оперный театр', type: 'Театр', distance: '400 м' },
      { name: 'Парк Янки Купалы', type: 'Парк', distance: '500 м' }
    ],
    toilets: [
      { name: 'Санузел музея', distance: '0 м', hours: '11:00–19:00', free: true }
    ],
    transport: [
      { name: 'Ст. м. «Купаловская»', routes: 'метро', interval: '3 мин' }
    ],
    photoSpots: [
      { name: 'Здание музея', note: 'Классический фасад в стиле модерн' }
    ]
  },
  {
    id: 'kamenets',
    name: 'Каменецкая вежа',
    category: 'Достопримечательность',
    city: 'Каменец',
    address: 'г. Каменец, ул. Замковая',
    lat: 52.4022, lng: 23.8095,
    hours: '09:00 – 18:00',
    ticket: '6 BYN',
    cover: 'https://images.unsplash.com/photo-1547036967-23d11aacaee0?auto=format&fit=crop&w=1400&q=80',
    facts: [
      'Построена в XIII веке — старейшая кирпичная башня Беларуси.',
      'Высота башни — 30 метров, стены толщиной 2,5 м.'
    ],
    famousVisitors: ['Князь Владимир Василькович (основатель)'],
    nearby: [
      { name: 'Беловежская пуща', type: 'Природа', distance: '30 км' }
    ],
    toilets: [
      { name: 'Туалет у башни', distance: '100 м', hours: '09:00–18:00', free: true }
    ],
    transport: [
      { name: 'Остановка «Каменец»', routes: 'автобус из Бреста', interval: '60 мин' }
    ],
    photoSpots: [
      { name: 'Смотровая у башни', note: 'Панорама города' }
    ]
  },
  {
    id: 'nesvizh-castle',
    name: 'Несвижский замок',
    category: 'Достопримечательность',
    city: 'Несвиж',
    address: 'г. Несвиж, ул. Замковая, 2',
    lat: 53.2228, lng: 26.6764,
    hours: '09:00 – 18:00',
    ticket: '14 BYN',
    cover: 'https://images.unsplash.com/photo-1569945880941-6f48b0c1b8ae?auto=format&fit=crop&w=1400&q=80',
    facts: [
      'Резиденция рода Радзивиллов, внесена в список ЮНЕСКО.',
      'В замке хранится одна из крупнейших библиотек Великого княжества Литовского.'
    ],
    famousVisitors: ['Бона Сфорца', 'Ян III Собеский'],
    nearby: [
      { name: 'Парк Радзивиллов', type: 'Парк', distance: '100 м' },
      { name: 'Ратуша Несвижа', type: 'Достопримечательность', distance: '600 м' }
    ],
    toilets: [
      { name: 'Туалет на территории замка', distance: '0 м', hours: '09:00–18:00', free: true }
    ],
    transport: [
      { name: 'Автобусная остановка «Несвиж»', routes: 'автобус из Минска', interval: '45 мин' }
    ],
    photoSpots: [
      { name: 'Замковый пруд', note: 'Отражение замка на рассвете' },
      { name: 'Внутренний двор', note: 'Арки и галереи' }
    ]
  },
  {
    id: 'kino-minsk',
    name: 'Кинотеатр Silver Screen',
    category: 'Кино',
    city: 'Минск',
    address: 'пр-т Победителей, 9 (Galleria)',
    lat: 53.9082, lng: 27.5494,
    hours: '10:00 – 23:00',
    ticket: 'от 12 BYN',
    cover: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1400&q=80',
    facts: [
      'Один из самых современных кинотеатров Минска.',
      'Здесь проходят премьеры белорусских фильмов.'
    ],
    famousVisitors: ['Режиссёры кинофестиваля «Лістапад»'],
    nearby: [
      { name: 'ТРЦ Galleria', type: 'ТРЦ', distance: 'внутри' },
      { name: 'Ресторан «Васильки»', type: 'Ресторан', distance: '300 м' }
    ],
    toilets: [
      { name: 'Санузлы ТРЦ', distance: '0 м', hours: '10:00–22:00', free: true }
    ],
    transport: [
      { name: 'Ст. м. «Немига»', routes: 'метро', interval: '5 мин' }
    ],
    photoSpots: [
      { name: 'Кинозал IMAX', note: 'Атмосферные кадры афиш' }
    ]
  },
  {
    id: 'rest-vasilki',
    name: 'Ресторан «Васильки»',
    category: 'Ресторан',
    city: 'Минск',
    address: 'пр-т Независимости, 16',
    lat: 53.8945, lng: 27.5520,
    hours: '10:00 – 23:00',
    ticket: 'Средний чек 25 BYN',
    cover: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=80',
    facts: [
      'Сеть ресторанов национальной белорусской кухни.',
      'Здесь подают драники, мачанку и холодник.'
    ],
    famousVisitors: ['Иностранные делегации'],
    nearby: [
      { name: 'Национальный художественный музей', type: 'Музей', distance: '500 м' },
      { name: 'Парк Янки Купалы', type: 'Парк', distance: '600 м' }
    ],
    toilets: [
      { name: 'Санузел ресторана', distance: '0 м', hours: '10:00–23:00', free: true }
    ],
    transport: [
      { name: 'Ст. м. «Купаловская»', routes: 'метро', interval: '3 мин' }
    ],
    photoSpots: [
      { name: 'Интерьер в стиле белорусской хаты', note: 'Национальный колорит' }
    ]
  }
];

/* =========================================================
   ХЕЛПЕРЫ
   ========================================================= */
function getTourById(id) {
  return TOURS.find(t => t.id === id);
}

function getPlaceById(id) {
  return PLACES.find(p => p.id === id);
}

function tourCost(tour, people = 1, days = null) {
  const d = days ?? tour.days;
  const perPerson = tour.basePrice * d;
  return { perPerson, total: perPerson * people };
}

function money(n) {
  return n.toLocaleString('ru-RU') + ' BYN';
}

const TAG_LABELS = {
  museum: 'Музеи', nature: 'Природа', park: 'Парки',
  mall: 'ТРЦ', cinema: 'Кино', gastro: 'Гастрономия'
};

const FOOD_LABELS = {
  national: 'Национальная кухня',
  vegetarian: 'Вегетарианское',
  fastfood: 'Фастфуд',
  halal: 'Халяль'
};
