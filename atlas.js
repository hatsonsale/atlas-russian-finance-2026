'use strict';

/* ==================== CONFIGURATION ==================== */

const SECTORS = {
  cbr:     { label: 'Банк России', colorVar: '--cat-cbr', hexLight: '#007EB6', hexDark: '#38BDF8' },
  gov:     { label: 'Минфин и власть', colorVar: '--cat-gov', hexLight: '#676ADA', hexDark: '#8B92FF' },
  banks:   { label: 'Крупные банки', colorVar: '--cat-banks', hexLight: '#FF923E', hexDark: '#FFB06B' },
  fintech: { label: 'Финтех и маркетплейсы', colorVar: '--cat-fintech', hexLight: '#E1118C', hexDark: '#F472B6' },
  moex:    { label: 'Мосбиржа и Финуслуги', colorVar: '--cat-moex', hexLight: '#FF0508', hexDark: '#FF4D50' },
  market:  { label: 'Брокеры и аналитики', colorVar: '--cat-market', hexLight: '#8D5FFF', hexDark: '#A379FF' },
  insure:  { label: 'Страхование и НПФ', colorVar: '--cat-insure', hexLight: '#27A764', hexDark: '#34D399' },
  media:   { label: 'Рейтинги и финмедиа', colorVar: '--cat-media', hexLight: '#75A023', hexDark: '#A3CE4C' }
};

const EDGE_META = {
  ally:     { label: 'Совместная работа', short: 'работа', hexLight: '#27A764', hexDark: '#34D399' },
  conflict: { label: 'Публичные споры', short: 'спор', hexLight: '#FF0508', hexDark: '#FF4D50' },
  career:   { label: 'Карьера и школа', short: 'карьера', hexLight: '#007EB6', hexDark: '#38BDF8' },
  stage:    { label: 'Общая сцена и форумы', short: 'сцена', hexLight: '#8D5FFF', hexDark: '#A379FF' }
};

const ORBIT = {
  cx: 1365,
  cy: 635,
  r: 158,
  title: 'МОСБИРЖА × ФИНУСЛУГИ',
  subtitle: 'Экосистема рынка капитала',
  members: ['shvetsov', 'zhidkov', 'alutin', 'blokhin', 'krekoten']
};

// Axes coordinates: ax (-1 = dovish/growth .. +1 = hawkish/tight), ay (-1 = classic/regulator .. +1 = digital/marketplace)
// Portrait traits: f (female), g (glasses), b (beard/mustache), h (hair style 0..4)
const PEOPLE = [
  {
    "id": "nabiullina",
    "name": "Эльвира Набиуллина",
    "org": "Банк России",
    "sector": "cbr",
    "hub": true,
    "x": 745,
    "y": 290,
    "ax": 0.92,
    "ay": -0.78,
    "role": "Председатель Банка России",
    "aliases": "",
    "bio": [
      "Возглавляет Банк России и его Совет директоров. На Финансовом конгрессе 1 июля 2026 года обсуждала с Германом Грефом состояние экономики и темпы снижения ключевой ставки."
    ],
    "roleSource": "https://cbr.ru/about_br/dir",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://duma.gov.ru/multimedia/photo/95781/#slider-95781-95776",
      "record": "https://commons.wikimedia.org/wiki/File:Elvira_Nabiullina_2023.jpg",
      "author": "Государственная дума",
      "license": "https://creativecommons.org/licenses/by/4.0/",
      "label": "CC BY 4.0"
    }
  },
  {
    "id": "zabotkin",
    "name": "Алексей Заботкин",
    "org": "Банк России",
    "sector": "cbr",
    "hub": true,
    "x": 640,
    "y": 165,
    "ax": 0.96,
    "ay": -0.68,
    "role": "Заместитель председателя ЦБ (ДКП)",
    "aliases": "",
    "bio": [],
    "roleSource": "https://cbr.ru/about_br/bankstructute/",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://www.cbr.ru/about_br/bankstructute/zabotkinab/",
      "record": "https://www.cbr.ru/about_br/bankstructute/zabotkinab/",
      "author": "Банк России"
    }
  },
  {
    "id": "chistyukhin",
    "name": "Владимир Чистюхин",
    "org": "Банк России",
    "sector": "cbr",
    "hub": true,
    "x": 880,
    "y": 205,
    "ax": 0.55,
    "ay": -0.52,
    "role": "Первый заместитель председателя ЦБ",
    "aliases": "",
    "bio": [],
    "roleSource": "https://cbr.ru/about_br/dir",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://www.cbr.ru/about_br/chistyukhinvv/",
      "record": "https://www.cbr.ru/about_br/chistyukhinvv/",
      "author": "Банк России"
    }
  },
  {
    "id": "polyakova",
    "name": "Ольга Полякова",
    "org": "Банк России",
    "sector": "cbr",
    "hub": false,
    "x": 530,
    "y": 235,
    "ax": 0.72,
    "ay": -0.84,
    "role": "Заместитель председателя ЦБ (надзор)",
    "aliases": "",
    "bio": [],
    "roleSource": "https://cbr.ru/about_br/bankstructute/",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://www.cbr.ru/about_br/polyakovaov/",
      "record": "https://www.cbr.ru/about_br/polyakovaov/",
      "author": "Банк России"
    }
  },
  {
    "id": "danilova",
    "name": "Елизавета Данилова",
    "org": "Банк России",
    "sector": "cbr",
    "hub": false,
    "x": 590,
    "y": 365,
    "ax": 0.85,
    "ay": -0.72,
    "role": "Директор департамента финстабильности ЦБ",
    "aliases": "",
    "bio": [],
    "roleSource": "https://cbr.ru/about_br/dir",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://www.cbr.ru/about_br/bankstructute/dfs/danilovaeo/",
      "record": "https://www.cbr.ru/about_br/bankstructute/dfs/danilovaeo/",
      "author": "Банк России"
    }
  },
  {
    "id": "danilov_cb",
    "name": "Александр Данилов",
    "org": "Банк России",
    "sector": "cbr",
    "hub": false,
    "x": 470,
    "y": 145,
    "ax": 0.78,
    "ay": -0.62,
    "role": "Директор департамента банковского регулирования и аналитики Банка России",
    "aliases": "",
    "bio": [],
    "roleSource": "https://cbr.ru/about_br/bankstructute/",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://www.cbr.ru/about_br/bankstructute/dbra/danilovas/",
      "record": "https://www.cbr.ru/about_br/bankstructute/dbra/danilovas/",
      "author": "Банк России"
    }
  },
  {
    "id": "mamuta",
    "name": "Михаил Мамута",
    "org": "Банк России",
    "sector": "cbr",
    "hub": false,
    "x": 855,
    "y": 345,
    "ax": 0.48,
    "ay": -0.35,
    "role": "Заместитель председателя Банка России с 10 июня 2026 года",
    "aliases": "",
    "bio": [
      "Назначен заместителем председателя Банка России с 10 июня 2026 года. Входит в Совет директоров. Курирует защиту прав потребителей и финансовую доступность."
    ],
    "roleSource": "https://www.cbr.ru/about_br/mamutamv/",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://www.cbr.ru/about_br/mamutamv/",
      "record": "https://www.cbr.ru/about_br/mamutamv/",
      "author": "Банк России"
    }
  },
  {
    "id": "kahrumanova",
    "name": "Зульфия Кахруманова",
    "org": "Банк России",
    "sector": "cbr",
    "hub": false,
    "x": 740,
    "y": 425,
    "ax": 0.35,
    "ay": 0.25,
    "role": "Заместитель председателя Банка России",
    "aliases": "",
    "bio": [],
    "roleSource": "https://cbr.ru/about_br/bankstructute/kakhrumanovazn/",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://cbr.ru/about_br/bankstructute/kakhrumanovazn/",
      "record": "https://cbr.ru/about_br/bankstructute/kakhrumanovazn/",
      "author": "Банк России"
    }
  },
  {
    "id": "tremasov",
    "name": "Кирилл Тремасов",
    "org": "Банк России",
    "sector": "cbr",
    "hub": false,
    "x": 750,
    "y": 100,
    "ax": 0.88,
    "ay": -0.55,
    "role": "Советник председателя Банка России",
    "aliases": "",
    "bio": [],
    "roleSource": "https://cdn.forumvostok.ru/upload/docs/2026/programme/%D0%92%D0%AD%D0%A426_%D0%98%D1%82%D0%BE%D0%B3%D0%BE%D0%B2%D1%8B%D0%B9.pdf#page=15",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://events.vedomosti.ru/speakers/tremasov-kirill-11787",
      "record": "https://events.vedomosti.ru/speakers/tremasov-kirill-11787",
      "author": "Ведомости. Конференции"
    }
  },
  {
    "id": "skorobogatova",
    "name": "Ольга Скоробогатова",
    "org": "ВТБ (экс-ЦБ)",
    "sector": "cbr",
    "hub": false,
    "x": 605,
    "y": 500,
    "ax": 0.15,
    "ay": 0.32,
    "role": "Первый заместитель президента — председателя правления ВТБ (назначена в марте 2025 года)",
    "aliases": "",
    "bio": [
      "Ушла с поста первого заместителя председателя Банка России в декабре 2024 года. В марте 2025 года набсовет ВТБ утвердил её на должность первого заместителя президента — председателя правления."
    ],
    "roleSource": "https://www.interfax.ru/business/1013029",
    "roleAudit": "Исторический срез или уточнённая формулировка",
    "photoCredit": {
      "source": "https://www.rbc.ru/rbcfreenews/67d010269a7947d999960ca7",
      "record": "https://www.rbc.ru/rbcfreenews/67d010269a7947d999960ca7",
      "author": "РБК"
    }
  },
  {
    "id": "siluanov",
    "name": "Антон Силуанов",
    "org": "Минфин России",
    "sector": "gov",
    "hub": true,
    "x": 1085,
    "y": 170,
    "ax": 0.42,
    "ay": -0.85,
    "role": "Министр финансов Российской Федерации",
    "aliases": "",
    "bio": [],
    "roleSource": "https://www.moex.com/n99547?nt=106",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://kremlin.ru/catalog/persons/282/events/61643/photos",
      "record": "https://commons.wikimedia.org/wiki/File:Anton_Siluanov_(2019-09-25).jpg",
      "author": "Пресс-служба Президента России",
      "license": "https://creativecommons.org/licenses/by/4.0/",
      "label": "CC BY 4.0"
    }
  },
  {
    "id": "moiseev",
    "name": "Алексей Моисеев",
    "org": "Минфин России",
    "sector": "gov",
    "hub": false,
    "x": 1230,
    "y": 135,
    "ax": 0.3,
    "ay": -0.72,
    "role": "Заместитель министра финансов РФ",
    "aliases": "",
    "bio": [],
    "roleSource": "https://www.moex.com/n99547?nt=106",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://events.vedomosti.ru/speakers/moiseev-aleksei-545",
      "record": "https://events.vedomosti.ru/speakers/moiseev-aleksei-545",
      "author": "Ведомости. Конференции"
    }
  },
  {
    "id": "chebeskov",
    "name": "Иван Чебесков",
    "org": "Минфин России",
    "sector": "gov",
    "hub": false,
    "x": 1195,
    "y": 265,
    "ax": 0.12,
    "ay": -0.22,
    "role": "Заместитель министра финансов РФ",
    "aliases": "",
    "bio": [],
    "roleSource": "https://www.napf.ru/news/napf_news_market/obshchee-sobranie-chlenov-sro-napf/",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://iclrc.ru/ru/experts/416",
      "record": "https://iclrc.ru/ru/experts/416",
      "author": "Международный центр правовой экспертизы"
    }
  },
  {
    "id": "reshetnikov",
    "name": "Максим Решетников",
    "org": "Минэкономразвития",
    "sector": "gov",
    "hub": true,
    "x": 965,
    "y": 100,
    "ax": -0.82,
    "ay": -0.62,
    "role": "Министр экономического развития РФ",
    "aliases": "",
    "bio": [],
    "roleSource": "https://www.moex.com/n99547?nt=106",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://kremlin.ru/events/president/news/53817/photos",
      "record": "https://commons.wikimedia.org/wiki/File:Maxim_Reshetnikov_(2017-02-06)_1.jpg",
      "author": "Пресс-служба Президента России",
      "license": "https://creativecommons.org/licenses/by/4.0/",
      "label": "CC BY 4.0"
    }
  },
  {
    "id": "oreshkin",
    "name": "Максим Орешкин",
    "org": "Администрация Президента",
    "sector": "gov",
    "hub": false,
    "x": 995,
    "y": 255,
    "ax": -0.25,
    "ay": -0.58,
    "role": "Заместитель руководителя Администрации Президента",
    "aliases": "",
    "bio": [],
    "roleSource": "https://letters.kremlin.ru/news/receptions/by-city/229/by-date/22.06.2026",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://kremlin.ru/catalog/persons/495/biography",
      "record": "https://commons.wikimedia.org/wiki/File:%D0%9C%D0%B0%D0%BA%D1%81%D0%B8%D0%BC_%D0%9E%D1%80%D0%B5%D1%88%D0%BA%D0%B8%D0%BD_(cropped).jpg",
      "author": "Пресс-служба Президента России",
      "license": "https://creativecommons.org/licenses/by/4.0/",
      "label": "CC BY 4.0"
    }
  },
  {
    "id": "aksakov",
    "name": "Анатолий Аксаков",
    "org": "Госдума · АБР",
    "sector": "gov",
    "hub": true,
    "x": 1070,
    "y": 365,
    "ax": -0.1,
    "ay": -0.45,
    "role": "Глава комитета Госдумы по финрынку",
    "aliases": "",
    "bio": [],
    "roleSource": "https://asros.ru/events/forum-2026/program/",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://duma.gov.ru/multimedia/photo/26555/",
      "record": "https://commons.wikimedia.org/wiki/File:Anatoly_Aksakov_2018.jpg",
      "author": "Государственная дума",
      "license": "https://creativecommons.org/licenses/by/4.0/",
      "label": "CC BY 4.0"
    }
  },
  {
    "id": "zhuravlev",
    "name": "Николай Журавлёв",
    "org": "Совет Федерации",
    "sector": "gov",
    "hub": false,
    "x": 1275,
    "y": 350,
    "ax": -0.18,
    "ay": -0.52,
    "role": "Заместитель председателя Совета Федерации",
    "aliases": "",
    "bio": [],
    "roleSource": "https://ifcongress.ru/news/60",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://senatinform.ru/news/sovet_po_razvitiyu_tsifrovoy_ekonomiki_pri_sf_vozglavil_nikolay_zhuravlyev/",
      "record": "https://senatinform.ru/news/sovet_po_razvitiyu_tsifrovoy_ekonomiki_pri_sf_vozglavil_nikolay_zhuravlyev/",
      "author": "СенатИнформ"
    }
  },
  {
    "id": "shuvalov",
    "name": "Игорь Шувалов",
    "org": "ВЭБ.РФ",
    "sector": "gov",
    "hub": false,
    "x": 1365,
    "y": 215,
    "ax": -0.35,
    "ay": -0.78,
    "role": "Председатель госкорпорации ВЭБ.РФ",
    "aliases": "",
    "bio": [],
    "roleSource": "https://www.veb.ru/enciklopediya/rukovodstvo/igor-shuvalov/",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://www.vedomosti.ru/person/1225533-shuvalov-igor",
      "record": "https://www.vedomosti.ru/person/1225533-shuvalov-igor",
      "author": "Ведомости"
    }
  },
  {
    "id": "gref",
    "name": "Герман Греф",
    "org": "Сбербанк",
    "sector": "banks",
    "hub": true,
    "x": 410,
    "y": 365,
    "ax": -0.76,
    "ay": 0.42,
    "role": "Президент, председатель правления Сбербанка",
    "aliases": "",
    "bio": [],
    "roleSource": "https://www.sberbank.com/common/img/uploaded/files/info/2026_rsbu/year/ras_for_11months2026_hue38jri_ru.pdf#page=1",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://kremlin.ru/events/president/news/64545/photos",
      "record": "https://commons.wikimedia.org/wiki/File:German_Gref_in_December_2020.png",
      "author": "Пресс-служба Президента России",
      "license": "https://creativecommons.org/licenses/by/4.0/",
      "label": "CC BY 4.0"
    }
  },
  {
    "id": "tsarev",
    "name": "Кирилл Царёв",
    "org": "Сбербанк",
    "sector": "banks",
    "hub": false,
    "x": 245,
    "y": 280,
    "ax": -0.45,
    "ay": 0.34,
    "role": "Первый заместитель председателя правления Сбербанка по розничному бизнесу",
    "aliases": "",
    "bio": [],
    "roleSource": "https://www.bfm.ru/special/pmef-2026/spage/609009",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://www.raexpert.ru/database/person/tsarev_kirill_aleksandrovich/",
      "record": "https://www.raexpert.ru/database/person/tsarev_kirill_aleksandrovich/",
      "author": "Эксперт РА"
    }
  },
  {
    "id": "vedyakhin",
    "name": "Александр Ведяхин",
    "org": "Сбербанк",
    "sector": "banks",
    "hub": false,
    "x": 325,
    "y": 190,
    "ax": -0.55,
    "ay": 0.56,
    "role": "Первый заместитель председателя правления Сбербанка",
    "aliases": "",
    "bio": [],
    "roleSource": "https://www.sberbank.ru/ru/sberpress/all/article?blockID=1303&lang=ru&newsID=9d165ac9-a4e2-47d8-88e2-22abb9ce003d&regionID=66&type=NEWS",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://commons.wikimedia.org/wiki/File:Alexander_Vedyakhin.jpg",
      "record": "https://commons.wikimedia.org/wiki/File:Alexander_Vedyakhin.jpg",
      "author": "Vesan99",
      "license": "https://creativecommons.org/licenses/by-sa/4.0/",
      "label": "CC BY-SA 4.0"
    }
  },
  {
    "id": "skvortsov",
    "name": "Тарас Скворцов",
    "org": "Сбербанк",
    "sector": "banks",
    "hub": false,
    "x": 165,
    "y": 385,
    "ax": -0.35,
    "ay": 0.05,
    "role": "Зампред правления, CFO Сбербанка",
    "aliases": "",
    "bio": [],
    "roleSource": "https://www.sberbank.com/ru/news-and-media/press-releases/article?blockID=7&lang=ru&newsID=c36443a2-8ec2-4e24-b559-920bae9177e9&regionID=77&type=NEWS",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://bosfera.ru/dossier/tarasskvortsov18220",
      "record": "https://bosfera.ru/dossier/tarasskvortsov18220",
      "author": "Банковское обозрение"
    }
  },
  {
    "id": "kostin",
    "name": "Андрей Костин",
    "org": "ВТБ",
    "sector": "banks",
    "hub": true,
    "x": 470,
    "y": 610,
    "ax": -0.84,
    "ay": -0.32,
    "role": "Президент — председатель правления ВТБ",
    "aliases": "",
    "bio": [
      "Возглавляет ВТБ. Выступил на первой пленарной дискуссии Финансового конгресса Банка России 1 июля 2026 года."
    ],
    "roleSource": "https://asros.ru/events/forum-2026/",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://state.kremlin.ru/administration/17070",
      "record": "https://commons.wikimedia.org/wiki/File:Andrei_Kostin_2012.jpeg",
      "author": "Пресс-служба Президента России",
      "license": "https://creativecommons.org/licenses/by/4.0/",
      "label": "CC BY 4.0"
    }
  },
  {
    "id": "pyanov",
    "name": "Дмитрий Пьянов",
    "org": "ВТБ",
    "sector": "banks",
    "hub": false,
    "x": 345,
    "y": 695,
    "ax": -0.72,
    "ay": -0.18,
    "role": "Первый заместитель президента — председателя правления ВТБ",
    "aliases": "",
    "bio": [],
    "roleSource": "https://www.vtb.ru/about/bank/strategy/",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://bosfera.ru/dossier/dmitriy-pyanov",
      "record": "https://bosfera.ru/dossier/dmitriy-pyanov",
      "author": "Банковское обозрение"
    }
  },
  {
    "id": "kulik",
    "name": "Вадим Кулик",
    "org": "ВТБ (2019–2026)",
    "sector": "banks",
    "hub": false,
    "x": 365,
    "y": 550,
    "ax": -0.32,
    "ay": 0.36,
    "role": "Бывший заместитель президента — председателя правления ВТБ",
    "aliases": "",
    "bio": [
      "Курировал технологическое направление ВТБ до июня 2026 года. Ранее был заместителем председателя правления Сбербанка."
    ],
    "roleSource": "https://www.interfax.ru/business/1095983",
    "roleAudit": "Исторический срез или уточнённая формулировка",
    "photoCredit": {
      "source": "https://www.rbc.ru/finances/15/06/2026/6a2fe42a9a79470ab7a33a73",
      "record": "https://www.rbc.ru/finances/15/06/2026/6a2fe42a9a79470ab7a33a73",
      "author": "РБК"
    }
  },
  {
    "id": "verkhoshinsky",
    "name": "Владимир Верхошинский",
    "org": "Альфа-Банк",
    "sector": "banks",
    "hub": true,
    "x": 275,
    "y": 495,
    "ax": -0.52,
    "ay": 0.46,
    "role": "Главный управляющий директор Альфа-Банка",
    "aliases": "",
    "bio": [],
    "roleSource": "https://alfabank.ru/corporate/alfasummit/moscow/",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://alfabank.ru/corporate/alfasummit/moscow/",
      "record": "https://commons.wikimedia.org/wiki/File:%D0%92%D0%BB%D0%B0%D0%B4%D0%B8%D0%BC%D0%B8%D1%80_%D0%92%D0%B5%D1%80%D1%85%D0%BE%D1%88%D0%B8%D0%BD%D1%81%D0%BA%D0%B8%D0%B9.jpg",
      "author": "Фотограф Альфа-Банка",
      "license": "https://creativecommons.org/licenses/by-sa/3.0/",
      "label": "CC BY-SA 3.0"
    }
  },
  {
    "id": "orlova",
    "name": "Наталия Орлова",
    "org": "Альфа-Банк",
    "sector": "banks",
    "hub": false,
    "x": 130,
    "y": 525,
    "ax": 0.32,
    "ay": -0.12,
    "role": "Главный экономист Альфа-Банка",
    "aliases": "",
    "bio": [],
    "roleSource": "https://alfabank.ru/corporate/alfasummit/moscow/",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://events.vedomosti.ru/speakers/orlova-nataliya-330",
      "record": "https://events.vedomosti.ru/speakers/orlova-nataliya-330",
      "author": "Ведомости. Конференции"
    }
  },
  {
    "id": "gusev",
    "name": "Дмитрий Гусев",
    "org": "Совкомбанк",
    "sector": "banks",
    "hub": false,
    "x": 215,
    "y": 660,
    "ax": -0.42,
    "ay": 0.12,
    "role": "Председатель правления Совкомбанка",
    "aliases": "",
    "bio": [],
    "roleSource": "https://prod-api.sovcombank.ru/finance-report/index?id=168#page=5",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://whoiswho.dp.ru/cart/person/1937408",
      "record": "https://whoiswho.dp.ru/cart/person/1937408",
      "author": "Деловой Петербург"
    }
  },
  {
    "id": "khotimsky",
    "name": "Сергей Хотимский",
    "org": "Совкомбанк",
    "sector": "banks",
    "hub": false,
    "x": 135,
    "y": 760,
    "ax": -0.58,
    "ay": 0.22,
    "role": "Сооснователь и первый зампред Совкомбанка",
    "aliases": "",
    "bio": [],
    "roleSource": "https://sovcombank.ru/articles/novosti-kompanii/na-forume-tehnologii-dobra-obsudili-sistemnuyu-podderzhku-regionalnih-nko",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://events.vedomosti.ru/speakers/hotimskii-sergei-4416",
      "record": "https://events.vedomosti.ru/speakers/hotimskii-sergei-4416",
      "author": "Ведомости. Конференции"
    }
  },
  {
    "id": "fradkov",
    "name": "Пётр Фрадков",
    "org": "ПСБ",
    "sector": "banks",
    "hub": false,
    "x": 450,
    "y": 805,
    "ax": -0.62,
    "ay": -0.46,
    "role": "Председатель ПСБ (Промсвязьбанк)",
    "aliases": "",
    "bio": [],
    "roleSource": "https://www.psbank.ru/bank/corporategovernance/board",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://events.vedomosti.ru/speakers/fradkov-petr-6729",
      "record": "https://events.vedomosti.ru/speakers/fradkov-petr-6729",
      "author": "Ведомости. Конференции"
    }
  },
  {
    "id": "shavelev",
    "name": "Алексей Щавелев",
    "org": "ПСБ",
    "sector": "banks",
    "hub": false,
    "x": 585,
    "y": 835,
    "ax": -0.28,
    "ay": 0.15,
    "role": "Старший вице-президент ПСБ (Розница)",
    "aliases": "",
    "bio": [],
    "roleSource": "https://www.moex.com/n100690?nt=106",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://alexeyshchavelev.ru/",
      "record": "https://alexeyshchavelev.ru/",
      "author": "Алексей Щавелев"
    }
  },
  {
    "id": "bliznyuk",
    "name": "Станислав Близнюк",
    "org": "Т-Технологии",
    "sector": "fintech",
    "hub": true,
    "x": 745,
    "y": 625,
    "ax": -0.36,
    "ay": 0.78,
    "role": "Президент группы «Т-Технологии» (публичная роль в ноябре 2026 года)",
    "aliases": "",
    "bio": [
      "В 2026 году выступал как президент группы «Т-Технологии». В декабре 2024 года участвовал в дне открытых дверей Центрального университета вместе с Константином Маркеловым."
    ],
    "roleSource": "https://t-j.ru/spec-20-let/",
    "roleAudit": "Исторический срез или уточнённая формулировка",
    "photoCredit": {
      "source": "https://events.vedomosti.ru/speakers/bliznuk-stanislav-1245",
      "record": "https://events.vedomosti.ru/speakers/bliznuk-stanislav-1245",
      "author": "Ведомости. Конференции"
    }
  },
  {
    "id": "potanin",
    "name": "Владимир Потанин",
    "org": "Интеррос · Т-Технологии",
    "sector": "fintech",
    "hub": false,
    "x": 625,
    "y": 715,
    "ax": -0.68,
    "ay": 0.28,
    "role": "Президент «Интерроса». В 2022 году «Интеррос» приобрёл долю в группе «Тинькофф»",
    "aliases": "",
    "bio": [],
    "roleSource": "https://interros.ru/press/releases/interros-priobretaet-dolyu-v-gruppe-tinkoff/",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://kremlin.ru/eng/events/photos/2003/02/10_163519.shtml",
      "record": "https://commons.wikimedia.org/wiki/File:Vladimir_Potanin.jpg",
      "author": "Пресс-служба Президента России",
      "license": "https://creativecommons.org/licenses/by/4.0/",
      "label": "CC BY 4.0"
    }
  },
  {
    "id": "markelov",
    "name": "Константин Маркелов",
    "org": "Т-Банк",
    "sector": "fintech",
    "hub": false,
    "x": 840,
    "y": 725,
    "ax": -0.15,
    "ay": 0.85,
    "role": "Вице-президент, директор по продукту и технологиям Т-Банка",
    "aliases": "",
    "bio": [],
    "roleSource": "https://www.cnews.ru/news/line/2026-10-07_proshche_nekuda_t-bank_predstavlyaet",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://cu.ru/accelerator",
      "record": "https://cu.ru/accelerator",
      "author": "Центральный университет"
    }
  },
  {
    "id": "kim",
    "name": "Татьяна Ким",
    "org": "РВБ · Wildberries",
    "sector": "fintech",
    "hub": true,
    "x": 725,
    "y": 860,
    "ax": -0.48,
    "ay": 0.96,
    "role": "Основательница Wildberries, глава РВБ",
    "aliases": "",
    "bio": [],
    "roleSource": "https://kit.rwb.ru/",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://commons.wikimedia.org/wiki/File:Ким_Татьяна_Владимировна.jpg",
      "record": "https://commons.wikimedia.org/wiki/File:%D0%9A%D0%B8%D0%BC_%D0%A2%D0%B0%D1%82%D1%8C%D1%8F%D0%BD%D0%B0_%D0%92%D0%BB%D0%B0%D0%B4%D0%B8%D0%BC%D0%B8%D1%80%D0%BE%D0%B2%D0%BD%D0%B0.jpg",
      "author": "РосБизнесКонсалтинг",
      "license": "https://creativecommons.org/publicdomain/zero/1.0/",
      "label": "CC0 1.0"
    }
  },
  {
    "id": "ovasapyan",
    "name": "Ваэ Овасапян",
    "org": "Ozon Финтех",
    "sector": "fintech",
    "hub": false,
    "x": 885,
    "y": 855,
    "ax": -0.34,
    "ay": 0.92,
    "role": "Руководитель финтех-направления Ozon",
    "aliases": "",
    "bio": [],
    "roleSource": "https://corp.ozon.ru/ru/sth/ozon-zapustil-investitsionnoe-napravlenie-biznesa-30599896",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://www.hse.ru/success/ovasapyan/",
      "record": "https://www.hse.ru/success/ovasapyan/",
      "author": "НИУ ВШЭ"
    }
  },
  {
    "id": "dubynin",
    "name": "Дмитрий Дубынин",
    "org": "НСПК",
    "sector": "fintech",
    "hub": false,
    "x": 935,
    "y": 555,
    "ax": 0.25,
    "ay": 0.42,
    "role": "Генеральный директор НСПК",
    "aliases": "",
    "bio": [
      "Возглавляет НСПК. Компания является оператором системы «Мир» и обеспечивает операционную обработку и платёжный клиринг СБП."
    ],
    "roleSource": "https://nspk.ru/about/contacts/requisites",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://www.rbc.ru/finances/30/05/2024/665831e99a794777557c8fa0",
      "record": "https://www.rbc.ru/finances/30/05/2024/665831e99a794777557c8fa0",
      "author": "РБК"
    }
  },
  {
    "id": "komlev",
    "name": "Владимир Комлев",
    "org": "НСПК (2014–2023)",
    "sector": "fintech",
    "hub": false,
    "x": 1055,
    "y": 650,
    "ax": 0.12,
    "ay": 0.38,
    "role": "Бывший генеральный директор НСПК",
    "aliases": "",
    "bio": [
      "Возглавлял НСПК с 2014 года до конца 2023 года. За это время компания запустила платёжную систему «Мир»."
    ],
    "roleSource": "https://www.rbc.ru/finances/24/07/2026/6a61fda59a7947af78bc05b0",
    "roleAudit": "Исторический срез или уточнённая формулировка",
    "photoCredit": {
      "source": "https://events.vedomosti.ru/speakers/komlev-vladimir-1029",
      "record": "https://events.vedomosti.ru/speakers/komlev-vladimir-1029",
      "author": "Ведомости. Конференции"
    }
  },
  {
    "id": "tolmachev",
    "name": "Владимир Толмачёв",
    "org": "Салют для бизнеса (Сбер)",
    "sector": "fintech",
    "hub": false,
    "x": 1020,
    "y": 795,
    "ax": -0.22,
    "ay": 0.72,
    "role": "Гендиректор «Салюта для бизнеса» (GigaCowork)",
    "aliases": "",
    "bio": [],
    "roleSource": "https://www.moex.com/n106434?nt=107",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://max.ru/moex/AaIcxQCDa9o",
      "record": "https://max.ru/moex/AaIcxQCDa9o",
      "author": "Московская биржа"
    }
  },
  {
    "id": "shvetsov",
    "name": "Сергей Швецов",
    "org": "Московская биржа",
    "sector": "moex",
    "hub": true,
    "x": 1295,
    "y": 570,
    "ax": 0.38,
    "ay": 0.08,
    "role": "Председатель набсовета Московской биржи",
    "aliases": "",
    "bio": [],
    "roleSource": "https://www.moex.com/n99547?nt=106",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://iclrc.ru/ru/experts/271",
      "record": "https://iclrc.ru/ru/experts/271",
      "author": "Международный центр правовой экспертизы"
    }
  },
  {
    "id": "zhidkov",
    "name": "Виктор Жидков",
    "org": "Московская биржа",
    "sector": "moex",
    "hub": true,
    "x": 1435,
    "y": 570,
    "ax": 0.18,
    "ay": 0.18,
    "role": "Председатель правления Московской биржи",
    "aliases": "",
    "bio": [],
    "roleSource": "https://www.moex.com/n76013?nt=106",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://bosfera.ru/dossier/viktor-zhidkov",
      "record": "https://bosfera.ru/dossier/viktor-zhidkov",
      "author": "Банковское обозрение"
    }
  },
  {
    "id": "alutin",
    "name": "Игорь Алутин",
    "org": "Мосбиржа · Финуслуги",
    "sector": "moex",
    "hub": false,
    "x": 1440,
    "y": 685,
    "ax": 0.02,
    "ay": 0.68,
    "role": "Старший управляющий директор Мосбиржи по розничному бизнесу и развитию электронных платформ",
    "aliases": "",
    "bio": [
      "Развивает розничный бизнес и электронные платформы Мосбиржи. В 2026 году представлял биржу при подписании соглашений с ПСБ о сервисах Финуслуг и с «Салютом для бизнеса» об ИИ-аналитике."
    ],
    "roleSource": "https://www.moex.com/n106434?nt=107",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://events.vedomosti.ru/speakers/alutin-igor-11972",
      "record": "https://events.vedomosti.ru/speakers/alutin-igor-11972",
      "author": "Ведомости. Конференции"
    }
  },
  {
    "id": "blokhin",
    "name": "Борис Блохин",
    "org": "Московская биржа",
    "sector": "moex",
    "hub": false,
    "x": 1290,
    "y": 685,
    "ax": -0.05,
    "ay": 0.26,
    "role": "Управляющий директор по фондовому рынку и цифровым активам Мосбиржи",
    "aliases": "",
    "bio": [],
    "roleSource": "https://www.moex.com/n99547?nt=106",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://bosfera.ru/dossier/borisblokhin19699",
      "record": "https://bosfera.ru/dossier/borisblokhin19699",
      "author": "Банковское обозрение"
    }
  },
  {
    "id": "krekoten",
    "name": "Владимир Крекотень",
    "org": "Московская биржа",
    "sector": "moex",
    "hub": false,
    "x": 1365,
    "y": 735,
    "ax": 0.08,
    "ay": 0.22,
    "role": "Старший управляющий директор по продажам и развитию бизнеса Мосбиржи (публичная роль в 2025 году)",
    "aliases": "",
    "bio": [],
    "roleSource": "https://www.moex.com/n93367",
    "roleAudit": "Исторический срез или уточнённая формулировка",
    "photoCredit": {
      "source": "https://bosfera.ru/press-release/vladimir-krekoten-stanet-upravlyayushchim-direktorom-mosbirzhi",
      "record": "https://bosfera.ru/press-release/vladimir-krekoten-stanet-upravlyayushchim-direktorom-mosbirzhi",
      "author": "Банковское обозрение"
    }
  },
  {
    "id": "denisov",
    "name": "Юрий Денисов",
    "org": "Экс-Мосбиржа",
    "sector": "market",
    "hub": false,
    "x": 1145,
    "y": 495,
    "ax": 0.22,
    "ay": -0.05,
    "role": "Экс-председатель правления Мосбиржи (2019–2024)",
    "aliases": "",
    "bio": [],
    "roleSource": "https://www.moex.com/n73609?nt=106",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://www.vedomosti.ru/finance/characters/2019/10/14/813691-denisov",
      "record": "https://www.vedomosti.ru/finance/characters/2019/10/14/813691-denisov",
      "author": "Ведомости"
    }
  },
  {
    "id": "timofeev",
    "name": "Алексей Тимофеев",
    "org": "НАУФОР",
    "sector": "market",
    "hub": false,
    "x": 1165,
    "y": 775,
    "ax": -0.22,
    "ay": 0.14,
    "role": "Президент НАУФОР",
    "aliases": "",
    "bio": [],
    "roleSource": "https://naufor.ru/tree.asp?n=13275",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://naufor.ru/tree.asp?n=13275",
      "record": "https://naufor.ru/tree.asp?n=13275",
      "author": "НАУФОР"
    }
  },
  {
    "id": "mikhasenko",
    "name": "Олег Михасенко",
    "org": "ФГ БКС",
    "sector": "market",
    "hub": true,
    "x": 1185,
    "y": 890,
    "ax": -0.38,
    "ay": 0.44,
    "role": "Президент финансовой группы БКС",
    "aliases": "",
    "bio": [],
    "roleSource": "https://events.vedomosti.ru/speakers/mihasenko-oleg-37493",
    "roleAudit": "Исторический срез или уточнённая формулировка",
    "photoCredit": {
      "source": "https://events.vedomosti.ru/speakers/mihasenko-oleg-37493",
      "record": "https://events.vedomosti.ru/speakers/mihasenko-oleg-37493",
      "author": "Ведомости. Конференции"
    }
  },
  {
    "id": "kochetkov",
    "name": "Владислав Кочетков",
    "org": "ФГ «Финам»",
    "sector": "market",
    "hub": false,
    "x": 1320,
    "y": 880,
    "ax": -0.45,
    "ay": 0.52,
    "role": "Президент финансовой группы «Финам»",
    "aliases": "",
    "bio": [],
    "roleSource": "https://broker.finam.ru/landing/agent/",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://events.vedomosti.ru/speakers/kochetkov-vladislav-5789",
      "record": "https://events.vedomosti.ru/speakers/kochetkov-vladislav-5789",
      "author": "Ведомости. Конференции"
    }
  },
  {
    "id": "kabakov",
    "name": "Ярослав Кабаков",
    "org": "ФГ «Финам»",
    "sector": "market",
    "hub": false,
    "x": 1455,
    "y": 875,
    "ax": -0.28,
    "ay": 0.48,
    "role": "Директор по стратегии ИК «Финам»",
    "aliases": "",
    "bio": [],
    "roleSource": "https://www.finam.ru/authors/2507/",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://www.cfo-russia.ru/meropriyatiya/speakers/24418/",
      "record": "https://www.cfo-russia.ru/meropriyatiya/speakers/24418/",
      "author": "CFO Russia"
    }
  },
  {
    "id": "zvezdochkin",
    "name": "Андрей Звездочкин",
    "org": "Атон",
    "sector": "market",
    "hub": false,
    "x": 1555,
    "y": 695,
    "ax": -0.18,
    "ay": -0.05,
    "role": "Генеральный директор ИК «Атон»",
    "aliases": "",
    "bio": [],
    "roleSource": "https://www.aton.ru/info-disclosure/",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://events.vedomosti.ru/speakers/zvezdochkin-andrei-6561",
      "record": "https://events.vedomosti.ru/speakers/zvezdochkin-andrei-6561",
      "author": "Ведомости. Конференции"
    }
  },
  {
    "id": "illarionov",
    "name": "Василий Илларионов",
    "org": "Сбербанк Управление Активами",
    "sector": "market",
    "hub": false,
    "x": 1555,
    "y": 555,
    "ax": -0.08,
    "ay": 0.08,
    "role": "Управляющий директор по развитию бизнеса «Сбербанк Управление Активами» на момент выступления",
    "aliases": "",
    "bio": [],
    "roleSource": "https://events.vedomosti.ru/speakers/illarionov-vasilii-5513",
    "roleAudit": "Историческая должность",
    "photoCredit": {
      "source": "https://events.vedomosti.ru/speakers/illarionov-vasilii-5513",
      "record": "https://events.vedomosti.ru/speakers/illarionov-vasilii-5513",
      "author": "Ведомости. Конференции"
    }
  },
  {
    "id": "kogan",
    "name": "Евгений Коган",
    "org": "ВШЭ · Bitkogan",
    "sector": "market",
    "hub": false,
    "x": 1265,
    "y": 970,
    "ax": -0.44,
    "ay": 0.58,
    "role": "Инвестбанкир и создатель проекта Bitkogan",
    "aliases": "",
    "bio": [],
    "roleSource": "https://bitkogan.com/about/",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://www.mn.ru/columnists/evgenij-kogan",
      "record": "https://www.mn.ru/columnists/evgenij-kogan",
      "author": "Московские новости"
    }
  },
  {
    "id": "smirnova",
    "name": "Наталья Смирнова",
    "org": "Number One · ФП",
    "sector": "market",
    "hub": false,
    "x": 1095,
    "y": 955,
    "ax": -0.12,
    "ay": 0.62,
    "role": "Независимый финансовый советник, эксперт по личным финансам",
    "aliases": "",
    "bio": [],
    "roleSource": "https://nomadenthusiasm.com/",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://eksmo.ru/authors/smirnova-natalya-yurevna-ID14128/",
      "record": "https://eksmo.ru/authors/smirnova-natalya-yurevna-ID14128/",
      "author": "Эксмо"
    }
  },
  {
    "id": "vyugin",
    "name": "Олег Вьюгин",
    "org": "ВШЭ · экс-Мосбиржа",
    "sector": "market",
    "hub": false,
    "x": 1495,
    "y": 425,
    "ax": 0.52,
    "ay": -0.58,
    "role": "Профессор ВШЭ · экс-глава набсовета Мосбиржи",
    "aliases": "",
    "bio": [],
    "roleSource": "https://www.hse.ru/org/persons/3978915/",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://www.government.ru/media/2008/12/9/10667/photolenta_big_photo.jpeg",
      "record": "https://commons.wikimedia.org/wiki/File:%D0%92%D1%8C%D1%8E%D0%B3%D0%B8%D0%BD_%D0%9E%D0%BB%D0%B5%D0%B3_%D0%92%D1%8F%D1%87%D0%B5%D1%81%D0%BB%D0%B0%D0%B2%D0%BE%D0%B2%D0%B8%D1%87.jpg",
      "author": "Правительство России",
      "license": "https://creativecommons.org/licenses/by/4.0/",
      "label": "CC BY 4.0"
    }
  },
  {
    "id": "donets",
    "name": "Софья Донец",
    "org": "Т-Инвестиции",
    "sector": "market",
    "hub": false,
    "x": 895,
    "y": 455,
    "ax": 0.28,
    "ay": 0.35,
    "role": "Главный экономист «Т-Инвестиций»",
    "aliases": "",
    "bio": [],
    "roleSource": "https://www.tbank.ru/invest/research/strategy/2026/",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://www.cfo-russia.ru/meropriyatiya/speakers/83650/",
      "record": "https://www.cfo-russia.ru/meropriyatiya/speakers/83650/",
      "author": "CFO Russia"
    }
  },
  {
    "id": "polevoy",
    "name": "Дмитрий Полевой",
    "org": "Астра УА",
    "sector": "market",
    "hub": false,
    "x": 1530,
    "y": 800,
    "ax": 0.44,
    "ay": -0.08,
    "role": "Директор по инвестициям «Астра УА»",
    "aliases": "",
    "bio": [],
    "roleSource": "https://astra-am.ru/strategy/rus-shares/",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://www.astra-am.ru/team/",
      "record": "https://www.astra-am.ru/team/",
      "author": "Астра Управление Активами"
    }
  },
  {
    "id": "ufimtsev",
    "name": "Евгений Уфимцев",
    "org": "ВСС · РСА",
    "sector": "insure",
    "hub": true,
    "x": 1470,
    "y": 295,
    "ax": 0.08,
    "ay": -0.48,
    "role": "Президент ВСС, РСА и НССО",
    "aliases": "",
    "bio": [],
    "roleSource": "https://quiz.raexpert.ru/database/person/ufimcev_evgeniy/articles/",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://quiz.raexpert.ru/database/person/ufimcev_evgeniy/articles/",
      "record": "https://quiz.raexpert.ru/database/person/ufimcev_evgeniy/articles/",
      "author": "Эксперт РА"
    }
  },
  {
    "id": "yurgens",
    "name": "Игорь Юргенс",
    "org": "Экс-ВСС · ВШЭ",
    "sector": "insure",
    "hub": false,
    "x": 1580,
    "y": 215,
    "ax": 0.14,
    "ay": -0.68,
    "role": "Бывший президент Всероссийского союза страховщиков",
    "aliases": "",
    "bio": [],
    "roleSource": "https://svop.ru/about/sostav-soveta/chleny-soveta-yu/yurgens-igor-yurevich/",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://kremlin.ru/events/president/news/59374",
      "record": "https://commons.wikimedia.org/wiki/File:%D0%98._%D0%AE._%D0%AE%D1%80%D0%B3%D0%B5%D0%BD%D1%81_%D0%B8_%D0%95._%D0%93._%D0%AF%D1%81%D0%B8%D0%BD_2018.png",
      "author": "Пресс-служба Президента России",
      "license": "https://creativecommons.org/licenses/by/4.0/",
      "label": "CC BY 4.0"
    }
  },
  {
    "id": "tsikalyuk",
    "name": "Сергей Цикалюк",
    "org": "ВСК",
    "sector": "insure",
    "hub": false,
    "x": 1595,
    "y": 345,
    "ax": -0.18,
    "ay": -0.32,
    "role": "Один из основателей ВСК",
    "aliases": "",
    "bio": [],
    "roleSource": "https://history.vsk.ru/1992/",
    "roleAudit": "Исторический срез или уточнённая формулировка",
    "photoCredit": {
      "source": "https://events.vedomosti.ru/speakers/tsikalyuk-sergei-783",
      "record": "https://events.vedomosti.ru/speakers/tsikalyuk-sergei-783",
      "author": "Ведомости. Конференции"
    }
  },
  {
    "id": "belyakov",
    "name": "Сергей Беляков",
    "org": "НАПФ",
    "sector": "insure",
    "hub": false,
    "x": 1365,
    "y": 395,
    "ax": 0.05,
    "ay": -0.35,
    "role": "Президент НАПФ (Ассоциация НПФ)",
    "aliases": "",
    "bio": [
      "Президент НАПФ. Обсуждал роль пенсионных фондов в экономике на Чебоксарском экономическом форуме в июне 2026 года. Ранее работал заместителем министра экономического развития."
    ],
    "roleSource": "https://www.napf.ru/association/govering/president/",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://events.vedomosti.ru/speakers/belyakov-sergei-11290",
      "record": "https://events.vedomosti.ru/speakers/belyakov-sergei-11290",
      "author": "Ведомости. Конференции"
    }
  },
  {
    "id": "zaretsky",
    "name": "Александр Зарецкий",
    "org": "СберНПФ (2019–2025)",
    "sector": "insure",
    "hub": false,
    "x": 185,
    "y": 185,
    "ax": -0.14,
    "ay": 0.18,
    "role": "Генеральный директор СберНПФ с 2019 по апрель 2025 года",
    "aliases": "",
    "bio": [
      "Возглавлял СберНПФ с 2019 года до апреля 2025 года. В январе 2024 года фонд запустил программу долгосрочных сбережений. После ухода Зарецкого фонд возглавила Ольга Изюмова."
    ],
    "roleSource": "https://npfsberbanka.ru/news/61331",
    "roleAudit": "Исторический срез или уточнённая формулировка",
    "photoCredit": {
      "source": "https://bosfera.ru/dossier/aleksandr-zareckiy",
      "record": "https://bosfera.ru/dossier/aleksandr-zareckiy",
      "author": "Банковское обозрение"
    }
  },
  {
    "id": "vesterovsky",
    "name": "Руслан Вестеровский",
    "org": "Сбербанк (экс-ЦБ)",
    "sector": "insure",
    "hub": false,
    "x": 345,
    "y": 95,
    "ax": 0.05,
    "ay": 0.28,
    "role": "Старший вице-президент Сбера (Благосостояние) · экс-зампред ЦБ",
    "aliases": "",
    "bio": [
      "Руководит блоком «Управление благосостоянием» Сбербанка. В феврале 2023 года ушёл с поста заместителя председателя Банка России."
    ],
    "roleSource": "https://www.sberbank.com/ru/news-and-media/press-releases/article?blockID=7&lang=ru&newsID=2eac0f59-9468-4d3d-800d-8ddf58a9be12&regionID=77&type=NEWS",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://www.vedomosti.ru/partner/characters/2025/12/24/1165949-ruslan-vesterovskii",
      "record": "https://www.vedomosti.ru/partner/characters/2025/12/24/1165949-ruslan-vesterovskii",
      "author": "Ведомости"
    }
  },
  {
    "id": "gusakov",
    "name": "Владимир Гусаков",
    "org": "АКРА",
    "sector": "media",
    "hub": false,
    "x": 1125,
    "y": 60,
    "ax": 0.28,
    "ay": -0.28,
    "role": "Генеральный директор АКРА",
    "aliases": "",
    "bio": [],
    "roleSource": "https://www.acra-ratings.ru/company/contacts/",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://asros.ru/events/banking-conference-2024/program/",
      "record": "https://asros.ru/events/banking-conference-2024/program/",
      "author": "Ассоциация банков России"
    }
  },
  {
    "id": "chekurova",
    "name": "Марина Чекурова",
    "org": "Эксперт РА",
    "sector": "media",
    "hub": false,
    "x": 1265,
    "y": 55,
    "ax": 0.22,
    "ay": -0.22,
    "role": "Генеральный директор «Эксперт РА»",
    "aliases": "",
    "bio": [],
    "roleSource": "https://www.raexpert.ru/database/person/chekurova_marina_viktorovna/",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://www.raexpert.ru/database/person/chekurova_marina_viktorovna/",
      "record": "https://www.raexpert.ru/database/person/chekurova_marina_viktorovna/",
      "author": "Эксперт РА"
    }
  },
  {
    "id": "tabakh",
    "name": "Антон Табах",
    "org": "Эксперт РА · ВШЭ",
    "sector": "media",
    "hub": false,
    "x": 1390,
    "y": 115,
    "ax": 0.18,
    "ay": -0.15,
    "role": "Управляющий директор по макроэкономическому анализу и прогнозированию «Эксперт РА»",
    "aliases": "",
    "bio": [],
    "roleSource": "https://www.raexpert.ru/database/person/chekurova_marina_viktorovna/",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://events.vedomosti.ru/speakers/tabah-anton-3553",
      "record": "https://events.vedomosti.ru/speakers/tabah-anton-3553",
      "author": "Ведомости. Конференции"
    }
  },
  {
    "id": "gribanov",
    "name": "Юрий Грибанов",
    "org": "Frank RG · Frank Media",
    "sector": "media",
    "hub": false,
    "x": 560,
    "y": 940,
    "ax": -0.15,
    "ay": 0.65,
    "role": "Генеральный директор Frank RG",
    "aliases": "",
    "bio": [],
    "roleSource": "https://frankrg.com/invest2026",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://gribanov.com/frank-rg",
      "record": "https://gribanov.com/frank-rg",
      "author": "Юрий Грибанов"
    }
  },
  {
    "id": "tokarev",
    "name": "Кирилл Токарев",
    "org": "РБК ТВ",
    "sector": "media",
    "hub": false,
    "x": 845,
    "y": 955,
    "ax": 0,
    "ay": 0.35,
    "role": "Шеф-редактор и ведущий РБК ТВ",
    "aliases": "",
    "bio": [],
    "roleSource": "https://presscentr.rbc.ru/tpost/hscx27a6p1-razvitie-neirosetei-blago-pri-otvetstven",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://vneshtorg.rbc.ru/",
      "record": "https://vneshtorg.rbc.ru/",
      "author": "РБК"
    }
  },
  {
    "id": "tikhonova",
    "name": "Элина Тихонова",
    "org": "РБК Инвестиции",
    "sector": "media",
    "hub": false,
    "x": 985,
    "y": 955,
    "ax": -0.08,
    "ay": 0.55,
    "role": "Ведущая телеканала и Радио РБК",
    "aliases": "",
    "bio": [],
    "roleSource": "https://www.rbc.ru/society/02/12/2026/6b05b46f82f2a6301539d26e",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://www.rbc.ru/authors/6a031a1b9a79476b0fc3eb3a",
      "record": "https://www.rbc.ru/authors/6a031a1b9a79476b0fc3eb3a",
      "author": "РБК"
    }
  },
  {
    "id": "shibanov",
    "name": "Олег Шибанов",
    "org": "РЭШ · Сколково",
    "sector": "media",
    "hub": false,
    "x": 615,
    "y": 65,
    "ax": 0.42,
    "ay": -0.05,
    "role": "Профессор финансов РЭШ",
    "aliases": "",
    "bio": [],
    "roleSource": "https://www.nes.ru/about/profiles/faculty/lecturers/shibanov-oleg",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://www.rbc.ru/radio/22/12/2025/694995469a7947cedf9508e3",
      "record": "https://www.rbc.ru/radio/22/12/2025/694995469a7947cedf9508e3",
      "author": "РБК"
    }
  },
  {
    "id": "zubarevich",
    "name": "Наталья Зубаревич",
    "org": "МГУ",
    "sector": "media",
    "hub": false,
    "x": 875,
    "y": 45,
    "ax": -0.22,
    "ay": -0.42,
    "role": "Профессор МГУ, региональный экономист",
    "aliases": "",
    "bio": [],
    "roleSource": "https://dissovet.msu.ru/dissovet-member/922",
    "roleAudit": "Источник указан",
    "photoCredit": {
      "source": "https://www.youtube.com/watch?v=dkEMcHJJhKY",
      "record": "https://commons.wikimedia.org/wiki/File:Natalia_Zubarevitch_2022.jpg",
      "author": "Forbes",
      "license": "https://creativecommons.org/licenses/by/3.0/",
      "label": "CC BY 3.0"
    }
  }
];

const SRC = {
  cbr: 'https://cbr.ru/about_br/dir',
  cbrStruct: 'https://cbr.ru/about_br/bankstructute/',
  congress: 'https://www.rbc.ru/finances/01/07/2026/6a44bbb79a7947dc2891e6ee',
  debate: 'https://www.rbc.ru/economics/01/07/2026/6a4506ff9a794760c619a069',
  moexForum: 'https://www.moex.com/n99547?nt=106',
  asros: 'https://asros.ru/events/forum-2026/',
  alfa: 'https://alfabank.ru/news/t/release/na-alfa-sammite-v-moskve-obsudili-ekonomiku-rinki-i-prognozi-na-10-let-vpered/',
  moexAi: 'https://www.moex.com/n106434?nt=107',
  moexPsb: 'https://www.moex.com/n100690?nt=106',
  moexZhidkov: 'https://www.moex.com/n76013?nt=106',
  vtb: 'https://www.vtb.ru/about/bank/strategy/',
  sber: 'https://www.sberbank.com/ru/news-and-media/press-releases/article?blockID=7&lang=ru&newsID=c36443a2-8ec2-4e24-b559-920bae9177e9&regionID=77&type=NEWS'
};

// Every link has year: 2024 | 2025 | 2026
const LINKS = [
  {
    "from": "nabiullina",
    "to": "chistyukhin",
    "type": "ally",
    "year": 2024,
    "note": "Набиуллина и Чистюхин входят в Совет директоров Банка России. Чистюхин — первый заместитель председателя.",
    "source": "https://cbr.ru/about_br/dir",
    "audit": "Источник указан"
  },
  {
    "from": "nabiullina",
    "to": "zabotkin",
    "type": "ally",
    "year": 2024,
    "note": "Набиуллина возглавляет Банк России, а заместитель председателя Заботкин курирует департамент денежно-кредитной политики.",
    "source": "https://cbr.ru/about_br/bankstructute/",
    "audit": "Источник указан"
  },
  {
    "from": "nabiullina",
    "to": "polyakova",
    "type": "ally",
    "year": 2024,
    "note": "Совет директоров ЦБ: Полякова курирует надзор за СЗКО.",
    "source": "https://cbr.ru/about_br/bankstructute/",
    "audit": "Источник указан"
  },
  {
    "from": "nabiullina",
    "to": "danilova",
    "type": "ally",
    "year": 2024,
    "note": "Совет директоров ЦБ: Данилова возглавляет департамент финстабильности.",
    "source": "https://cbr.ru/about_br/dir",
    "audit": "Источник указан"
  },
  {
    "from": "nabiullina",
    "to": "kahrumanova",
    "type": "ally",
    "year": 2025,
    "note": "Кахруманова — заместитель председателя Банка России. В её блок входит департамент информационных технологий.",
    "source": "https://cbr.ru/about_br/bankstructute/",
    "audit": "Источник указан"
  },
  {
    "from": "nabiullina",
    "to": "tremasov",
    "type": "ally",
    "year": 2024,
    "note": "В итогах ВЭФ-2026 Тремасов указан как советник председателя Банка России.",
    "audit": "Источник указан",
    "source": "https://cdn.forumvostok.ru/upload/docs/2026/programme/%D0%92%D0%AD%D0%A426_%D0%98%D1%82%D0%BE%D0%B3%D0%BE%D0%B2%D1%8B%D0%B9.pdf#page=15"
  },
  {
    "from": "zabotkin",
    "to": "tremasov",
    "type": "ally",
    "year": 2024,
    "note": "В 2020 году Банк России объявил о назначении Заботкина заместителем председателя и о переходе руководства департаментом денежно-кредитной политики к Тремасову.",
    "audit": "Источник указан",
    "source": "https://www.cbr.ru/press/pr/?file=22052020_103000pr.htm"
  },
  {
    "from": "chistyukhin",
    "to": "mamuta",
    "type": "ally",
    "year": 2024,
    "note": "Чистюхин и Мамута входят в Совет директоров Банка России.",
    "audit": "Источник указан",
    "source": "https://cbr.ru/about_br/dir"
  },
  {
    "from": "polyakova",
    "to": "danilova",
    "type": "ally",
    "year": 2024,
    "note": "Полякова и Данилова входят в Совет директоров Банка России.",
    "audit": "Источник указан",
    "source": "https://cbr.ru/about_br/dir"
  },
  {
    "from": "polyakova",
    "to": "danilov_cb",
    "type": "ally",
    "year": 2024,
    "note": "В блоке Поляковой работает департамент банковского регулирования и аналитики под руководством Данилова.",
    "audit": "Источник указан",
    "source": "https://cbr.ru/about_br/bankstructute/"
  },
  {
    "from": "danilova",
    "to": "danilov_cb",
    "type": "stage",
    "year": 2024,
    "note": "Данилова и Данилов участвовали в обсуждении регулирования льготной ипотеки от застройщика в рамках совместного заседания комитетов АБР в 2022 году.",
    "audit": "Источник указан",
    "source": "https://asros.ru/news/asros/v-assotsiatsii-bankov-rossii-obsudili-voprosy-regulirovaniya-lgotnoy-ipoteki-ot-zastroyshchika/"
  },
  {
    "from": "nabiullina",
    "to": "shvetsov",
    "type": "career",
    "year": 2024,
    "note": "Швецов занимал пост первого заместителя председателя Банка России и покинул его в марте 2022 года.",
    "source": "https://www.cbr.ru/press/pr/?file=14012022_164500HP14012022_155906.htm",
    "audit": "Источник указан"
  },
  {
    "from": "nabiullina",
    "to": "skorobogatova",
    "type": "career",
    "year": 2025,
    "note": "Скоробогатова покинула пост первого заместителя председателя Банка России 2 декабря 2024 года.",
    "audit": "Источник указан",
    "source": "https://www.cbr.ru/press/pr/?file=638678043369180539HP.htm"
  },
  {
    "from": "nabiullina",
    "to": "vesterovsky",
    "type": "career",
    "year": 2024,
    "note": "Вестеровский покинул пост заместителя председателя Банка России 28 февраля 2023 года.",
    "audit": "Источник указан",
    "source": "https://www.cbr.ru/press/pr/?file=638124812655614006HP.htm"
  },
  {
    "from": "skorobogatova",
    "to": "kahrumanova",
    "type": "career",
    "year": 2025,
    "note": "2 декабря 2024 года, в день ухода Скоробогатовой, Кахруманову назначили заместителем председателя Банка России. В её ведение передали несколько технологических подразделений.",
    "audit": "Источник указан",
    "source": "https://www.cbr.ru/press/pr/?file=638678043885572277hp.htm"
  },
  {
    "from": "kostin",
    "to": "verkhoshinsky",
    "type": "career",
    "year": 2024,
    "note": "До прихода в Альфа-Банк Верхошинский входил в правление ВТБ.",
    "audit": "Источник указан",
    "source": "https://events.vedomosti.ru/speakers/verhoshinskii-vladimir-9575"
  },
  {
    "from": "gref",
    "to": "kulik",
    "type": "career",
    "year": 2024,
    "note": "Кулик ушёл из Сбербанка в 2017 году, а в ВТБ пришёл в 2019 году. В обоих банках занимал руководящие должности.",
    "audit": "Источник указан",
    "source": "https://www.kommersant.ru/doc/8738579"
  },
  {
    "from": "siluanov",
    "to": "oreshkin",
    "type": "career",
    "year": 2024,
    "note": "В марте 2015 года Орешкина назначили заместителем министра финансов.",
    "audit": "Источник указан",
    "source": "https://www.hse.ru/news/146580653.html?vision=enabled"
  },
  {
    "from": "komlev",
    "to": "dubynin",
    "type": "career",
    "year": 2024,
    "note": "После ухода Комлева НСПК в 2024 году возглавил Дубынин.",
    "audit": "Источник указан",
    "source": "https://www.nspk.ru/press-center/details/50fbcf66-c75a-4382-b2d0-8768ec009b35/"
  },
  {
    "from": "vyugin",
    "to": "shvetsov",
    "type": "career",
    "year": 2024,
    "note": "В июне 2022 года Швецов сменил Вьюгина на посту председателя наблюдательного совета Московской биржи.",
    "audit": "Источник указан",
    "source": "https://www.interfax.ru/business/845404"
  },
  {
    "from": "denisov",
    "to": "zhidkov",
    "type": "career",
    "year": 2024,
    "note": "После ухода Денисова в сентябре 2024 года Мосбиржу возглавил Жидков.",
    "source": "https://www.moex.com/n73609?nt=106",
    "audit": "Источник указан"
  },
  {
    "from": "yurgens",
    "to": "ufimtsev",
    "type": "career",
    "year": 2024,
    "note": "В 2022 году собрание ВСС утвердило Уфимцева президентом союза после объявления Юргенса об уходе.",
    "audit": "Источник указан",
    "source": "https://www.kommersant.ru/doc/5691799"
  },
  {
    "from": "tremasov",
    "to": "polevoy",
    "type": "stage",
    "year": 2025,
    "note": "Тремасов и Полевой заявлены участниками одной макроэкономической панели форума Мосбиржи в мае 2025 года.",
    "audit": "Источник указан",
    "source": "https://fxmm.moex.com/ru/program"
  },
  {
    "from": "siluanov",
    "to": "moiseev",
    "type": "ally",
    "year": 2024,
    "note": "Силуанов — министр финансов, Моисеев — заместитель министра.",
    "source": "https://www.moex.com/n99547?nt=106",
    "audit": "Источник указан"
  },
  {
    "from": "siluanov",
    "to": "chebeskov",
    "type": "ally",
    "year": 2024,
    "note": "Чебесков выступил на собрании НАПФ в качестве заместителя министра финансов.",
    "audit": "Источник указан",
    "source": "https://www.napf.ru/news/napf_news_market/obshchee-sobranie-chlenov-sro-napf/"
  },
  {
    "from": "aksakov",
    "to": "zhuravlev",
    "type": "stage",
    "year": 2026,
    "note": "Аксаков и Журавлёв вошли в состав второй пленарной дискуссии Финансового конгресса Банка России 2026.",
    "audit": "Источник указан",
    "source": "https://ifcongress.ru/news/60"
  },
  {
    "from": "nabiullina",
    "to": "siluanov",
    "type": "stage",
    "year": 2026,
    "note": "Главная пленарная дискуссия Биржевого форума 16 апреля 2026 года о рынке капитала.",
    "source": "https://www.moex.com/n99547?nt=106",
    "audit": "Источник указан"
  },
  {
    "from": "nabiullina",
    "to": "aksakov",
    "type": "stage",
    "year": 2026,
    "note": "Пленарная дискуссия Международного банковского форума 24 сентября 2026 года.",
    "source": "https://asros.ru/events/forum-2026/",
    "audit": "Источник указан"
  },
  {
    "from": "gref",
    "to": "tsarev",
    "type": "ally",
    "year": 2024,
    "note": "Греф и Царёв вошли в число топ-менеджеров, которые представляли стратегию Сбера до 2029 года.",
    "audit": "Источник указан",
    "source": "https://www.sberbank.ru/ru/sberpress/all/article?blockID=1303&lang=ru&newsID=9d165ac9-a4e2-47d8-88e2-22abb9ce003d&regionID=66&type=NEWS"
  },
  {
    "from": "gref",
    "to": "vedyakhin",
    "type": "ally",
    "year": 2024,
    "note": "Греф и Ведяхин вошли в число топ-менеджеров, которые представляли стратегию Сбера до 2029 года.",
    "audit": "Источник указан",
    "source": "https://www.sberbank.ru/ru/sberpress/all/article?blockID=1303&lang=ru&newsID=9d165ac9-a4e2-47d8-88e2-22abb9ce003d&regionID=66&type=NEWS"
  },
  {
    "from": "gref",
    "to": "skvortsov",
    "type": "ally",
    "year": 2025,
    "note": "Глава Сбера и CFO, представивший финмодель стратегии до 2029 года.",
    "source": "https://www.sberbank.com/ru/news-and-media/press-releases/article?blockID=7&lang=ru&newsID=c36443a2-8ec2-4e24-b559-920bae9177e9&regionID=77&type=NEWS",
    "audit": "Источник указан"
  },
  {
    "from": "gref",
    "to": "vesterovsky",
    "type": "ally",
    "year": 2024,
    "note": "Вестеровский руководит блоком «Управление благосостоянием» Сбербанка.",
    "audit": "Источник указан",
    "source": "https://npfsberbanka.ru/news/61463"
  },
  {
    "from": "vesterovsky",
    "to": "zaretsky",
    "type": "ally",
    "year": 2024,
    "note": "Вестеровский от имени Сбербанка комментировал уход Зарецкого с поста руководителя СберНПФ в апреле 2025 года.",
    "audit": "Источник указан",
    "source": "https://npfsberbanka.ru/news/61331"
  },
  {
    "from": "kostin",
    "to": "pyanov",
    "type": "ally",
    "year": 2024,
    "note": "Вместе представили финансовую модель стратегии группы ВТБ.",
    "source": "https://www.vtb.ru/about/bank/strategy/",
    "audit": "Источник указан"
  },
  {
    "from": "kostin",
    "to": "skorobogatova",
    "type": "ally",
    "year": 2025,
    "note": "В марте 2025 года набсовет ВТБ утвердил Скоробогатову первым заместителем президента — председателя правления ВТБ.",
    "audit": "Источник указан",
    "source": "https://www.interfax.ru/business/1013029"
  },
  {
    "from": "kostin",
    "to": "kulik",
    "type": "ally",
    "year": 2024,
    "note": "Кулик руководил технологическим блоком ВТБ до ухода из банка в июне 2026 года.",
    "audit": "Источник указан",
    "source": "https://www.interfax.ru/business/1095983"
  },
  {
    "from": "verkhoshinsky",
    "to": "orlova",
    "type": "ally",
    "year": 2024,
    "note": "Главный управляющий директор и главный экономист Альфа-Банка.",
    "source": "https://alfabank.ru/corporate/alfasummit/moscow/",
    "audit": "Источник указан"
  },
  {
    "from": "khotimsky",
    "to": "gusev",
    "type": "ally",
    "year": 2024,
    "note": "Гусев возглавляет правление Совкомбанка. Хотимский участвует в управлении банком.",
    "audit": "Источник указан",
    "source": "https://prod-api.sovcombank.ru/finance-presentations/139#page=23"
  },
  {
    "from": "fradkov",
    "to": "shavelev",
    "type": "ally",
    "year": 2024,
    "note": "Фрадков возглавляет ПСБ, Щавелев руководит розничным блоком банка.",
    "audit": "Источник указан",
    "source": "https://www.psbank.ru/bank/corporategovernance/board"
  },
  {
    "from": "bliznyuk",
    "to": "markelov",
    "type": "stage",
    "year": 2024,
    "note": "В декабре 2024 года Близнюк и Маркелов участвовали в дне открытых дверей Центрального университета как руководители Т-Банка.",
    "audit": "Источник указан",
    "source": "https://www.vedomosti.ru/press_releases/2024/12/09/bolee-700-chelovek-prinyali-uchastie-v-dne-otkritih-dverei-tsentralnogo--universiteta"
  },
  {
    "from": "kahrumanova",
    "to": "dubynin",
    "type": "ally",
    "year": 2025,
    "note": "18 сентября 2025 года Кахруманова и Дубынин подписали соглашение об интеграции цифровых платежей при оформлении таможенных услуг вместе с представителями ФТС и Казначейства.",
    "audit": "Источник указан",
    "source": "https://nspk.ru/press-center/details/3cae0167-7d5c-42ec-8698-52dc60405bf3"
  },
  {
    "from": "shvetsov",
    "to": "zhidkov",
    "type": "ally",
    "year": 2024,
    "note": "Глава набсовета и предправления Мосбиржи; полномочия Жидкова продлены до 2027 года.",
    "source": "https://www.moex.com/n76013?nt=106",
    "audit": "Источник указан"
  },
  {
    "from": "zhidkov",
    "to": "alutin",
    "type": "ally",
    "year": 2024,
    "note": "Жидков возглавляет правление Мосбиржи. Алутин отвечает за розничный бизнес и развитие электронных платформ.",
    "source": "https://www.moex.com/n106434?nt=107",
    "audit": "Источник указан"
  },
  {
    "from": "zhidkov",
    "to": "blokhin",
    "type": "stage",
    "year": 2026,
    "note": "Жидков и Блохин выступали на Биржевом форуме 2026 как представители Мосбиржи.",
    "audit": "Источник указан",
    "source": "https://www.moex.com/n99547?nt=106"
  },
  {
    "from": "zhidkov",
    "to": "krekoten",
    "type": "ally",
    "year": 2024,
    "note": "На Мосбирже Крекотень отвечал за продажи и развитие бизнеса в 2025 году.",
    "audit": "Источник указан",
    "source": "https://www.moex.com/n93367"
  },
  {
    "from": "alutin",
    "to": "blokhin",
    "type": "stage",
    "year": 2024,
    "note": "Алутин и Блохин участвовали в Дне акционера Московской биржи в 2021 году как руководители разных направлений.",
    "audit": "Источник указан",
    "source": "https://www.moex.com/a9258"
  },
  {
    "from": "blokhin",
    "to": "krekoten",
    "type": "stage",
    "year": 2024,
    "note": "Блохин и Крекотень представляли Мосбиржу на Финополисе в 2024 году.",
    "audit": "Источник указан",
    "source": "https://www.moex.com/n74023?nt=106"
  },
  {
    "from": "alutin",
    "to": "shavelev",
    "type": "ally",
    "year": 2026,
    "note": "4 июня 2026 года Алутин и Щавелев представляли Мосбиржу и ПСБ на церемонии подписания соглашения о цифровых сервисах Финуслуг.",
    "source": "https://www.moex.com/n100690?nt=106",
    "audit": "Источник указан"
  },
  {
    "from": "alutin",
    "to": "tolmachev",
    "type": "ally",
    "year": 2026,
    "note": "27 ноября 2026 года подписали соглашение Мосбиржи и «Салюта для бизнеса» об ИИ-аналитике.",
    "source": "https://www.moex.com/n106434?nt=107",
    "audit": "Источник указан"
  },
  {
    "from": "shvetsov",
    "to": "denisov",
    "type": "stage",
    "year": 2024,
    "note": "3 сентября 2024 года Денисов и Швецов представляли Мосбиржу на открытии биржевой лаборатории в МГИМО.",
    "audit": "Источник указан",
    "source": "https://www.moex.com/n72550"
  },
  {
    "from": "timofeev",
    "to": "mikhasenko",
    "type": "stage",
    "year": 2024,
    "note": "Тимофеев модерировал пленарную сессию конференции НАУФОР 2018 года. Михасенко участвовал в обсуждении как представитель БКС.",
    "audit": "Источник указан",
    "source": "https://naufor.ru/tree.conf.asp?hk=20180507&n=14741"
  },
  {
    "from": "timofeev",
    "to": "kochetkov",
    "type": "ally",
    "year": 2024,
    "note": "Кочетков вошёл в состав совета директоров НАУФОР, избранный на 2025–2027 годы. Тимофеев возглавляет ассоциацию.",
    "audit": "Источник указан",
    "source": "https://naufor.ru/cc/tree.asp?n=12592&pg=1"
  },
  {
    "from": "timofeev",
    "to": "zvezdochkin",
    "type": "ally",
    "year": 2024,
    "note": "Звездочкин вошёл в состав совета директоров НАУФОР, избранный на 2025–2027 годы. Тимофеев возглавляет ассоциацию.",
    "audit": "Источник указан",
    "source": "https://naufor.ru/cc/tree.asp?n=12592&pg=1"
  },
  {
    "from": "kochetkov",
    "to": "kabakov",
    "type": "ally",
    "year": 2024,
    "note": "«Финам» представляет Кочеткова как президента группы, а Кабакова — как одного из её экспертов.",
    "audit": "Источник указан",
    "source": "https://broker.finam.ru/landing/agent/"
  },
  {
    "from": "krekoten",
    "to": "zvezdochkin",
    "type": "ally",
    "year": 2024,
    "note": "Крекотень и Звездочкин входили в состав Совета директоров НАУФОР, избранный на 2023–2025 годы.",
    "audit": "Источник указан",
    "source": "https://pif.naufor.ru/tree.asp?n=26412"
  },
  {
    "from": "ufimtsev",
    "to": "chistyukhin",
    "type": "stage",
    "year": 2025,
    "note": "Уфимцев и Чистюхин участвовали в обсуждении проекта основных направлений развития финрынка 30 сентября 2025 года. Запись опубликовал организатор.",
    "audit": "Источник указан",
    "source": "https://rutube.ru/video/5efda90151cbffb80449e8d716e69c6c/"
  },
  {
    "from": "belyakov",
    "to": "chebeskov",
    "type": "stage",
    "year": 2026,
    "note": "Беляков и Чебесков приняли участие в дискуссии о роли НПФ на Чебоксарском экономическом форуме в июне 2026 года.",
    "audit": "Источник указан",
    "source": "https://napf.ru/news/napf_news_market/na-chef-obsudili-rol-npf-v-razvitii-ekonomiki/"
  },
  {
    "from": "belyakov",
    "to": "zaretsky",
    "type": "stage",
    "year": 2025,
    "note": "20 марта 2025 года Беляков и Зарецкий выступили на заседании комитета РСПП, посвящённом развитию ПДС и корпоративных пенсионных программ.",
    "audit": "Источник указан",
    "source": "https://rspp.ru/events/news/komitet-rspp-obsudil-voprosy-razvitiya-pds-i-kpp-67e2623623f66/"
  },
  {
    "from": "belyakov",
    "to": "chistyukhin",
    "type": "stage",
    "year": 2026,
    "note": "7 декабря 2026 года Чистюхин представил в профильном комитете проект основных направлений развития финрынка, а Беляков поднял вопросы пенсионных программ.",
    "audit": "Источник указан",
    "source": "https://www.napf.ru/news/napf_news_market/v-komitete-po-finansovomu-rynku-obsudili-proekt-osnovnykh-napravleniy-razvitiya-finrynka-na-2027-202/"
  },
  {
    "from": "chekurova",
    "to": "tabakh",
    "type": "ally",
    "year": 2024,
    "note": "Чекурова возглавляет «Эксперт РА». Табах выступает от агентства как управляющий директор по макроэкономическому анализу и прогнозированию.",
    "audit": "Источник указан",
    "source": "https://www.raexpert.ru/database/person/chekurova_marina_viktorovna/"
  },
  {
    "from": "gusakov",
    "to": "chekurova",
    "type": "ally",
    "year": 2026,
    "note": "29 июня 2026 года АКРА и «Эксперт РА» подписали меморандум о присоединении к Кодексу профессиональной этики поставщиков рейтингов устойчивого развития.",
    "audit": "Источник указан",
    "source": "https://quiz.raexpert.ru/releases/2026/jun30a"
  },
  {
    "from": "gribanov",
    "to": "tsarev",
    "type": "stage",
    "year": 2026,
    "note": "Царёв и Грибанов выступили на одной сессии 8 октября 2026 года и обсуждали доверие инвесторов.",
    "audit": "Источник указан",
    "source": "https://napf.ru/news/napf_news_market/uchastniki-fondovogo-rynka-obsudili-chestnye-pravila-igry/"
  },
  {
    "from": "tokarev",
    "to": "nabiullina",
    "type": "stage",
    "year": 2026,
    "note": "На открытии Международного банковского форума 2026 Токарев участвовал в пленарной сессии вместе с Набиуллиной.",
    "audit": "Источник указан",
    "source": "https://stock.tassphoto.com/ru/feature/581996/xxiii------/page/1"
  },
  {
    "from": "tikhonova",
    "to": "kogan",
    "type": "stage",
    "year": 2025,
    "note": "Тихонова вела эфир РБК Инвестиций с Коганом об инвестиционных идеях на 2025 год.",
    "audit": "Источник указан",
    "source": "https://www.youtube.com/watch?v=sF2sIqkA8jI"
  },
  {
    "from": "shibanov",
    "to": "zabotkin",
    "type": "stage",
    "year": 2024,
    "note": "Заботкин и Шибанов выступили в программе просветительских дней РЭШ об охлаждении экономики осенью 2024 года.",
    "audit": "Источник указан",
    "source": "https://www.youtube.com/watch?v=CCqSRvP46Xs"
  },
  {
    "from": "nabiullina",
    "to": "gref",
    "type": "conflict",
    "year": 2026,
    "note": "В дискуссии 1 июля 2026 года Греф говорил о риске переохлаждения экономики, Набиуллина предупреждала о риске стагфляции при резком снижении ставки.",
    "source": "https://www.rbc.ru/finances/01/07/2026/6a44bbb79a7947dc2891e6ee",
    "audit": "Источник указан"
  },
  {
    "from": "nabiullina",
    "to": "reshetnikov",
    "type": "conflict",
    "year": 2025,
    "note": "На ПМЭФ 19 июня 2025 года Решетников предупреждал о риске рецессии, а Набиуллина называла охлаждение ожидаемым после периода перегрева.",
    "audit": "Источник указан",
    "source": "https://www.rbc.ru/economics/19/06/2025/6853c9879a794721812a6f1c"
  },
  {
    "from": "gref",
    "to": "kim",
    "type": "conflict",
    "year": 2025,
    "note": "В открытом письме в ноябре 2025 года Ким возразила против предложений крупных банков ограничить скидки на маркетплейсах.",
    "audit": "Источник указан",
    "source": "https://www.kommersant.ru/doc/8229675"
  },
  {
    "from": "kostin",
    "to": "kim",
    "type": "conflict",
    "year": 2025,
    "note": "Костин подписал письмо руководителей банков об условиях предоставления скидок на маркетплейсах. Ким публично выступила против запрета.",
    "audit": "Источник указан",
    "source": "https://www.vedomosti.ru/business/news/2025/12/01/1159659-reshenie-po-skidkam"
  },
  {
    "from": "mamuta",
    "to": "timofeev",
    "type": "stage",
    "year": 2025,
    "note": "Тимофеев и Мамута указаны в программе одной сессии НАУФОР о поведенческом надзоре 28 ноября 2025 года.",
    "audit": "Источник указан",
    "source": "https://naufor.ru/download/2025/Control_28112025/program.pdf#page=1"
  },
  {
    "from": "nabiullina",
    "to": "shvetsov",
    "type": "stage",
    "year": 2026,
    "note": "Швецов модерировал первую пленарную дискуссию Биржевого форума 16 апреля 2026 года.",
    "source": "https://www.moex.com/n99547?nt=106",
    "audit": "Источник указан"
  },
  {
    "from": "siluanov",
    "to": "shvetsov",
    "type": "stage",
    "year": 2026,
    "note": "Швецов модерировал пленарную дискуссию Биржевого форума с участием Силуанова.",
    "source": "https://www.moex.com/n99547?nt=106",
    "audit": "Источник указан"
  },
  {
    "from": "chistyukhin",
    "to": "zhidkov",
    "type": "stage",
    "year": 2026,
    "note": "Вторая пленарная сессия Биржевого форума 16 апреля: регулирование рынка капитала.",
    "source": "https://www.moex.com/n99547?nt=106",
    "audit": "Источник указан"
  },
  {
    "from": "chistyukhin",
    "to": "moiseev",
    "type": "stage",
    "year": 2026,
    "note": "Обсуждали регулирование финрынка на Биржевом форуме 16 апреля.",
    "source": "https://www.moex.com/n99547?nt=106",
    "audit": "Источник указан"
  },
  {
    "from": "aksakov",
    "to": "zhidkov",
    "type": "stage",
    "year": 2026,
    "note": "Совместная пленарная сессия Биржевого форума 16 апреля.",
    "source": "https://www.moex.com/n99547?nt=106",
    "audit": "Источник указан"
  },
  {
    "from": "aksakov",
    "to": "moiseev",
    "type": "stage",
    "year": 2026,
    "note": "Совместная пленарная сессия Биржевого форума 16 апреля.",
    "source": "https://www.moex.com/n99547?nt=106",
    "audit": "Источник указан"
  },
  {
    "from": "nabiullina",
    "to": "verkhoshinsky",
    "type": "stage",
    "year": 2026,
    "note": "28 апреля 2026 года открыли Альфа-Саммит публичной дискуссией.",
    "source": "https://alfabank.ru/alfa-investor/t/stavka-kripta-i-portfelnye-investitsii-glavnye-tezisy-alfa-sammita-2026/",
    "audit": "Источник указан"
  },
  {
    "from": "nabiullina",
    "to": "kostin",
    "type": "stage",
    "year": 2026,
    "note": "Пленарная дискуссия о долгосрочном росте на Финансовом конгрессе 1 июля.",
    "source": "https://www.rbc.ru/finances/01/07/2026/6a44bbb79a7947dc2891e6ee",
    "audit": "Источник указан"
  },
  {
    "from": "gref",
    "to": "kostin",
    "type": "stage",
    "year": 2026,
    "note": "Совместная пленарная дискуссия на Финансовом конгрессе 1 июля.",
    "source": "https://www.rbc.ru/finances/01/07/2026/6a44bbb79a7947dc2891e6ee",
    "audit": "Источник указан"
  },
  {
    "from": "gref",
    "to": "verkhoshinsky",
    "type": "stage",
    "year": 2026,
    "note": "Совместная пленарная дискуссия на Финансовом конгрессе 1 июля.",
    "source": "https://www.rbc.ru/finances/01/07/2026/6a44bbb79a7947dc2891e6ee",
    "audit": "Источник указан"
  },
  {
    "from": "kostin",
    "to": "verkhoshinsky",
    "type": "stage",
    "year": 2026,
    "note": "Пленарная дискуссия Международного банковского форума 24 сентября.",
    "source": "https://asros.ru/events/forum-2026/",
    "audit": "Источник указан"
  },
  {
    "from": "chebeskov",
    "to": "timofeev",
    "type": "stage",
    "year": 2026,
    "note": "Чебесков и Тимофеев выступили в сессии «Регулирование для развития» на конференции НАУФОР в 2026 году.",
    "audit": "Источник указан",
    "source": "https://pif.naufor.ru/tree.asp?n=32188"
  },
  {
    "from": "timofeev",
    "to": "blokhin",
    "type": "stage",
    "year": 2025,
    "note": "Тимофеев модерировал круглый стол НАУФОР в августе 2025 года. Блохин участвовал как управляющий директор Мосбиржи.",
    "audit": "Источник указан",
    "source": "https://naufor.ru/tree.asp?n=30738"
  },
  {
    "from": "kogan",
    "to": "polevoy",
    "type": "stage",
    "year": 2025,
    "note": "В августе 2025 года «Финам» опубликовал оценки Когана и Полевого о ставке и облигациях.",
    "audit": "Источник указан",
    "source": "https://www.finam.ru/publications/item/delo-za-tsb-kakoy-budet-stavka-v-sentyabre-i-stoit-li-investirovat-v-obligatsii-20250829-1844/"
  },
  {
    "from": "zabotkin",
    "to": "orlova",
    "type": "stage",
    "year": 2025,
    "note": "В программе семинара Банка России 1 июля 2025 года Заботкин указан модератором круглого стола о денежно-кредитной политике, Орлова — участницей.",
    "audit": "Источник указан",
    "source": "https://www.cbr.ru/content/document/file/178807/program_01072025.pdf#page=6"
  }
];

const STORIES = [
  {
    "id": "rate",
    "title": "Спор о ключевой ставке",
    "color": "#e54826",
    "kicker": "Публичные события",
    "summary": "На Финансовом конгрессе 1 июля 2026 года Герман Греф говорил о риске переохлаждения экономики. Эльвира Набиуллина предупредила о риске стагфляции при резком смягчении денежно-кредитной политики.",
    "moneyImpact": "",
    "cast": [
      "gref",
      "nabiullina"
    ],
    "steps": [
      {
        "id": "gref",
        "text": "1 июля 2026 года на Финансовом конгрессе заявил о переохлаждении и призвал снижать ставку быстрее."
      },
      {
        "id": "nabiullina",
        "text": "Ответила, что стимулирование при высокой инфляции грозит стагфляцией."
      }
    ],
    "sources": [
      [
        "https://www.rbc.ru/finances/01/07/2026/6a44bbb79a7947dc2891e6ee",
        "Видео пленарной дискуссии"
      ]
    ]
  },
  {
    "id": "marketplaces",
    "title": "Банки и скидки на маркетплейсах",
    "color": "#be185d",
    "kicker": "Публичные события",
    "summary": "В ноябре 2025 года Татьяна Ким ответила открытым письмом на предложения крупных банков ограничить скидки на маркетплейсах. В марте 2026 года Эльвира Набиуллина предложила обеспечить банкам доступ к бонусам и кешбэку на площадках.",
    "moneyImpact": "",
    "cast": [
      "kim",
      "gref",
      "nabiullina"
    ],
    "steps": [
      {
        "id": "kim",
        "text": "В открытом письме выступила против ограничения скидок на маркетплейсах."
      },
      {
        "id": "gref",
        "text": "В числе руководителей банков подписал письмо с предложениями по регулированию скидок на маркетплейсах."
      },
      {
        "id": "nabiullina",
        "text": "Предложила дать банкам возможность предлагать бонусы и кешбэк на маркетплейсах."
      }
    ],
    "sources": [
      [
        "https://www.kommersant.ru/doc/8229675",
        "Открытое письмо Татьяны Ким"
      ],
      [
        "https://cbr.ru/press/event/?id=28361",
        "Выступление Набиуллиной на встрече АБР"
      ]
    ]
  },
  {
    "id": "cbr_school",
    "title": "Карьерные переходы из Банка России",
    "color": "#2563eb",
    "kicker": "Публичные события",
    "summary": "Сергей Швецов покинул пост первого заместителя председателя Банка России в 2022 году и возглавил наблюдательный совет Мосбиржи. Руслан Вестеровский ушёл из Банка России в 2023 году и возглавил блок Сбербанка. Ольга Скоробогатова ушла из ЦБ в декабре 2024 года, а в 2025 году вошла в руководство ВТБ.",
    "moneyImpact": "",
    "cast": [
      "shvetsov",
      "vesterovsky",
      "skorobogatova"
    ],
    "steps": [
      {
        "id": "shvetsov",
        "text": "Был первым заместителем председателя Банка России с 2013 по 2022 год, затем возглавил наблюдательный совет Мосбиржи."
      },
      {
        "id": "vesterovsky",
        "text": "Покинул Банк России в феврале 2023 года. В Сбербанке возглавил блок управления благосостоянием."
      },
      {
        "id": "skorobogatova",
        "text": "Ушла из Банка России в декабре 2024 года. В марте 2025 года наблюдательный совет ВТБ утвердил её первым заместителем президента — председателя правления."
      }
    ],
    "sources": [
      [
        "https://www.cbr.ru/press/pr/?file=14012022_164500HP14012022_155906.htm",
        "Сообщение Банка России об уходе Швецова"
      ],
      [
        "https://www.cbr.ru/press/pr/?file=638124812655614006HP.htm",
        "Сообщение Банка России об уходе Вестеровского"
      ],
      [
        "https://www.interfax.ru/business/1013029",
        "Назначение Скоробогатовой в ВТБ"
      ],
      [
        "https://www.cbr.ru/press/pr/?file=638678043369180539HP.htm",
        "Сообщение Банка России об уходе Скоробогатовой"
      ]
    ]
  },
  {
    "id": "moex_eco",
    "title": "Мосбиржа и Финуслуги",
    "color": "#15803d",
    "kicker": "Публичные события",
    "summary": "4 июня 2026 года Мосбиржа и ПСБ заключили соглашение о развитии цифровых сервисов на Финуслугах. 27 ноября биржа заключила отдельное соглашение об ИИ-аналитике с «Салютом для бизнеса».",
    "moneyImpact": "",
    "cast": [
      "alutin",
      "shavelev",
      "tolmachev"
    ],
    "steps": [
      {
        "id": "alutin",
        "text": "Представлял Мосбиржу на церемонии с ПСБ и подписал соглашение об ИИ-аналитике с «Салютом для бизнеса»."
      },
      {
        "id": "shavelev",
        "text": "Представлял ПСБ на церемонии подписания соглашения 4 июня 2026 года."
      },
      {
        "id": "tolmachev",
        "text": "Подписал соглашение об ИИ-аналитике с Мосбиржей 27 ноября 2026 года."
      }
    ],
    "sources": [
      [
        "https://www.moex.com/n100690?nt=106",
        "Сообщение Мосбиржи о соглашении с ПСБ"
      ],
      [
        "https://www.moex.com/n106434?nt=107",
        "Сообщение Мосбиржи о соглашении об ИИ-аналитике"
      ]
    ]
  },
  {
    "id": "pds_retail",
    "title": "Кто развивает программу долгосрочных сбережений",
    "color": "#8b5cf6",
    "kicker": "Публичные события",
    "summary": "Банк России описывает условия ПДС, а НПФ заключают договоры с участниками. Минфин и НАПФ обсуждают развитие программы на отраслевых площадках. СберНПФ запустил ПДС в январе 2024 года, когда фонд возглавлял Александр Зарецкий.",
    "moneyImpact": "На 11 декабря 2026 года государственное софинансирование ПДС составляет до 36 000 ₽ в год. Размер зависит от взносов и дохода участника. Условия описаны в <a href=\"https://www.cbr.ru/faq/pens_k_inv/program/\">ответах Банка России о ПДС</a>.",
    "cast": [
      "chebeskov",
      "belyakov",
      "zaretsky"
    ],
    "steps": [
      {
        "id": "chebeskov",
        "text": "Выступил на общем собрании членов НАПФ в качестве заместителя министра финансов."
      },
      {
        "id": "belyakov",
        "text": "Обсудил роль НПФ на Чебоксарском экономическом форуме в июне 2026 года."
      },
      {
        "id": "zaretsky",
        "text": "Возглавлял СберНПФ в момент запуска программы фондом в январе 2024 года."
      }
    ],
    "sources": [
      [
        "https://www.cbr.ru/rsci/activity_npf/program",
        "Описание ПДС от Банка России"
      ],
      [
        "https://npfsberbanka.ru/news/61331",
        "Сообщение СберНПФ о работе Зарецкого"
      ],
      [
        "https://napf.ru/news/napf_news_market/na-chef-obsudili-rol-npf-v-razvitii-ekonomiki/",
        "Отчёт НАПФ о Чебоксарском форуме"
      ]
    ]
  }
];

const HANDSHAKE_PRESETS = [
  { from: 'kim', to: 'siluanov', desc: 'От маркетплейса Wildberries до министра финансов' },
  { from: 'kogan', to: 'gref', desc: 'От популярного инвестблогера до главы Сбера' },
  { from: 'skorobogatova', to: 'alutin', desc: 'От Ольги Скоробогатовой до Игоря Алутина' },
  { from: 'zubarevich', to: 'zhidkov', desc: 'От регионального экономиста МГУ до предправления Мосбиржи' },
  { from: 'zaretsky', to: 'ovasapyan', desc: 'От бывшего руководителя СберНПФ до руководителя финтех-направления Ozon' }
];

/* ==================== STATE & GRAPH METRICS ==================== */

const byId = new Map(PEOPLE.map(p => [p.id, p]));
const adj = new Map(PEOPLE.map(p => [p.id, []]));
const pairCounts = new Map();

LINKS.forEach((link, idx) => {
  link.idx = idx;
  const key = [link.from, link.to].sort().join('::');
  const count = pairCounts.get(key) || 0;
  link.parallelIndex = count;
  pairCounts.set(key, count + 1);
  adj.get(link.from).push({ to: link.to, link });
  adj.get(link.to).push({ to: link.from, link });
});

// Compute 2D-axes target positions on 1600x1000 canvas
const AXES_BOX = { left: 150, right: 1450, top: 120, bottom: 880 };

PEOPLE.forEach(p => {
  p.degree = adj.get(p.id).length;
  p.conflicts = adj.get(p.id).filter(x => x.link.type === 'conflict').length;
  p.radius = p.hub ? 30 : Math.min(23, Math.max(16.5, 14.5 + p.degree * 1.0));
  const parts = p.name.split(' ');
  p.given = parts[0];
  p.family = parts.slice(1).join(' ');
  p.initials = (p.given[0] + (p.family[0] || '')).toUpperCase();
  p.inOrbit = ORBIT.members.includes(p.id);
  p.cloudX = p.x;
  p.cloudY = p.y;
  p.axesX = AXES_BOX.left + ((p.ax + 1) / 2) * (AXES_BOX.right - AXES_BOX.left);
  p.axesY = AXES_BOX.bottom - ((p.ay + 1) / 2) * (AXES_BOX.bottom - AXES_BOX.top);
  p.cx = p.cloudX; // current animated x
  p.cy = p.cloudY; // current animated y
});

// Brandes Betweenness Centrality (exact unweighted shortest-path bridges)
function computeBetweenness() {
  const cb = new Map(PEOPLE.map(p => [p.id, 0]));
  for (const s of PEOPLE) {
    const stack = [];
    const pred = new Map(PEOPLE.map(p => [p.id, []]));
    const sigma = new Map(PEOPLE.map(p => [p.id, 0]));
    const dist = new Map(PEOPLE.map(p => [p.id, -1]));
    sigma.set(s.id, 1);
    dist.set(s.id, 0);
    const q = [s.id];
    while (q.length) {
      const v = q.shift();
      stack.push(v);
      for (const e of adj.get(v)) {
        const w = e.to;
        if (dist.get(w) < 0) {
          q.push(w);
          dist.set(w, dist.get(v) + 1);
        }
        if (dist.get(w) === dist.get(v) + 1) {
          sigma.set(w, sigma.get(w) + sigma.get(v));
          pred.get(w).push(v);
        }
      }
    }
    const delta = new Map(PEOPLE.map(p => [p.id, 0]));
    while (stack.length) {
      const w = stack.pop();
      for (const v of pred.get(w)) {
        delta.set(v, delta.get(v) + (sigma.get(v) / sigma.get(w)) * (1 + delta.get(w)));
      }
      if (w !== s.id) cb.set(w, cb.get(w) + delta.get(w));
    }
  }
  const normFactor = ((PEOPLE.length - 1) * (PEOPLE.length - 2)) || 1;
  PEOPLE.forEach(p => { p.betweenness = (cb.get(p.id) / normFactor) * 100; });
}
computeBetweenness();

/* ==================== EDITORIAL VECTOR PORTRAITS ==================== */

const REAL_PHOTOS = {
  "gref": "portraits/gref.jpg",
  "kostin": "portraits/kostin.jpg",
  "nabiullina": "portraits/nabiullina.jpg",
  "oreshkin": "portraits/oreshkin.jpg",
  "reshetnikov": "portraits/reshetnikov.jpg",
  "siluanov": "portraits/siluanov.jpg",
  "aksakov": "portraits/aksakov.jpg",
  "potanin": "portraits/potanin.jpg",
  "vyugin": "portraits/vyugin.jpg",
  "yurgens": "portraits/yurgens.jpg",
  "verkhoshinsky": "portraits/verkhoshinsky.jpg",
  "vedyakhin": "portraits/vedyakhin.jpg",
  "zubarevich": "portraits/zubarevich.jpg",
  "kim": "portraits/kim.jpg",
  "zabotkin": "portraits/zabotkin.jpg",
  "chistyukhin": "portraits/chistyukhin.jpg",
  "polyakova": "portraits/polyakova.jpg",
  "danilova": "portraits/danilova.jpg",
  "danilov_cb": "portraits/danilov_cb.jpg",
  "mamuta": "portraits/mamuta.jpg",
  "kahrumanova": "portraits/kahrumanova.jpg",
  "tremasov": "portraits/tremasov.jpg",
  "skorobogatova": "portraits/skorobogatova.jpg",
  "moiseev": "portraits/moiseev.jpg",
  "chebeskov": "portraits/chebeskov.jpg",
  "zhuravlev": "portraits/zhuravlev.jpg",
  "shuvalov": "portraits/shuvalov.jpg",
  "tsarev": "portraits/tsarev.jpg",
  "skvortsov": "portraits/skvortsov.jpg",
  "pyanov": "portraits/pyanov.jpg",
  "kulik": "portraits/kulik.jpg",
  "orlova": "portraits/orlova.jpg",
  "gusev": "portraits/gusev.jpg",
  "khotimsky": "portraits/khotimsky.jpg",
  "fradkov": "portraits/fradkov.jpg",
  "shavelev": "portraits/shavelev.jpg",
  "bliznyuk": "portraits/bliznyuk.jpg",
  "markelov": "portraits/markelov.jpg",
  "ovasapyan": "portraits/ovasapyan.jpg",
  "dubynin": "portraits/dubynin.jpg",
  "komlev": "portraits/komlev.jpg",
  "tolmachev": "portraits/tolmachev.jpg",
  "shvetsov": "portraits/shvetsov.jpg",
  "zhidkov": "portraits/zhidkov.jpg",
  "alutin": "portraits/alutin.jpg",
  "blokhin": "portraits/blokhin.jpg",
  "krekoten": "portraits/krekoten.jpg",
  "denisov": "portraits/denisov.jpg",
  "timofeev": "portraits/timofeev.jpg",
  "mikhasenko": "portraits/mikhasenko.jpg",
  "kochetkov": "portraits/kochetkov.jpg",
  "kabakov": "portraits/kabakov.jpg",
  "zvezdochkin": "portraits/zvezdochkin.jpg",
  "illarionov": "portraits/illarionov.jpg",
  "kogan": "portraits/kogan.jpg",
  "smirnova": "portraits/smirnova.jpg",
  "donets": "portraits/donets.jpg",
  "polevoy": "portraits/polevoy.jpg",
  "ufimtsev": "portraits/ufimtsev.jpg",
  "tsikalyuk": "portraits/tsikalyuk.jpg",
  "belyakov": "portraits/belyakov.jpg",
  "zaretsky": "portraits/zaretsky.jpg",
  "vesterovsky": "portraits/vesterovsky.jpg",
  "gusakov": "portraits/gusakov.jpg",
  "chekurova": "portraits/chekurova.jpg",
  "tabakh": "portraits/tabakh.jpg",
  "gribanov": "portraits/gribanov.jpg",
  "tokarev": "portraits/tokarev.jpg",
  "tikhonova": "portraits/tikhonova.jpg",
  "shibanov": "portraits/shibanov.jpg"
};
const loadedPhotos = new Map();
let photosReadyCount = 0;
function loadPortraits() {
Object.entries(REAL_PHOTOS).forEach(([pid, photoPath]) => {
  const img = new Image();
  img.onload = () => {
    loadedPhotos.set(pid, img);
    photosReadyCount++;
    if (photosReadyCount === Object.keys(REAL_PHOTOS).length || photosReadyCount % 10 === 0) {
      if (typeof draw === 'function') draw();
    }
  };
  img.decoding = 'async';
  img.src = photoPath;
});
}

const portraitCacheLight = new Map();
const portraitCacheDark = new Map();

function getPortraitCanvas(person, isDark) {
  const cache = isDark ? portraitCacheDark : portraitCacheLight;
  if (cache.has(person.id)) return cache.get(person.id);

  const avatar = document.createElement('canvas');
  avatar.width = avatar.height = 96;
  const draw = avatar.getContext('2d');
  const sector = SECTORS[person.sector];
  draw.beginPath();
  draw.arc(48, 48, 48, 0, Math.PI * 2);
  draw.clip();
  draw.fillStyle = isDark ? '#232731' : '#F3F4F8';
  draw.fillRect(0, 0, 96, 96);
  draw.fillStyle = (isDark ? sector.hexDark : sector.hexLight) + '20';
  draw.fillRect(0, 0, 96, 96);
  draw.fillStyle = isDark ? '#F4F6FA' : '#2A2E38';
  draw.font = '700 32px system-ui, sans-serif';
  draw.textAlign = 'center';
  draw.textBaseline = 'middle';
  draw.fillText(person.initials, 48, 50);
  cache.set(person.id, avatar);
  return avatar;
}

/* ==================== APP STATE ==================== */

const state = {
  theme: 'light',
  layout: 'cloud', // 'cloud' | 'axes'
  year: 2026,      // 2024 | 2025 | 2026
  selectedId: null,
  hoveredId: null,
  sector: null,
  storyId: null,
  hubsOnly: false,
  edgeFilters: { ally: true, conflict: true, career: true, stage: true },
  pickMode: null,  // null | 'path' | 'compare'
  pickFrom: null,
  pathResult: null,    // { nodes: [], edges: [] }
  comparePair: null,   // [idA, idB]
  view: { x: 0, y: 0, scale: 1 },
  camAnim: null,
  layoutAnim: null,
  pulsePhase: 0,
  pulseRaf: null
};

/* ==================== DOM REFS ==================== */

const wrap = document.getElementById('graph-wrap');
const canvas = document.getElementById('network');
const ctx = canvas.getContext('2d');
const sheet = document.getElementById('person-sheet');
const searchInput = document.getElementById('search-input');
const searchClear = document.getElementById('search-clear');
const searchList = document.getElementById('search-list');
const sectorsStrip = document.getElementById('sectors-strip');
const storiesList = document.getElementById('stories-list');
const mapStats = document.getElementById('map-stats');
const hoverTip = document.getElementById('hover-tip');
const actionBanner = document.getElementById('action-banner');
const actionBannerText = document.getElementById('action-banner-text');
const btnTheme = document.getElementById('btn-theme');
const btnHubs = document.getElementById('btn-hubs');
const btnModeCloud = document.getElementById('mode-cloud');
const btnModeAxes = document.getElementById('mode-axes');

/* ==================== HELPERS ==================== */

const norm = s => s.toLowerCase().replaceAll('ё', 'е').trim();
const pluralRu = new Intl.PluralRules('ru');
function qty(n, forms) {
  const f = pluralRu.select(n);
  return n + ' ' + forms[f === 'one' ? 0 : f === 'few' ? 1 : 2];
}
function sectorColor(sector) {
  return state.theme === 'dark' ? SECTORS[sector].hexDark : SECTORS[sector].hexLight;
}
function edgeColor(type) {
  return state.theme === 'dark' ? EDGE_META[type].hexDark : EDGE_META[type].hexLight;
}
function cssVar(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

function getVisibleNodeIds() {
  const set = new Set();
  for (const p of PEOPLE) {
    if (state.sector && p.sector !== state.sector) continue;
    if (state.hubsOnly && !p.hub) continue;
    set.add(p.id);
  }
  return set;
}

function getVisibleLinks(visibleNodes) {
  return LINKS.filter(l =>
    l.year <= state.year &&
    state.edgeFilters[l.type] &&
    visibleNodes.has(l.from) &&
    visibleNodes.has(l.to)
  );
}

function getFocusSets(visibleLinks) {
  const activeNodes = new Set();
  const activeEdges = new Set();

  if (state.pathResult) {
    state.pathResult.nodes.forEach(id => activeNodes.add(id));
    state.pathResult.edges.forEach(idx => activeEdges.add(idx));
    return { hasFocus: true, activeNodes, activeEdges, pulse: true };
  }

  if (state.comparePair) {
    const [aId, bId] = state.comparePair;
    activeNodes.add(aId);
    activeNodes.add(bId);
    const nA = new Set(visibleLinks.filter(l => l.from === aId || l.to === aId).map(l => l.from === aId ? l.to : l.from));
    const nB = new Set(visibleLinks.filter(l => l.from === bId || l.to === bId).map(l => l.from === bId ? l.to : l.from));
    for (const id of nA) {
      if (nB.has(id)) activeNodes.add(id);
    }
    for (const l of visibleLinks) {
      if (activeNodes.has(l.from) && activeNodes.has(l.to)) activeEdges.add(l.idx);
    }
    return { hasFocus: true, activeNodes, activeEdges, pulse: false };
  }

  if (state.storyId) {
    const story = STORIES.find(s => s.id === state.storyId);
    if (story) {
      story.cast.forEach(id => activeNodes.add(id));
      for (const l of visibleLinks) {
        if (activeNodes.has(l.from) && activeNodes.has(l.to)) activeEdges.add(l.idx);
      }
      return { hasFocus: true, activeNodes, activeEdges, pulse: true };
    }
  }

  const targetId = state.selectedId || state.hoveredId;
  if (targetId) {
    activeNodes.add(targetId);
    for (const l of visibleLinks) {
      if (l.from === targetId || l.to === targetId) {
        activeEdges.add(l.idx);
        activeNodes.add(l.from);
        activeNodes.add(l.to);
      }
    }
    return { hasFocus: true, activeNodes, activeEdges, pulse: false };
  }

  return { hasFocus: false, activeNodes, activeEdges, pulse: false };
}

/* ==================== SHORTEST PATH (BFS) ==================== */

function findShortestPath(startId, endId) {
  if (startId === endId) return { nodes: [startId], edges: [] };
  const visited = new Set([startId]);
  const queue = [{ id: startId, nodes: [startId], edges: [] }];

  while (queue.length) {
    const cur = queue.shift();
    for (const step of adj.get(cur.id)) {
      if (step.link.year > state.year || !state.edgeFilters[step.link.type]) continue;
      if (visited.has(step.to)) continue;
      const nextNodes = [...cur.nodes, step.to];
      const nextEdges = [...cur.edges, step.link.idx];
      if (step.to === endId) return { nodes: nextNodes, edges: nextEdges };
      visited.add(step.to);
      queue.push({ id: step.to, nodes: nextNodes, edges: nextEdges });
    }
  }
  return null;
}

/* ==================== CAMERA & LAYOUT ANIMATION ==================== */

function screenToWorld(sx, sy) {
  return { x: (sx - state.view.x) / state.view.scale, y: (sy - state.view.y) / state.view.scale };
}
function worldToScreen(wx, wy) {
  return { x: wx * state.view.scale + state.view.x, y: wy * state.view.scale + state.view.y };
}

function animateViewTo(tx, ty, ts, duration = 420) {
  const start = performance.now();
  const sx = state.view.x, sy = state.view.y, ss = state.view.scale;
  if (state.camAnim) cancelAnimationFrame(state.camAnim);

  function tick(now) {
    const t = Math.min(1, (now - start) / duration);
    const ease = 1 - Math.pow(1 - t, 3);
    state.view.x = sx + (tx - sx) * ease;
    state.view.y = sy + (ty - sy) * ease;
    state.view.scale = ss + (ts - ss) * ease;
    draw();
    if (t < 1) state.camAnim = requestAnimationFrame(tick);
    else state.camAnim = null;
  }
  state.camAnim = requestAnimationFrame(tick);
}

function switchLayout(mode) {
  if (state.layout === mode) return;
  state.layout = mode;
  btnModeCloud.classList.toggle('is-active', mode === 'cloud');
  btnModeAxes.classList.toggle('is-active', mode === 'axes');
  btnModeCloud.setAttribute('aria-selected', String(mode === 'cloud'));
  btnModeAxes.setAttribute('aria-selected', String(mode === 'axes'));

  const start = performance.now();
  const dur = 580;
  const origins = PEOPLE.map(p => ({ x: p.cx, y: p.cy }));
  if (state.layoutAnim) cancelAnimationFrame(state.layoutAnim);

  function tick(now) {
    const t = Math.min(1, (now - start) / dur);
    const ease = 1 - Math.pow(1 - t, 3);
    PEOPLE.forEach((p, i) => {
      const tx = mode === 'axes' ? p.axesX : p.cloudX;
      const ty = mode === 'axes' ? p.axesY : p.cloudY;
      p.cx = origins[i].x + (tx - origins[i].x) * ease;
      p.cy = origins[i].y + (ty - origins[i].y) * ease;
    });
    draw();
    if (t < 1) state.layoutAnim = requestAnimationFrame(tick);
    else {
      state.layoutAnim = null;
      fitToNodes(state.sector ? PEOPLE.filter(p => p.sector === state.sector) : PEOPLE, true, 75);
    }
  }
  state.layoutAnim = requestAnimationFrame(tick);
}

function fitToNodes(nodeList, animate = true, pad = 75) {
  const list = nodeList && nodeList.length ? nodeList : PEOPLE;
  const w = wrap.clientWidth, h = wrap.clientHeight;
  if (!w || !h) return;

  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (const p of list) {
    const px = state.layout === 'axes' ? p.axesX : p.cloudX;
    const py = state.layout === 'axes' ? p.axesY : p.cloudY;
    minX = Math.min(minX, px - p.radius - 35);
    maxX = Math.max(maxX, px + p.radius + 35);
    minY = Math.min(minY, py - p.radius - 20);
    maxY = Math.max(maxY, py + p.radius + 40);
  }
  if (state.layout === 'axes') {
    minX = Math.min(minX, AXES_BOX.left - 40);
    maxX = Math.max(maxX, AXES_BOX.right + 40);
    minY = Math.min(minY, AXES_BOX.top - 50);
    maxY = Math.max(maxY, AXES_BOX.bottom + 40);
  } else if (!state.sector || state.sector === 'moex') {
    minX = Math.min(minX, ORBIT.cx - ORBIT.r - 10);
    maxX = Math.max(maxX, ORBIT.cx + ORBIT.r + 10);
    minY = Math.min(minY, ORBIT.cy - ORBIT.r - 10);
    maxY = Math.max(maxY, ORBIT.cy + ORBIT.r + 10);
  }

  const bw = maxX - minX + pad * 2;
  const bh = maxY - minY + pad * 2;
  const scale = Math.min(1.5, Math.max(0.28, Math.min(w / bw, h / bh)));
  const tx = w / 2 - ((minX + maxX) / 2) * scale;
  const ty = h / 2 - ((minY + maxY) / 2) * scale;

  if (animate) animateViewTo(tx, ty, scale, 420);
  else {
    state.view.x = tx; state.view.y = ty; state.view.scale = scale;
    draw();
  }
}

function focusOnNode(person) {
  const w = wrap.clientWidth, h = wrap.clientHeight;
  const isDesktop = w >= 768;
  const targetScale = Math.min(1.55, Math.max(state.view.scale, isDesktop ? 1.08 : 1.0));
  const offsetX = isDesktop ? w * 0.35 : w * 0.5;
  const offsetY = isDesktop ? h * 0.46 : h * 0.36;
  animateViewTo(offsetX - person.cx * targetScale, offsetY - person.cy * targetScale, targetScale, 420);
}

function zoomAt(factor, cx, cy) {
  if (state.camAnim) { cancelAnimationFrame(state.camAnim); state.camAnim = null; }
  const nextScale = Math.min(2.6, Math.max(0.3, state.view.scale * factor));
  const ratio = nextScale / state.view.scale;
  state.view.x = cx - (cx - state.view.x) * ratio;
  state.view.y = cy - (cy - state.view.y) * ratio;
  state.view.scale = nextScale;
  draw();
}

function ensurePulseLoop(shouldRun) {
  if (shouldRun && !state.pulseRaf) {
    function step() {
      state.pulsePhase = (state.pulsePhase + 0.012) % 1;
      draw();
      state.pulseRaf = requestAnimationFrame(step);
    }
    state.pulseRaf = requestAnimationFrame(step);
  } else if (!shouldRun && state.pulseRaf) {
    cancelAnimationFrame(state.pulseRaf);
    state.pulseRaf = null;
  }
}

/* ==================== CANVAS RENDERING ==================== */

function resizeCanvas() {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const w = wrap.clientWidth, h = wrap.clientHeight;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  canvas.style.width = w + 'px';
  canvas.style.height = h + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  draw();
}

function drawRoundedRect(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.lineTo(x + w - r, y);
  c.quadraticCurveTo(x + w, y, x + w, y + r);
  c.lineTo(x + w, y + h - r);
  c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  c.lineTo(x + r, y + h);
  c.quadraticCurveTo(x, y + h, x, y + h - r);
  c.lineTo(x, y + r);
  c.quadraticCurveTo(x, y, x + r, y);
  c.closePath();
}

function drawAxesBackdrop(c) {
  const midX = (AXES_BOX.left + AXES_BOX.right) / 2;
  const midY = (AXES_BOX.top + AXES_BOX.bottom) / 2;

  c.save();
  // Quadrant subtle fills
  const alpha = state.theme === 'dark' ? 0.06 : 0.035;
  c.fillStyle = `rgba(190, 24, 93, ${alpha})`;
  c.fillRect(AXES_BOX.left, AXES_BOX.top, midX - AXES_BOX.left, midY - AXES_BOX.top);
  c.fillStyle = `rgba(15, 118, 110, ${alpha})`;
  c.fillRect(midX, midY, AXES_BOX.right - midX, AXES_BOX.bottom - midY);

  // Axis lines
  c.strokeStyle = cssVar('--line-strong');
  c.lineWidth = 1.6;
  c.setLineDash([6, 6]);
  c.beginPath();
  c.moveTo(AXES_BOX.left, midY);
  c.lineTo(AXES_BOX.right, midY);
  c.moveTo(midX, AXES_BOX.top);
  c.lineTo(midX, AXES_BOX.bottom);
  c.stroke();
  c.setLineDash([]);

  // Axis labels
  c.font = '800 13px Onest, sans-serif';
  c.fillStyle = cssVar('--ink-soft');
  c.textBaseline = 'middle';

  c.textAlign = 'left';
  c.fillText('← ГОЛУБИ · СНИЖАТЬ СТАВКУ И СТИМУЛИРОВАТЬ РОСТ', AXES_BOX.left, midY - 16);
  c.textAlign = 'right';
  c.fillText('ЯСТРЕБЫ · ЖЁСТКАЯ ДКП И КОНТРОЛЬ ИНФЛЯЦИИ →', AXES_BOX.right, midY - 16);

  c.textAlign = 'center';
  c.fillText('↑ ЦИФРОВЫЕ ЭКОСИСТЕМЫ, ФИНТЕХ И МАРКЕТПЛЕЙСЫ', midX, AXES_BOX.top - 22);
  c.fillText('↓ КЛАССИЧЕСКИЕ ИНСТИТУТЫ, БЮДЖЕТ И РЕГУЛЯТОРЫ', midX, AXES_BOX.bottom + 24);
  c.restore();
}

function drawOrbitCluster(c, visibleNodes, hasFocus, activeNodes) {
  if (state.layout !== 'cloud') return;
  const anyVisible = ORBIT.members.some(id => visibleNodes.has(id));
  if (!anyVisible) return;
  const anyActive = ORBIT.members.some(id => activeNodes.has(id));
  const alpha = hasFocus && !anyActive ? 0.2 : 1;

  c.save();
  c.globalAlpha = alpha;

  const grad = c.createRadialGradient(ORBIT.cx, ORBIT.cy, ORBIT.r * 0.12, ORBIT.cx, ORBIT.cy, ORBIT.r);
  grad.addColorStop(0, '#3B1D79');
  grad.addColorStop(1, '#1A1330');

  c.beginPath();
  c.arc(ORBIT.cx, ORBIT.cy, ORBIT.r, 0, Math.PI * 2);
  c.fillStyle = grad;
  c.fill();
  c.lineWidth = anyActive && hasFocus ? 3.2 : 2;
  c.strokeStyle = anyActive && hasFocus ? '#FF0508' : 'rgba(141, 95, 255, 0.62)';
  c.stroke();

  c.beginPath();
  c.setLineDash([4, 5]);
  c.arc(ORBIT.cx, ORBIT.cy, 88, 0, Math.PI * 2);
  c.lineWidth = 1;
  c.strokeStyle = 'rgba(223, 211, 249, 0.28)';
  c.stroke();
  c.setLineDash([]);

  // Finuslugi red pill badge inside orbit top
  drawRoundedRect(c, ORBIT.cx - 46, ORBIT.cy - ORBIT.r + 16, 92, 20, 6);
  c.fillStyle = '#FF0508';
  c.fill();
  c.font = '700 11px Onest, sans-serif';
  c.fillStyle = '#FFFFFF';
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillText('финуслуги', ORBIT.cx, ORBIT.cy - ORBIT.r + 26.5);

  c.font = '600 9.5px Onest, sans-serif';
  c.fillStyle = 'rgba(223, 211, 249, 0.85)';
  c.fillText('МОСБИРЖА × ЭКОСИСТЕМА', ORBIT.cx, ORBIT.cy - ORBIT.r + 47);

  c.restore();
}

function drawEdge(c, link, isActive, hasFocus, withPulse) {
  const a = byId.get(link.from);
  const b = byId.get(link.to);
  const dx = b.cx - a.cx;
  const dy = b.cy - a.cy;
  const dist = Math.hypot(dx, dy) || 1;
  const nx = -dy / dist;
  const ny = dx / dist;

  const side = (link.idx % 2 === 0 ? 1 : -1) * (1 + link.parallelIndex * 0.72);
  const curveAmt = Math.min(70, dist * 0.16) * side;
  const cx = (a.cx + b.cx) / 2 + nx * curveAmt;
  const cy = (a.cy + b.cy) / 2 + ny * curveAmt;

  c.save();
  c.beginPath();
  c.moveTo(a.cx, a.cy);
  c.quadraticCurveTo(cx, cy, b.cx, b.cy);

  const color = edgeColor(link.type);
  c.strokeStyle = color;

  if (state.pathResult && isActive) {
    c.globalAlpha = 0.96;
    c.lineWidth = 3.5;
  } else if (isActive) {
    c.globalAlpha = 0.9;
    c.lineWidth = link.type === 'conflict' ? 2.7 : 2.2;
  } else if (hasFocus) {
    c.globalAlpha = state.theme === 'dark' ? 0.065 : 0.075;
    c.lineWidth = 1;
  } else {
    c.globalAlpha = link.type === 'conflict' ? 0.54 : 0.28;
    c.lineWidth = link.type === 'conflict' ? 1.8 : 1.25;
  }

  if (link.type === 'stage') c.setLineDash([5, 5]);
  else if (link.type === 'career') c.setLineDash([8, 3.5]);
  else c.setLineDash([]);

  c.lineCap = 'round';
  c.stroke();

  // Animated pulse dot traveling along active path / story edge
  if (withPulse && isActive) {
    const t = state.pulsePhase;
    const inv = 1 - t;
    const px = inv * inv * a.cx + 2 * inv * t * cx + t * t * b.cx;
    const py = inv * inv * a.cy + 2 * inv * t * cy + t * t * b.cy;
    c.setLineDash([]);
    c.globalAlpha = 1;
    c.beginPath();
    c.arc(px, py, 4.2, 0, Math.PI * 2);
    c.fillStyle = color;
    c.fill();
    c.beginPath();
    c.arc(px, py, 2, 0, Math.PI * 2);
    c.fillStyle = '#ffffff';
    c.fill();
  }

  c.restore();
}

function drawMedallion(c, p, isSelected, isHovered, isActive, hasFocus) {
  const alpha = hasFocus && !isActive ? 0.16 : 1;
  const sColor = sectorColor(p.sector);
  const r = p.radius;

  c.save();
  c.globalAlpha = alpha;

  if (isSelected || isHovered || p.hub) {
    c.beginPath();
    c.arc(p.cx, p.cy, r + (p.hub ? 5.2 : 2.5), 0, Math.PI * 2);
    c.fillStyle = isSelected
      ? (state.theme === 'dark' ? 'rgba(216,247,138,0.22)' : 'rgba(24,155,72,0.16)')
      : p.hub
        ? 'rgba(244, 196, 0, 0.24)'
        : 'rgba(17, 19, 21, 0.08)';
    c.fill();
  }

  if (p.hub) {
    c.beginPath();
    c.arc(p.cx, p.cy, r + 4, 0, Math.PI * 2);
    c.lineWidth = 3.5;
    c.strokeStyle = cssVar('--hub');
    c.stroke();
  }

  if (isSelected) {
    c.beginPath();
    c.arc(p.cx, p.cy, r + (p.hub ? 8.8 : 5.5), 0, Math.PI * 2);
    c.lineWidth = 2.4;
    c.strokeStyle = '#FF0508';
    c.stroke();
  }

  // Draw real photo clipped in circle (fallback to editorial vector portrait)
  const realImg = loadedPhotos.get(p.id);
  if (realImg) {
    c.save();
    c.beginPath();
    c.arc(p.cx, p.cy, r, 0, Math.PI * 2);
    c.clip();
    c.drawImage(realImg, p.cx - r, p.cy - r, r * 2, r * 2);
    c.restore();
  } else {
    const img = getPortraitCanvas(p, state.theme === 'dark');
    c.drawImage(img, p.cx - r, p.cy - r, r * 2, r * 2);
  }

  // Sector border ring
  c.beginPath();
  c.arc(p.cx, p.cy, r, 0, Math.PI * 2);
  c.lineWidth = isSelected || isHovered ? 2.6 : 1.9;
  c.strokeStyle = sColor;
  c.stroke();

  c.restore();
}

function drawLabel(c, p, isSelected, isHovered, isActive, hasFocus) {
  const zoom = state.view.scale;
  const show = isSelected || isHovered || (hasFocus && isActive) || p.hub || zoom >= 0.72 || p.degree >= 5;
  if (!show) return;

  const alpha = hasFocus && !isActive ? 0.14 : 1;
  const usePill = isSelected || isHovered || (hasFocus && isActive) || (p.inOrbit && state.layout === 'cloud');

  c.save();
  c.globalAlpha = alpha;

  const fontSize = p.hub ? 12 : 11;
  c.font = `${isSelected || p.hub ? 700 : 600} ${fontSize}px Onest, sans-serif`;
  c.textAlign = 'center';
  c.textBaseline = 'top';

  const line1 = p.given;
  const line2 = p.family;
  const textW = Math.max(c.measureText(line1).width, c.measureText(line2).width);
  const lineH = fontSize * 1.18;
  const yStart = p.cy + p.radius + (p.hub ? 7.5 : 4.5);

  if (usePill) {
    const padX = 6.5, padY = 3;
    const boxW = textW + padX * 2;
    const boxH = lineH * 2 + padY * 2 - 2;
    drawRoundedRect(c, p.cx - boxW / 2, yStart - padY, boxW, boxH, 7);
    c.fillStyle = isSelected
      ? '#FF0508'
      : cssVar('--pill-bg');
    c.fill();
    c.lineWidth = 1;
    c.strokeStyle = isSelected ? 'transparent' : cssVar('--pill-border');
    c.stroke();

    c.fillStyle = isSelected
      ? '#FFFFFF'
      : cssVar('--ink');
    c.fillText(line1, p.cx, yStart);
    c.fillText(line2, p.cx, yStart + lineH);
  } else {
    c.lineWidth = 3.5;
    c.strokeStyle = cssVar('--bg');
    c.lineJoin = 'round';
    c.strokeText(line1, p.cx, yStart);
    c.strokeText(line2, p.cx, yStart + lineH);
    c.fillStyle = cssVar('--ink');
    c.fillText(line1, p.cx, yStart);
    c.fillText(line2, p.cx, yStart + lineH);
  }

  if ((zoom >= 1.15 || isSelected || isHovered) && (!hasFocus || isActive)) {
    c.font = '500 9.5px Onest, sans-serif';
    const orgY = yStart + lineH * 2 + (usePill ? 4 : 1);
    c.fillStyle = (p.inOrbit && state.layout === 'cloud' && !usePill) ? 'rgba(238,242,238,0.82)' : cssVar('--ink-muted');
    c.fillText(p.org, p.cx, orgY);
  }

  c.restore();
}

function drawZoneWatermarks(c, hasFocus) {
  if (hasFocus || state.layout !== 'cloud') return;
  const zones = [
    { sector: 'cbr', text: 'БАНК РОССИИ', x: 745, y: 45 },
    { sector: 'gov', text: 'МИНФИН · ВЛАСТЬ · ДУМА', x: 1125, y: 120 },
    { sector: 'banks', text: 'КРУПНЕЙШИЕ БАНКИ', x: 280, y: 130 },
    { sector: 'fintech', text: 'ФИНТЕХ И МАРКЕТПЛЕЙСЫ', x: 775, y: 925 },
    { sector: 'market', text: 'БРОКЕРЫ И АНАЛИТИКИ', x: 1370, y: 945 },
    { sector: 'insure', text: 'СТРАХОВАНИЕ И НПФ', x: 1525, y: 170 },
    { sector: 'media', text: 'РЕЙТИНГИ И ФИНМЕДИА', x: 1195, y: 18 }
  ];
  c.save();
  c.font = '700 11px Onest, sans-serif';
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  for (const z of zones) {
    if (state.sector && state.sector !== z.sector) continue;
    c.globalAlpha = state.theme === 'dark' ? 0.55 : 0.48;
    c.fillStyle = sectorColor(z.sector);
    c.fillText(z.text, z.x, z.y);
  }
  c.restore();
}

function renderScene(c, w, h) {
  c.clearRect(0, 0, w, h);

  const visibleNodes = getVisibleNodeIds();
  const visibleLinks = getVisibleLinks(visibleNodes);
  const { hasFocus, activeNodes, activeEdges, pulse } = getFocusSets(visibleLinks);

  ensurePulseLoop(pulse && !state.layoutAnim);

  mapStats.innerHTML = `<b>${qty(visibleNodes.size, ['фигура', 'фигуры', 'фигур'])}</b> · ${qty(visibleLinks.length, ['связь', 'связи', 'связей'])}`;

  c.save();
  c.translate(state.view.x, state.view.y);
  c.scale(state.view.scale, state.view.scale);

  if (state.layout === 'axes') drawAxesBackdrop(c);
  else drawZoneWatermarks(c, hasFocus);

  drawOrbitCluster(c, visibleNodes, hasFocus, activeNodes);

  for (const l of visibleLinks) {
    if (!activeEdges.has(l.idx)) drawEdge(c, l, false, hasFocus, false);
  }
  for (const l of visibleLinks) {
    if (activeEdges.has(l.idx)) drawEdge(c, l, true, hasFocus, pulse);
  }

  const ordered = PEOPLE.filter(p => visibleNodes.has(p.id));
  for (const p of ordered) {
    if (!activeNodes.has(p.id)) drawMedallion(c, p, p.id === state.selectedId, p.id === state.hoveredId, false, hasFocus);
  }
  for (const p of ordered) {
    if (activeNodes.has(p.id)) drawMedallion(c, p, p.id === state.selectedId, p.id === state.hoveredId, true, hasFocus);
  }
  for (const p of ordered) {
    if (!activeNodes.has(p.id)) drawLabel(c, p, p.id === state.selectedId, p.id === state.hoveredId, false, hasFocus);
  }
  for (const p of ordered) {
    if (activeNodes.has(p.id)) drawLabel(c, p, p.id === state.selectedId, p.id === state.hoveredId, true, hasFocus);
  }

  c.restore();
}

function draw() {
  renderScene(ctx, wrap.clientWidth, wrap.clientHeight);
}

/* ==================== EXPORT PNG ==================== */

function exportPNG() {
  const w = wrap.clientWidth, h = wrap.clientHeight;
  const out = document.createElement('canvas');
  const scale = 2;
  out.width = w * scale;
  out.height = h * scale;
  const oc = out.getContext('2d');
  oc.scale(scale, scale);

  // Background
  oc.fillStyle = cssVar('--bg');
  oc.fillRect(0, 0, w, h);
  renderScene(oc, w, h);

  // Header watermark bar
  oc.fillStyle = state.theme === 'dark' ? 'rgba(13,19,21,0.88)' : 'rgba(255,255,255,0.9)';
  drawRoundedRect(oc, 18, 16, 360, 50, 12);
  oc.fill();
  oc.strokeStyle = cssVar('--line');
  oc.lineWidth = 1;
  oc.stroke();

  drawRoundedRect(oc, 30, 24, 78, 22, 6);
  oc.fillStyle = '#FF0508';
  oc.fill();
  oc.font = '700 11.5px Onest, sans-serif';
  oc.fillStyle = '#FFFFFF';
  oc.textAlign = 'center';
  oc.textBaseline = 'middle';
  oc.fillText('финуслуги', 69, 35.5);

  oc.font = '800 13px Onest, sans-serif';
  oc.fillStyle = cssVar('--ink');
  oc.textAlign = 'left';
  oc.textBaseline = 'top';
  oc.fillText('АТЛАС ФИНАНСОВ — 2026', 118, 26);

  oc.font = '500 11px Onest, sans-serif';
  oc.fillStyle = cssVar('--ink-soft');
  const sub = state.selectedId
    ? `Фокус: ${byId.get(state.selectedId).name}`
    : state.storyId
      ? `Сюжет: ${STORIES.find(s => s.id === state.storyId).title}`
      : state.pathResult
        ? `6 рукопожатий: ${byId.get(state.pathResult.nodes[0]).family} → ${byId.get(state.pathResult.nodes.at(-1)).family}`
        : `70 фигур · срез ${state.year}`;
  oc.fillText(sub, 32, 46);

  const link = document.createElement('a');
  link.download = `atlas-finance-${state.year}.png`;
  link.href = out.toDataURL('image/png');
  link.click();
}

/* ==================== DETAIL SHEETS ==================== */

function parseBioWithMentions(paragraphs) {
  const frag = document.createDocumentFragment();
  const regex = /\[\[([a-z0-9_]+)\|([^\]]+)\]\]/g;
  for (const text of paragraphs) {
    const p = document.createElement('p');
    let last = 0, m;
    while ((m = regex.exec(text)) !== null) {
      if (m.index > last) p.append(document.createTextNode(text.slice(last, m.index)));
      const targetId = m[1], label = m[2];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sheet__mention';
      btn.textContent = label;
      btn.addEventListener('click', () => selectPerson(targetId, true));
      p.append(btn);
      last = regex.lastIndex;
    }
    if (last < text.length) p.append(document.createTextNode(text.slice(last)));
    frag.append(p);
  }
  return frag;
}

function openSheet() {
  sheet.classList.add('is-open');
  syncUI();
}

function describeLink(link) {
  return link.audit === 'Источник указан' ? link.note : link.audit + '. ' + link.note;
}

function renderPersonSheet(person) {
  sheet.innerHTML = '';

  const head = document.createElement('div');
  head.className = 'sheet__head';
  const left = document.createElement('div');
  left.className = 'sheet__head-left';

  // Mini portrait avatar in sheet header
  const avWrap = document.createElement('div');
  avWrap.className = 'sheet__avatar';
  avWrap.style.borderColor = person.hub ? cssVar('--hub') : sectorColor(person.sector);
  const avImg = document.createElement('img');
  avImg.src = REAL_PHOTOS[person.id] || getPortraitCanvas(person, state.theme === 'dark').toDataURL();
  avImg.width = 48; avImg.height = 48; avImg.alt = person.name;
  avWrap.append(avImg);

  const info = document.createElement('div');
  const kicker = document.createElement('div');
  kicker.className = 'sheet__kicker';
  const kDot = document.createElement('span');
  kDot.className = 'k-dot';
  kDot.style.background = sectorColor(person.sector);
  kicker.append(kDot, document.createTextNode(SECTORS[person.sector].label));
  if (person.hub) {
    const tag = document.createElement('span');
    tag.className = 'sheet__hub-tag';
    tag.textContent = 'Человек-хаб';
    kicker.append(tag);
  }

  const given = document.createElement('div');
  given.className = 'sheet__given';
  given.textContent = person.given;

  const family = document.createElement('div');
  family.className = 'sheet__family';
  family.textContent = person.family;

  const role = document.createElement('div');
  role.className = 'sheet__role';
  role.textContent = person.role;

  info.append(kicker, given, family, role);
  left.append(avWrap, info);

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'sheet__close';
  closeBtn.setAttribute('aria-label', 'Закрыть карточку');
  closeBtn.textContent = '×';
  closeBtn.addEventListener('click', clearSelection);

  head.append(left, closeBtn);

  const body = document.createElement('div');
  body.className = 'sheet__body';

  const bio = document.createElement('div');
  bio.className = 'sheet__bio';
  if (person.bio.length) bio.append(parseBioWithMentions(person.bio));
  const evidence = document.createElement('p');
  if (person.roleSource) {
    const source = document.createElement('a');
    source.href = person.roleSource;
    source.textContent = 'Источник должности';
    evidence.append(source);
  } else {
    evidence.textContent = person.roleAudit;
  }
  bio.append(evidence);
  bio.append(Object.assign(document.createElement('a'), {href: 'people/' + person.id.replaceAll('_', '-') + '/', textContent: 'Страница участника'}));
  body.append(bio);
  if (person.photoCredit) {
    const credit = document.createElement('p');
    credit.className = 'photo-credit';
    const origin = document.createElement('a');
    origin.href = person.photoCredit.source;
    origin.textContent = person.photoCredit.author;
    credit.append('Источник фото · ', origin);
    if (person.photoCredit.license) {
      const license = document.createElement('a');
      license.href = person.photoCredit.license;
      license.textContent = person.photoCredit.label;
      credit.append(' · ', license);
    }
    credit.append(' · кадрировано');
    body.append(credit);
  }

  // Action buttons: Shortest Path & Compare
  const actions = document.createElement('div');
  actions.className = 'sheet__actions';

  const pathBtn = document.createElement('button');
  pathBtn.type = 'button';
  pathBtn.className = 'sheet__btn sheet__btn--primary';
  pathBtn.textContent = 'Найти путь до…';
  pathBtn.addEventListener('click', () => startPickMode('path', person.id));

  const cmpBtn = document.createElement('button');
  cmpBtn.type = 'button';
  cmpBtn.className = 'sheet__btn';
  cmpBtn.textContent = 'Сравнить с…';
  cmpBtn.addEventListener('click', () => startPickMode('compare', person.id));

  actions.append(pathBtn, cmpBtn);
  body.append(actions);

  const order = ['conflict', 'ally', 'career', 'stage'];
  for (const type of order) {
    const ties = adj.get(person.id).filter(item => item.link.type === type && item.link.year <= state.year);
    if (!ties.length) continue;

    const grp = document.createElement('div');
    grp.className = 'sheet__group';

    const title = document.createElement('div');
    title.className = 'sheet__group-title';
    const bar = document.createElement('span');
    bar.className = 'g-bar';
    bar.style.background = edgeColor(type);
    title.append(bar, document.createTextNode(`${EDGE_META[type].label} (${ties.length})`));
    grp.append(title);

    const list = document.createElement('div');
    list.className = 'tie-list';

    for (const item of ties) {
      const other = byId.get(item.to);
      const card = document.createElement('div');
      card.className = 'tie-card';

      const top = document.createElement('div');
      top.className = 'tie-card__top';

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `tie-person tie-person--${type}`;
      btn.textContent = other.name;
      btn.addEventListener('click', () => selectPerson(other.id, true));
      top.append(btn);

      if (item.link.source) {
        const src = document.createElement('a');
        src.className = 'tie-card__src';
        src.href = item.link.source;
        src.target = '_blank';
        src.rel = 'noopener';
        src.textContent = 'Источник ↗';
        top.append(src);
      }

      const note = document.createElement('div');
      note.className = 'tie-card__note';
      note.textContent = describeLink(item.link);
      card.append(top, note);

      list.append(card);
    }
    grp.append(list);
    body.append(grp);
  }

  sheet.append(head, body);
  openSheet();
}

function renderStorySheet(story) {
  sheet.innerHTML = '';

  const head = document.createElement('div');
  head.className = 'sheet__head';
  const left = document.createElement('div');
  const kicker = document.createElement('div');
  kicker.className = 'sheet__kicker';
  const kDot = document.createElement('span');
  kDot.className = 'k-dot';
  kDot.style.background = story.color;
  kicker.append(kDot, document.createTextNode(story.kicker));

  const title = document.createElement('div');
  title.className = 'sheet__family';
  title.textContent = story.title;
  left.append(kicker, title);

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'sheet__close';
  closeBtn.textContent = '×';
  closeBtn.addEventListener('click', clearSelection);
  head.append(left, closeBtn);

  const body = document.createElement('div');
  body.className = 'sheet__body';

  const summary = document.createElement('div');
  summary.className = 'sheet__bio';
  const p = document.createElement('p');
  p.textContent = story.summary;
  summary.append(p);
  body.append(summary);
  const sources = document.createElement('ul');
  for (const [url, label] of story.sources) {
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.href = url;
    link.textContent = label;
    item.append(link);
    sources.append(item);
  }
  body.append(sources);

  if (story.moneyImpact) {
    const money = document.createElement('div');
    money.className = 'sheet__money-box';
    money.innerHTML = `<b>Что это значит для ваших денег</b>${story.moneyImpact}`;
    body.append(money);
  }

  const grp = document.createElement('div');
  grp.className = 'sheet__group';
  const gTitle = document.createElement('div');
  gTitle.className = 'sheet__group-title';
  gTitle.textContent = `Ключевые участники (${story.steps.length})`;
  grp.append(gTitle);

  const list = document.createElement('div');
  list.className = 'tie-list';
  for (const step of story.steps) {
    const person = byId.get(step.id);
    const card = document.createElement('div');
    card.className = 'tie-card';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tie-person';
    btn.style.color = sectorColor(person.sector);
    btn.textContent = `${person.name} · ${person.org}`;
    btn.addEventListener('click', () => selectPerson(person.id, true));
    const note = document.createElement('div');
    note.className = 'tie-card__note';
    note.textContent = step.text;
    card.append(btn, note);
    list.append(card);
  }
  grp.append(list);
  body.append(grp);

  sheet.append(head, body);
  openSheet();
}

function renderPathSheet(fromId, toId, result) {
  sheet.innerHTML = '';
  const fromP = byId.get(fromId);
  const toP = byId.get(toId);

  const head = document.createElement('div');
  head.className = 'sheet__head';
  const left = document.createElement('div');
  const kicker = document.createElement('div');
  kicker.className = 'sheet__kicker';
  kicker.textContent = result
    ? `6 рукопожатий · ${qty(result.edges.length, ['шаг', 'шага', 'шагов'])}`
    : 'Цепочка не найдена';

  const title = document.createElement('div');
  title.className = 'sheet__family';
  title.style.fontSize = '18px';
  title.textContent = `${fromP.family} → ${toP.family}`;
  left.append(kicker, title);

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'sheet__close';
  closeBtn.textContent = '×';
  closeBtn.addEventListener('click', clearSelection);
  head.append(left, closeBtn);

  const body = document.createElement('div');
  body.className = 'sheet__body';

  if (!result) {
    const p = document.createElement('p');
    p.className = 'sheet__role';
    p.textContent = 'При текущих фильтрах связей или году среза прямой цепочки нет. Включите 2026 год и все типы связей.';
    body.append(p);
  } else {
    const chain = document.createElement('div');
    chain.className = 'path-chain';
    for (let i = 0; i < result.edges.length; i++) {
      const a = byId.get(result.nodes[i]);
      const b = byId.get(result.nodes[i + 1]);
      const link = LINKS[result.edges[i]];
      const step = document.createElement('div');
      step.className = 'path-step';
      step.style.borderLeftColor = edgeColor(link.type);

      const pair = document.createElement('div');
      pair.className = 'path-step__pair';
      pair.textContent = `${i + 1}. ${a.name} ↔ ${b.name} (${EDGE_META[link.type].short})`;

      const note = document.createElement('div');
      note.className = 'path-step__note';
      note.textContent = describeLink(link);

      step.append(pair, note);
      chain.append(step);
    }
    body.append(chain);
  }

  sheet.append(head, body);
  openSheet();
}

function renderCompareSheet(aId, bId) {
  sheet.innerHTML = '';
  const a = byId.get(aId), b = byId.get(bId);
  const direct = LINKS.filter(l => l.year <= state.year && ((l.from === aId && l.to === bId) || (l.from === bId && l.to === aId)));

  const mapA = new Map();
  adj.get(aId).filter(x => x.link.year <= state.year).forEach(x => mapA.set(x.to, x.link));
  const common = [];
  adj.get(bId).filter(x => x.link.year <= state.year).forEach(x => {
    if (mapA.has(x.to)) common.push({ person: byId.get(x.to), linkA: mapA.get(x.to), linkB: x.link });
  });

  const head = document.createElement('div');
  head.className = 'sheet__head';
  const left = document.createElement('div');
  const kicker = document.createElement('div');
  kicker.className = 'sheet__kicker';
  kicker.textContent = `Сравнение · ${qty(common.length, ['общий контакт', 'общих контакта', 'общих контактов'])}`;

  const title = document.createElement('div');
  title.className = 'sheet__family';
  title.style.fontSize = '18px';
  title.textContent = `${a.family} × ${b.family}`;
  left.append(kicker, title);

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'sheet__close';
  closeBtn.textContent = '×';
  closeBtn.addEventListener('click', clearSelection);
  head.append(left, closeBtn);

  const body = document.createElement('div');
  body.className = 'sheet__body';

  if (direct.length) {
    const grp = document.createElement('div');
    grp.className = 'sheet__group';
    grp.style.borderTop = '0';
    grp.style.paddingTop = '0';
    grp.innerHTML = `<div class="sheet__group-title">Прямая связь</div>`;
    for (const l of direct) {
      const card = document.createElement('div');
      card.className = 'tie-card';
      const note = document.createElement('div');
      note.className = 'tie-card__note';
      note.textContent = EDGE_META[l.type].label + ' · ' + describeLink(l);
      card.append(note);
      grp.append(card);
    }
    body.append(grp);
  } else {
    const p = document.createElement('div');
    p.className = 'sheet__role';
    p.textContent = 'Прямой документированной связи на карте нет — можно посмотреть общих знакомых ниже или построить цепочку.';
    body.append(p);
  }

  const pathBtn = document.createElement('button');
  pathBtn.type = 'button';
  pathBtn.className = 'sheet__btn sheet__btn--primary';
  pathBtn.textContent = 'Показать кратчайший путь между ними';
  pathBtn.addEventListener('click', () => runPath(aId, bId));
  body.append(pathBtn);

  if (common.length) {
    const grp = document.createElement('div');
    grp.className = 'sheet__group';
    grp.innerHTML = `<div class="sheet__group-title">Общие связи (${common.length})</div>`;
    const list = document.createElement('div');
    list.className = 'tie-list';
    for (const item of common) {
      const card = document.createElement('div');
      card.className = 'tie-card';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tie-person';
      btn.style.color = sectorColor(item.person.sector);
      btn.textContent = `${item.person.name} (${item.person.org})`;
      btn.addEventListener('click', () => selectPerson(item.person.id, true));
      const note = document.createElement('div');
      note.className = 'tie-card__note';
      note.textContent = `С ${a.family}: ${EDGE_META[item.linkA.type].short} · С ${b.family}: ${EDGE_META[item.linkB.type].short}`;
      card.append(btn, note);
      list.append(card);
    }
    grp.append(list);
    body.append(grp);
  }

  sheet.append(head, body);
  openSheet();
}

function renderHandshakesMenu() {
  sheet.innerHTML = '';
  const head = document.createElement('div');
  head.className = 'sheet__head';
  const left = document.createElement('div');
  left.innerHTML = `<div class="sheet__kicker">6 рукопожатий</div><div class="sheet__family">Неожиданные связи</div>`;
  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'sheet__close';
  closeBtn.textContent = '×';
  closeBtn.addEventListener('click', clearSelection);
  head.append(left, closeBtn);

  const body = document.createElement('div');
  body.className = 'sheet__body';

  const intro = document.createElement('div');
  intro.className = 'sheet__role';
  intro.textContent = 'Выберите готовую пару — карта найдёт кратчайшую цепочку союзов, споров или карьерных переходов между ними.';
  body.append(intro);

  for (const pr of HANDSHAKE_PRESETS) {
    const a = byId.get(pr.from), b = byId.get(pr.to);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'preset-btn';
    btn.innerHTML = `<b>${a.name} → ${b.name}</b><small>${pr.desc}</small>`;
    btn.addEventListener('click', () => runPath(pr.from, pr.to));
    body.append(btn);
  }

  sheet.append(head, body);
  openSheet();
}

function renderRankingsSheet() {
  sheet.innerHTML = '';
  const head = document.createElement('div');
  head.className = 'sheet__head';
  const left = document.createElement('div');
  left.innerHTML = `<div class="sheet__kicker">Анализ графа · 70 фигур</div><div class="sheet__family">Цифры карты</div>`;
  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'sheet__close';
  closeBtn.textContent = '×';
  closeBtn.addEventListener('click', clearSelection);
  head.append(left, closeBtn);

  const body = document.createElement('div');
  body.className = 'sheet__body';

  function addSection(title, list, valFn) {
    const grp = document.createElement('div');
    grp.className = 'sheet__group';
    grp.innerHTML = `<div class="sheet__group-title">${title}</div>`;
    list.forEach((p, idx) => {
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'rank-row';
      row.innerHTML = `
        <span class="rank-row__left">
          <span class="rank-row__num">${idx + 1}</span>
          <span><div class="rank-row__name">${p.name}</div><div class="rank-row__org">${p.org}</div></span>
        </span>
        <span class="rank-row__val">${valFn(p)}</span>
      `;
      row.addEventListener('click', () => selectPerson(p.id, true));
      grp.append(row);
    });
    body.append(grp);
  }

  const topHubs = [...PEOPLE].sort((a, b) => b.degree - a.degree).slice(0, 5);
  const topBridges = [...PEOPLE].sort((a, b) => b.betweenness - a.betweenness).slice(0, 5);
  const topConflicts = [...PEOPLE].sort((a, b) => b.conflicts - a.conflicts || b.degree - a.degree).slice(0, 5);

  addSection('Главные хабы (число связей)', topHubs, p => qty(p.degree, ['связь', 'связи', 'связей']));
  addSection('Главные мосты (betweenness)', topBridges, p => p.betweenness.toFixed(1) + '%');
  addSection('Центры публичных споров', topConflicts, p => qty(p.conflicts, ['спор', 'спора', 'споров']));

  sheet.append(head, body);
  openSheet();
}

/* ==================== SELECTION & ACTIONS ==================== */

function runPath(fromId, toId) {
  state.sector = null;
  state.hubsOnly = false;
  state.selectedId = null;
  state.storyId = null;
  state.comparePair = null;
  state.pickMode = null;
  actionBanner.hidden = true;
  const res = findShortestPath(fromId, toId);
  state.pathResult = res;
  renderPathSheet(fromId, toId, res);
  if (res) fitToNodes(res.nodes.map(id => byId.get(id)), true, 120);
  else draw();
  syncUI();
}

function runCompare(aId, bId) {
  state.sector = null;
  state.hubsOnly = false;
  state.selectedId = null;
  state.storyId = null;
  state.pathResult = null;
  state.pickMode = null;
  actionBanner.hidden = true;
  state.comparePair = [aId, bId];
  renderCompareSheet(aId, bId);
  fitToNodes([byId.get(aId), byId.get(bId)], true, 140);
  syncUI();
}

function selectPerson(id, animate = true) {
  const person = byId.get(id);
  if (!person) return;

  if (state.pickMode === 'path' && state.pickFrom) {
    runPath(state.pickFrom, id);
    return;
  }
  if (state.pickMode === 'compare' && state.pickFrom) {
    runCompare(state.pickFrom, id);
    return;
  }

  if (state.sector && person.sector !== state.sector) state.sector = null;
  if (state.hubsOnly && !person.hub) state.hubsOnly = false;

  state.selectedId = id;
  state.storyId = null;
  state.pathResult = null;
  state.comparePair = null;
  state.pickMode = null;
  actionBanner.hidden = true;

  renderPersonSheet(person);
  if (animate) focusOnNode(person);
  else draw();

  history.replaceState(null, '', '#' + id);
  syncUI();
}

function selectStory(storyId) {
  if (state.storyId === storyId) { clearSelection(); return; }
  const story = STORIES.find(s => s.id === storyId);
  if (!story) return;

  state.sector = null;
  state.hubsOnly = false;
  state.selectedId = null;
  state.pathResult = null;
  state.comparePair = null;
  state.pickMode = null;
  actionBanner.hidden = true;
  state.storyId = storyId;

  renderStorySheet(story);
  fitToNodes(story.cast.map(id => byId.get(id)), true, 120);
  history.replaceState(null, '', '#story:' + storyId);
  syncUI();
}

function startPickMode(mode, fromId) {
  const fromP = byId.get(fromId);
  state.pickMode = mode;
  state.pickFrom = fromId;
  state.pathResult = null;
  state.comparePair = null;
  sheet.classList.remove('is-open');
  actionBannerText.textContent = mode === 'path'
    ? `Путь от ${fromP.name}: кликните второго человека или найдите в поиске`
    : `Сравнение с ${fromP.name}: выберите второго человека на карте`;
  actionBanner.hidden = false;
  syncUI();
  fitToNodes(PEOPLE, true, 75);
}

function clearSelection() {
  state.selectedId = null;
  state.storyId = null;
  state.pickMode = null;
  state.pickFrom = null;
  state.pathResult = null;
  state.comparePair = null;
  actionBanner.hidden = true;
  sheet.classList.remove('is-open');
  history.replaceState(null, '', location.pathname + location.search);
  syncUI();
  draw();
}

function syncUI() {
  for (const btn of sectorsStrip.querySelectorAll('.sector-pill')) {
    btn.classList.toggle('is-active', (btn.dataset.sector || null) === state.sector);
  }
  for (const chip of storiesList.querySelectorAll('.story-chip')) {
    const isAct = chip.dataset.story === state.storyId;
    chip.classList.toggle('is-active', isAct);
    chip.setAttribute('aria-pressed', String(isAct));
  }
  btnHubs.classList.toggle('is-active', state.hubsOnly);
  btnHubs.setAttribute('aria-pressed', String(state.hubsOnly));
  wrap.classList.toggle('has-sheet', sheet.classList.contains('is-open'));
}

/* ==================== BUILD CONTROLS ==================== */

function buildSectors() {
  const allBtn = document.createElement('button');
  allBtn.type = 'button';
  allBtn.className = 'sector-pill is-active';
  allBtn.dataset.sector = '';
  allBtn.innerHTML = `Все <span class="s-count">${PEOPLE.length}</span>`;
  allBtn.addEventListener('click', () => {
    state.sector = null; state.storyId = null; state.selectedId = null; state.pathResult = null; state.comparePair = null;
    sheet.classList.remove('is-open');
    syncUI();
    fitToNodes(PEOPLE, true);
  });
  sectorsStrip.append(allBtn);

  for (const [key, meta] of Object.entries(SECTORS)) {
    const count = PEOPLE.filter(p => p.sector === key).length;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'sector-pill';
    btn.dataset.sector = key;
    btn.innerHTML = `<span class="s-dot" style="background:var(${meta.colorVar})"></span>${meta.label} <span class="s-count">${count}</span>`;
    btn.addEventListener('click', () => {
      state.sector = state.sector === key ? null : key;
      state.storyId = null; state.selectedId = null; state.pathResult = null; state.comparePair = null;
      sheet.classList.remove('is-open');
      syncUI();
      fitToNodes(state.sector ? PEOPLE.filter(p => p.sector === state.sector) : PEOPLE, true);
    });
    sectorsStrip.append(btn);
  }
}

function buildStories() {
  for (const story of STORIES) {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'story-chip';
    chip.dataset.story = story.id;
    chip.setAttribute('aria-pressed', 'false');
    chip.innerHTML = `<span class="s-tag" style="background:${story.color}"></span>${story.title}`;
    chip.addEventListener('click', () => selectStory(story.id));
    storiesList.append(chip);
  }
}

document.querySelectorAll('.legend-btn[data-edge]').forEach(btn => {
  btn.addEventListener('click', () => {
    const type = btn.dataset.edge;
    state.edgeFilters[type] = !state.edgeFilters[type];
    btn.classList.toggle('is-off', !state.edgeFilters[type]);
    btn.setAttribute('aria-pressed', String(state.edgeFilters[type]));
    draw();
  });
});

document.querySelectorAll('.timeline-pill button').forEach(btn => {
  btn.addEventListener('click', () => {
    state.year = Number(btn.dataset.year);
    document.querySelectorAll('.timeline-pill button').forEach(b => b.classList.toggle('is-active', b === btn));
    if (state.selectedId) renderPersonSheet(byId.get(state.selectedId));
    draw();
  });
});

btnHubs.addEventListener('click', () => { state.hubsOnly = !state.hubsOnly; syncUI(); draw(); });
btnModeCloud.addEventListener('click', () => switchLayout('cloud'));
btnModeAxes.addEventListener('click', () => switchLayout('axes'));
document.getElementById('btn-handshakes').addEventListener('click', renderHandshakesMenu);
document.getElementById('btn-rankings').addEventListener('click', renderRankingsSheet);
document.getElementById('btn-export').addEventListener('click', exportPNG);

btnTheme.addEventListener('click', () => {
  state.theme = state.theme === 'light' ? 'dark' : 'light';
  document.documentElement.dataset.theme = state.theme;
  btnTheme.textContent = state.theme === 'light' ? 'Тёмная' : 'Светлая';
  if (state.selectedId) renderPersonSheet(byId.get(state.selectedId));
  draw();
});

document.getElementById('action-cancel').addEventListener('click', () => {
  state.pickMode = null; state.pickFrom = null;
  actionBanner.hidden = true;
  draw();
});

document.getElementById('zoom-in').addEventListener('click', () => zoomAt(1.28, wrap.clientWidth / 2, wrap.clientHeight / 2));
document.getElementById('zoom-out').addEventListener('click', () => zoomAt(1 / 1.28, wrap.clientWidth / 2, wrap.clientHeight / 2));
document.getElementById('zoom-fit').addEventListener('click', () => {
  fitToNodes(state.sector ? PEOPLE.filter(p => p.sector === state.sector) : PEOPLE, true);
});

/* ==================== SEARCH COMBOBOX ==================== */

let searchMatches = [];
let searchIdx = -1;

function renderSearch() {
  const raw = searchInput.value;
  searchClear.hidden = !raw;
  const q = norm(raw);
  if (!q) {
    searchList.hidden = true;
    searchInput.setAttribute('aria-expanded', 'false');
    searchMatches = []; searchIdx = -1;
    return;
  }
  const terms = q.split(/\s+/);
  searchMatches = PEOPLE.filter(p => {
    const hay = norm(`${p.name} ${p.org} ${p.role} ${p.aliases}`);
    return terms.every(t => hay.includes(t));
  }).sort((a, b) => {
    const aStarts = norm(a.name).startsWith(q) || norm(a.family).startsWith(q);
    const bStarts = norm(b.name).startsWith(q) || norm(b.family).startsWith(q);
    return Number(bStarts) - Number(aStarts) || b.degree - a.degree;
  }).slice(0, 8);

  searchIdx = searchMatches.length ? 0 : -1;
  searchList.innerHTML = '';

  if (!searchMatches.length) {
    searchList.innerHTML = `<div class="search-empty">Никого не нашли</div>`;
  } else {
    searchMatches.forEach((p, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'search-item' + (idx === searchIdx ? ' is-active' : '');
      btn.setAttribute('role', 'option');
      btn.innerHTML = `
        <span class="search-item__main">
          <span class="search-item__name">${p.name}</span>
          <span class="search-item__org">${p.org} · ${p.role}</span>
        </span>
        <span class="search-item__dot" style="background:${sectorColor(p.sector)}"></span>
      `;
      btn.addEventListener('click', () => pickSearch(p));
      searchList.append(btn);
    });
  }
  searchList.hidden = false;
  searchInput.setAttribute('aria-expanded', 'true');
}

function pickSearch(p) {
  searchInput.value = '';
  searchClear.hidden = true;
  searchList.hidden = true;
  searchInput.setAttribute('aria-expanded', 'false');
  selectPerson(p.id, true);
}

searchInput.addEventListener('input', renderSearch);
searchInput.addEventListener('focus', renderSearch);
searchClear.addEventListener('click', () => { searchInput.value = ''; renderSearch(); searchInput.focus(); });

searchInput.addEventListener('keydown', e => {
  if (searchList.hidden || !searchMatches.length) return;
  if (e.key === 'ArrowDown') { e.preventDefault(); searchIdx = (searchIdx + 1) % searchMatches.length; updateSearchHighlight(); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); searchIdx = (searchIdx - 1 + searchMatches.length) % searchMatches.length; updateSearchHighlight(); }
  else if (e.key === 'Enter') { e.preventDefault(); if (searchMatches[searchIdx]) pickSearch(searchMatches[searchIdx]); }
  else if (e.key === 'Escape') { searchList.hidden = true; searchInput.setAttribute('aria-expanded', 'false'); }
});

function updateSearchHighlight() {
  searchList.querySelectorAll('.search-item').forEach((el, idx) => el.classList.toggle('is-active', idx === searchIdx));
}

document.addEventListener('pointerdown', e => {
  if (!e.target.closest('.search-box')) {
    searchList.hidden = true;
    searchInput.setAttribute('aria-expanded', 'false');
  }
});

/* ==================== CANVAS INTERACTION ==================== */

function hitTestNode(clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  const pt = screenToWorld(clientX - rect.left, clientY - rect.top);
  const visible = getVisibleNodeIds();
  let best = null, bestDist = Infinity;
  for (const p of PEOPLE) {
    if (!visible.has(p.id)) continue;
    const hitR = p.radius + 7 / Math.max(0.5, state.view.scale);
    const d = Math.hypot(pt.x - p.cx, pt.y - p.cy);
    if (d <= hitR && d < bestDist) { best = p; bestDist = d; }
  }
  return best;
}

let pointerState = null;

canvas.addEventListener('pointerdown', e => {
  if (e.button !== 0) return;
  if (state.camAnim) { cancelAnimationFrame(state.camAnim); state.camAnim = null; }
  canvas.setPointerCapture(e.pointerId);
  pointerState = { id: e.pointerId, startX: e.clientX, startY: e.clientY, viewX: state.view.x, viewY: state.view.y, moved: false };
});

canvas.addEventListener('pointermove', e => {
  if (pointerState && pointerState.id === e.pointerId) {
    const dx = e.clientX - pointerState.startX;
    const dy = e.clientY - pointerState.startY;
    if (!pointerState.moved && Math.hypot(dx, dy) > 4) {
      pointerState.moved = true;
      wrap.classList.add('is-dragging');
      hoverTip.hidden = true;
    }
    if (pointerState.moved) {
      state.view.x = pointerState.viewX + dx;
      state.view.y = pointerState.viewY + dy;
      draw();
      return;
    }
  }
  if (e.pointerType === 'mouse') {
    const hit = hitTestNode(e.clientX, e.clientY);
    const nextHover = hit ? hit.id : null;
    wrap.classList.toggle('is-pointer', Boolean(hit));
    if (nextHover !== state.hoveredId) {
      state.hoveredId = nextHover;
      draw();
    }
    if (hit && hit.id !== state.selectedId) {
      const pos = worldToScreen(hit.cx, hit.cy - hit.radius);
      document.getElementById('tip-name').textContent = hit.name;
      document.getElementById('tip-role').textContent = hit.role;
      document.getElementById('tip-meta').textContent = `${hit.org} · ${qty(hit.degree, ['связь', 'связи', 'связей'])}`;
      hoverTip.style.left = Math.max(125, Math.min(wrap.clientWidth - 125, pos.x)) + 'px';
      hoverTip.style.top = Math.max(76, pos.y) + 'px';
      hoverTip.hidden = false;
    } else {
      hoverTip.hidden = true;
    }
  }
});

canvas.addEventListener('pointerup', e => {
  if (!pointerState || pointerState.id !== e.pointerId) return;
  const wasDrag = pointerState.moved;
  pointerState = null;
  wrap.classList.remove('is-dragging');

  if (!wasDrag) {
    const hit = hitTestNode(e.clientX, e.clientY);
    if (hit) {
      hoverTip.hidden = true;
      selectPerson(hit.id, true);
    } else if (!state.pickMode && sheet.classList.contains('is-open')) {
      clearSelection();
    }
  }
});

canvas.addEventListener('pointerleave', () => {
  if (state.hoveredId) { state.hoveredId = null; hoverTip.hidden = true; draw(); }
});

canvas.addEventListener('wheel', e => {
  e.preventDefault();
  const rect = canvas.getBoundingClientRect();
  zoomAt(Math.exp(-e.deltaY * 0.0018), e.clientX - rect.left, e.clientY - rect.top);
}, { passive: false });

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (!searchList.hidden) { searchList.hidden = true; return; }
    if (sheet.classList.contains('is-open') || state.pickMode) clearSelection();
  }
});

/* ==================== INIT ==================== */

buildSectors();
buildStories();
new ResizeObserver(resizeCanvas).observe(wrap);
resizeCanvas();
fitToNodes(PEOPLE, false, 60);

function initFromHash() {
  const h = location.hash.slice(1);
  if (!h) return;
  if (h.startsWith('story:')) selectStory(h.slice(6));
  else if (byId.has(h)) selectPerson(h, true);
}
setTimeout(initFromHash, 120);
if ('requestIdleCallback' in window) {
  requestIdleCallback(loadPortraits, {timeout: 750});
} else {
  setTimeout(loadPortraits, 100);
}
document.getElementById('catalog').addEventListener('click', event => {
  const link = event.target.closest('a[data-person], a[data-story]');
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  document.querySelector('.app').scrollIntoView();
  if (link.dataset.person) selectPerson(link.dataset.person, true);
  else if (state.storyId !== link.dataset.story) selectStory(link.dataset.story);
});
