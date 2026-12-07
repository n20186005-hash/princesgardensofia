import places from './nearby-places.json';
import { site } from './site';
import { routing, type Locale } from '@/i18n/routing';

export const nearbyPlaces = places;
export type NearbyPlace = (typeof nearbyPlaces)[number];
export const nearbyPath = '/nearby';
export const guidePath = (slug: string) => `${nearbyPath}/${slug}`;

export function nearbyAlternates(locale: Locale, path: string) {
  const url = (language: Locale) => `${site.url}/${language}${path}`;
  return {
    canonical: url(locale),
    languages: {
      ...Object.fromEntries(routing.locales.map((language) => [language, url(language)])),
      'x-default': url(routing.defaultLocale),
    },
  };
}

export function guideMap(place: NearbyPlace) {
  const query = encodeURIComponent(`${place.bg.name}, ${place.address}, София`);
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

export const groups = [
  { end: 10, title: { en: 'Eagles Bridge and the cathedral quarter', bg: 'Орлов мост и кварталът около катедралата', zh: '鹰桥与大教堂街区' }, station: 'Sofia University St Kliment Ohridski' },
  { end: 24, title: { en: 'City Garden and the old centre', bg: 'Градската градина и старият център', zh: '城市花园与老城' }, station: 'Serdika' },
  { end: 28, title: { en: 'Graf Ignatiev and the Palace of Culture', bg: '„Граф Игнатиев“ и НДК', zh: '格拉夫·伊格纳季耶夫街与国家文化宫' }, station: 'National Palace of Culture' },
  { end: 32, title: { en: 'Beyond the city centre', bg: 'Извън центъра', zh: '市中心以外' }, station: null },
];

export const venueInfo: Partial<Record<string, { url: string; operator?: Record<Locale, string> }>> = {
  'battenberg-mausoleum': {
    url: 'https://www.visitsofia.bg/en/cityinfrastructure/what-to-do/museums/alexander-i-battenberg-tomb',
    operator: { en: 'Regional History Museum – Sofia', bg: 'Регионален исторически музей – София', zh: '索菲亚地区历史博物馆' },
  },
  'borisova-gradina': {
    url: 'https://www.sofia.bg/web/mayor-of-sofia/mc-parkove-i-gradski-gradini',
    operator: { en: 'Municipal Parks and City Gardens enterprise (maintained park section)', bg: 'ОП „Паркове и градски градини“ (поддържана паркова част)', zh: '索菲亚市公园与城市花园事业单位（负责其管辖园区的维护）' },
  },
  'alexander-nevsky-cathedral': { url: 'https://www.cathedral.bg/' },
  'kvadrat-500': { url: 'https://nationalgallery.bg/visiting/kvadrat-500/', operator: { en: 'National Gallery', bg: 'Национална галерия', zh: '保加利亚国家美术馆' } },
  'national-gallery-palace': { url: 'https://nationalgallery.bg/visiting/the-palace/', operator: { en: 'National Gallery', bg: 'Национална галерия', zh: '保加利亚国家美术馆' } },
  'national-library': { url: 'https://www.nationallibrary.bg/' },
  'sofia-university': { url: 'https://www.uni-sofia.bg/', operator: { en: 'Sofia University St Kliment Ohridski', bg: 'Софийски университет „Св. Климент Охридски“', zh: '索菲亚圣克利门特·奥赫里德斯基大学' } },
  'ivan-vazov-theatre': { url: 'https://nationaltheatre.bg/' },
  'natural-history-museum': { url: 'https://www.nmnhs.com/website-help-en.html', operator: { en: 'Bulgarian Academy of Sciences', bg: 'Българска академия на науките', zh: '保加利亚科学院' } },
  'archaeological-museum': { url: 'https://naim.bg/', operator: { en: 'National Archaeological Institute with Museum, Bulgarian Academy of Sciences', bg: 'Национален археологически институт с музей при БАН', zh: '保加利亚科学院国家考古研究所暨博物馆' } },
  'central-mineral-baths': { url: 'https://www.sofiahistorymuseum.bg/', operator: { en: 'Regional History Museum – Sofia', bg: 'Регионален исторически музей – София', zh: '索菲亚地区历史博物馆' } },
  'national-palace-of-culture': { url: 'https://www.ndk.bg/' },
  'earth-and-man-museum': {
    url: 'https://visitsofia.bg/en/cityinfrastructure/what-to-see/museums/earth-and-man-national-museum',
    operator: { en: 'Earth and Man National Museum', bg: 'Национален музей „Земята и хората“', zh: '地球与人类国家博物馆' },
  },
  'military-history-museum': { url: 'https://militarymuseum.bg/en/visit/', operator: { en: 'National Museum of Military History', bg: 'Национален военноисторически музей', zh: '保加利亚国家军事历史博物馆' } },
  'sofia-zoo': { url: 'https://zoosofia.eu/', operator: { en: 'Sofia Zoo, Sofia Municipality', bg: 'Зоологическа градина – София, Столична община', zh: '索菲亚动物园（索菲亚市政府）' } },
  'boyana-church': { url: 'https://boyanachurch.info/en/visitors-information-en/', operator: { en: 'National History Museum', bg: 'Национален исторически музей', zh: '保加利亚国家历史博物馆' } },
};

const galleryHours = {
  en: 'Tuesday–Sunday 10:00–18:00. Ticket office closes at 17:30. Closed Mondays and on public holidays.',
  bg: 'Вторник–неделя 10:00–18:00 ч. Касата затваря в 17:30 ч. Почивни дни са понеделник и официалните празници.',
  zh: '周二至周日 10:00–18:00，售票处 17:30 关闭。周一及法定节假日闭馆。',
};

export const visitDetails: Partial<Record<string, { hours?: Record<Locale, string>; fee?: Record<Locale, string>; station?: string }>> = {
  'kvadrat-500': {
    hours: galleryHours,
    fee: { en: 'Standard ticket €10. Thursday admission €2.', bg: 'Стандартен билет 10 евро. В четвъртък входът е 2 евро.', zh: '普通票 10 欧元，周四入场 2 欧元。' },
  },
  'national-gallery-palace': {
    hours: galleryHours,
    fee: { en: 'Standard ticket €8. Thursday admission €2.', bg: 'Стандартен билет 8 евро. В четвъртък входът е 2 евро.', zh: '普通票 8 欧元，周四入场 2 欧元。' },
  },
  'natural-history-museum': {
    hours: { en: 'Normally daily 10:00–18:00, last admission 17:30. Check holiday hours below.', bg: 'Обичайно всеки ден 10:00–18:00 ч., последен вход в 17:30 ч. Вижте празничното работно време по-долу.', zh: '常规开放时间为每天 10:00–18:00，17:30 停止入场。节假日安排见下方场馆链接。' },
    fee: { en: 'Adult admission €6.50. Reduced rates apply to eligible visitors.', bg: 'Билет за възрастни 6,50 евро. За определени посетители има намаления.', zh: '成人票 6.50 欧元。符合条件的游客可购买优惠票。' },
  },
  'military-history-museum': {
    hours: { en: 'Wednesday–Sunday 10:00–18:00. Ticket sales end at 17:00.', bg: 'Сряда–неделя 10:00–18:00 ч. Билети се продават до 17:00 ч.', zh: '周三至周日 10:00–18:00，17:00 停止售票。' },
    fee: { en: 'Standard adult admission €5.11. Admission is free on the last Wednesday of the month.', bg: 'Стандартният билет за възрастен е 5,11 евро. Входът е безплатен в последната сряда на месеца.', zh: '成人普通票 5.11 欧元。每月最后一个周三免费入场。' },
  },
  'boyana-church': {
    hours: {
      en: 'Visits run in 15-minute slots. Groups need a confirmed booking. Individual visitors and groups of up to five may also seek a slot on site.',
      bg: 'Посещенията са на 15-минутни интервали. За организирани групи е нужна потвърдена резервация. Индивидуални посетители и групи до петима могат да потърсят час и на място.',
      zh: '参观按 15 分钟分时段入场。组织团体须提前确认预约。散客和不超过 5 人的小组也可现场询问余位。',
    },
  },
  'lions-bridge': { station: 'Lavov Most (Лъвов мост)' },
  'earth-and-man-museum': { station: 'European Union (Европейски съюз)' },
};

export const onwardStops: Partial<Record<string, string>> = {
  'eagles-bridge': 'borisova-gradina',
  'doctors-garden': 'national-library',
  'borisova-gradina': 'eagles-bridge',
  'sofia-university': 'national-library',
  'alexander-nevsky-cathedral': 'saint-sophia-basilica',
  'saint-sophia-basilica': 'alexander-nevsky-cathedral',
  'kvadrat-500': 'alexander-nevsky-cathedral',
  'tsar-liberator-monument': 'alexander-nevsky-cathedral',
  'battenberg-mausoleum': 'sofia-university',
  'national-library': 'doctors-garden',
  'natural-history-museum': 'russian-church',
  'russian-church': 'natural-history-museum',
  'ivan-vazov-theatre': 'city-garden',
  'city-garden': 'ivan-vazov-theatre',
  'national-gallery-palace': 'city-garden',
  'archaeological-museum': 'saint-george-rotunda',
  'saint-george-rotunda': 'archaeological-museum',
  'saint-nedelya-cathedral': 'largo',
  'banya-bashi-mosque': 'central-market-hall',
  'sofia-synagogue': 'central-market-hall',
  'central-market-hall': 'central-mineral-baths',
  'central-mineral-baths': 'banya-bashi-mosque',
  'largo': 'saint-nedelya-cathedral',
  'lions-bridge': 'central-market-hall',
  'sveti-sedmochislenitsi': 'slaveykov-square',
  'slaveykov-square': 'sveti-sedmochislenitsi',
  'national-palace-of-culture': 'earth-and-man-museum',
  'earth-and-man-museum': 'national-palace-of-culture',
  'military-history-museum': 'doctors-garden',
  'sofia-zoo': 'earth-and-man-museum',
  'south-park': 'national-palace-of-culture',
  'boyana-church': 'south-park',
};
