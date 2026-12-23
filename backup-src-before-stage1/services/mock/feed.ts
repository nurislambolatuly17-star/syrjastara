import type { BannerSlide, FeedItem, Subscription } from '@/types/feed';

// Реальный источник — src/services/, когда появится Supabase-запрос.
const decentrathon = require('@/assets/posters/decentrathon-6.jpg');
const qazaqTil = require('@/assets/posters/qazaq-til-hackathon.jpg');

// Тексты баннеров и двух мероприятий взяты с самих постеров.
export const bannerSlides: BannerSlide[] = [
  {
    id: 'decentrathon',
    kicker: 'Хакатон · 19 городов',
    title: 'Decentrathon 6.0',
    poster: decentrathon,
    posterPosition: { top: '22%', left: '50%' },
  },
  {
    id: 'qazaq-til',
    title: 'Қазақ тілі IT хакатоны',
    poster: qazaqTil,
    posterPosition: { top: '18%', left: '50%' },
  },
];

export const feedItems: FeedItem[] = [
  {
    id: 'decentrathon',
    type: 'event',
    title: 'Decentrathon 6.0 — еліміздің ең ірі хакатоны',
    meta: [{ icon: 'map-pin', label: '19 қалада бір уақытта' }],
    poster: decentrathon,
    posterPosition: { top: '96%', left: '50%' },
  },
  {
    id: 'qazaq-til',
    type: 'event',
    title: 'Қазақ тілін қолдануға арналған IT өнімдер хакатоны',
    meta: [
      { icon: 'calendar', label: '6 қараша · тіркелу 30 қазанға дейін' },
      { icon: 'map-pin', label: 'Kyzylorda Hub' },
    ],
    poster: qazaqTil,
    posterPosition: { top: '22%', left: '50%' },
  },
  {
    id: '1',
    type: 'job',
    title: 'Специалист по цифровым коммуникациям',
    meta: [
      { icon: 'map-pin', label: 'Алматы' },
      { icon: 'wallet', label: 'от 250 000 ₸' },
    ],
  },
  {
    id: '2',
    type: 'grant',
    title: 'Государственная стипендия «Болашак»',
    meta: [
      { icon: 'calendar', label: 'до 31 июля' },
      { icon: 'star', label: '+50 баллов', highlight: true },
    ],
    subscribed: true,
  },
  {
    id: '3',
    type: 'program',
    title: 'Президентская молодёжная кадровая программа',
    meta: [{ icon: 'map-pin', label: 'По всему Казахстану' }],
    subscribed: true,
  },
];

export const subscriptions: Subscription[] = [
  { id: 'it', initials: 'IT', name: 'IT-клуб Кызылорды', tone: 'event' },
  { id: 'jo', initials: 'ЖО', name: 'Жастар Орталығы', tone: 'program' },
  { id: 'zhk', initials: 'ЖК', name: 'Жас кәсіпкер', tone: 'grant' },
  { id: 'er', initials: 'ЕР', name: 'Еріктілер', tone: 'news' },
];
