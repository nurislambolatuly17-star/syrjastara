import type { CatalogItem } from '@/types/catalog';

const CENTER = 'Кызылорда, Сол жағалау, 15а';

export const events: CatalogItem[] = [
  {
    id: 'winter-marathon',
    type: 'event',
    topic: 'center',
    example: true,
    title: 'Зимний марафон идей',
    description:
      'Участники приходят в центр, предлагают идеи для молодёжи города и собирают команды. Отметиться можно в любой день марафона: отсканируйте QR-код на входе.',
    start: '2026-12-21',
    end: '2027-01-31',
    time: '10:00–18:00',
    deadline: '2027-01-30',
    place: CENTER,
    checkInCode: 'JO-7301',
  },
  {
    id: 'startup-workshop',
    type: 'event',
    topic: 'business',
    example: true,
    title: 'Стартап с нуля: практикум',
    description:
      'За один день участники разбирают идею, описывают клиента, считают расходы и готовят короткую презентацию проекта.',
    start: '2027-01-16',
    end: '2027-01-16',
    time: '11:00–16:00',
    deadline: '2027-01-14',
    place: CENTER,
    checkInCode: 'JO-7302',
  },
  {
    id: 'web-intro',
    type: 'event',
    topic: 'it',
    example: true,
    title: 'Введение в веб-разработку',
    description:
      'Занятие для новичков: как устроен сайт, что делают HTML, CSS и JavaScript. В конце каждый собирает свою первую страницу. Нужен ноутбук.',
    start: '2027-01-23',
    end: '2027-01-23',
    time: '12:00–15:00',
    deadline: '2027-01-21',
    place: CENTER,
    checkInCode: 'JO-7303',
  },
  {
    id: 'volunteer-day',
    type: 'event',
    topic: 'volunteer',
    example: true,
    title: 'День волонтёра',
    description:
      'Знакомство с волонтёрскими командами, короткое обучение и первая совместная акция. Опыт не нужен.',
    start: '2027-02-06',
    end: '2027-02-06',
    time: '10:00–14:00',
    deadline: '2027-02-04',
    place: CENTER,
    checkInCode: 'JO-7304',
  },
  // Два настоящих мероприятия. Сведения — с самих постеров.
  {
    id: 'qazaq-til',
    type: 'event',
    topic: 'it',
    title: 'Қазақ тілін қолдануға арналған IT өнімдер хакатоны',
    shortTitle: 'Қазақ тілі IT хакатоны',
    description:
      'Хакатон IT-продуктов, которые помогают пользоваться казахским языком. По условиям нужен работающий продукт или полноценный прототип, а не идея, презентация или макет.',
    start: '2026-11-06',
    end: '2026-11-06',
    deadline: '2026-10-30',
    place: 'Кызылорда',
    facts: [
      {
        icon: 'award',
        title: '100 000, 70 000 и 50 000 ₸',
        subtitle: 'Призы за I, II и III место; ещё 5 поощрительных по 30 000 ₸',
      },
    ],
    poster: require('@/assets/posters/qazaq-til-hackathon.jpg'),
    posterPosition: { top: '15%', left: '50%' },
  },
  {
    id: 'decentrathon',
    type: 'event',
    topic: 'it',
    title: 'Decentrathon 6.0 — еліміздің ең ірі хакатоны',
    shortTitle: 'Decentrathon 6.0',
    description:
      'Крупнейший хакатон страны, который прошёл одновременно в 19 городах Казахстана.',
    start: '2026-10-30',
    end: '2026-10-31',
    place: '19 городов Казахстана',
    poster: require('@/assets/posters/decentrathon-6.jpg'),
    posterPosition: { top: '95%', left: '50%' },
  },
];
