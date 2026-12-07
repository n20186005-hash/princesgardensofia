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
  const query = encodeURIComponent(`${place.bg.name}, ${place.mapArea}, София, България`);
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

export const groups = [
  { end: 10, title: { en: 'Eagles Bridge and the cathedral quarter', bg: 'Орлов мост и кварталът около катедралата', zh: '鹰桥与大教堂街区' }, station: { en: 'Sofia University St Kliment Ohridski', bg: 'СУ „Св. Климент Охридски“', zh: '索菲亚大学站' } },
  { end: 24, title: { en: 'City Garden and the old centre', bg: 'Градската градина и старият център', zh: '城市花园与老城' }, station: { en: 'Serdika', bg: 'Сердика', zh: '塞尔迪卡站' } },
  { end: 28, title: { en: 'Graf Ignatiev and the Palace of Culture', bg: '„Граф Игнатиев“ и НДК', zh: '格拉夫·伊格纳季耶夫街与国家文化宫' }, station: { en: 'National Palace of Culture', bg: 'Национален дворец на културата', zh: '国家文化宫站' } },
  { end: 32, title: { en: 'Beyond the city centre', bg: 'Извън центъра', zh: '市中心以外' }, station: null },
];

export const venueInfo: Partial<Record<string, { url: string; operator?: Record<Locale, string> }>> = {
  'eagles-bridge': { url: 'https://www.sofia.bg/en', operator: { en: "For issues on the public bridge or surrounding pavements, contact Sofia Municipality.", bg: "За сигнали за обществения мост и прилежащите тротоари се обръщайте към Столичната община.", zh: "桥梁和周边公共步道的使用或维护问题，可向索菲亚市政府咨询。" } },
  'lions-bridge': { url: 'https://www.sofia.bg/en', operator: { en: "The bridge forms part of the public street network. Sofia Municipality is the contact for issues in the surrounding public space.", bg: "Мостът е част от обществената улична мрежа. За сигнали за околното обществено пространство се обръщайте към Столичната община.", zh: "狮桥属于城市公共道路；桥区公共空间的问题可向索菲亚市政府反映。" } },
  'doctors-garden': { url: 'https://inspectorat-so.org/documents/%D1%87%D0%B5%D1%81%D1%82%D0%BE-%D0%B7%D0%B0%D0%B4%D0%B0%D0%B2%D0%B0%D0%BD%D0%B8-%D0%B2%D1%8A%D0%BF%D1%80%D0%BE%D1%81%D0%B8', operator: { en: "For upkeep of this public garden, use Sofia Municipality’s green-space reporting route.", bg: "За поддръжката на обществената градина използвайте общинския ред за сигнали за зелени площи.", zh: "医生花园是公共绿地，园内维护问题可通过索菲亚市政府的绿地渠道反映。" } },
  'city-garden': { url: 'https://visitsofia.bg/en/cityinfrastructure/what-to-see/green-sofia', operator: { en: "Sofia’s municipal tourism service lists the garden as a public green space. Performances in the adjoining theatre are organised by the theatre.", bg: "Общинската туристическа служба представя градината като обществена зелена площ. Представленията в съседната сграда се организират от театъра.", zh: "市旅游部门将城市花园列为公共绿地。旁边剧院的演出由剧院单独组织。" } },
  'slaveykov-square': { url: 'https://www.sofia.bg/en', operator: { en: "Use Sofia Municipality for public-space enquiries and the city transport service for tram operations.", bg: "За общественото пространство се обръщайте към Столичната община, а за трамваите — към градския транспорт.", zh: "广场公共空间事务可向索菲亚市政府咨询，电车运行信息由城市交通方面发布。" } },
  'tsar-liberator-monument': { url: 'https://www.sofia.bg/web/tourism-in-sofia/home/-/asset_publisher/qAXfGNyYFXAc/content/pametnik-na-car-osvoboditel', operator: { en: "Sofia Municipality publishes the monument’s public visitor information. The monument is viewed from the public square.", bg: "Столичната община публикува информация за паметника. Той се разглежда от обществения площад.", zh: "索菲亚市政府发布纪念碑的公开游览资料。纪念碑可从公共广场观赏。" } },
  'banya-bashi-mosque': { url: 'https://grandmufti.bg/bg/up-to-date/novini/9929-70.html', operator: { en: "The mosque is an active place of worship. Sofia’s regional mufti office is the local Muslim religious contact.", bg: "Джамията е действащ храм. Районното мюфтийство – София е местният контакт по религиозни въпроси.", zh: "清真寺仍用于礼拜，索菲亚地区穆夫提办公室是当地宗教事务联系机构。" } },
  'saint-george-rotunda': { url: 'https://mitropolia-sofia.org/eparhya/svetini-za-poklonenie/', operator: { en: "The Sofia Orthodox Diocese lists the rotunda as a working place of worship. Check access notices at the church door.", bg: "Софийската света митрополия посочва ротондата сред действащите храмове. Вижте указанията за достъп при входа.", zh: "索菲亚东正教教区将圆堂列入宗教参访范围。堂内开放安排可查看教堂入口告示。" } },
  'sveti-sedmochislenitsi': { url: 'https://mitropolia-sofia.org/', operator: { en: "This is a working Orthodox church. The church entrance posts notices about services and visitor access.", bg: "Това е действащ православен храм. При входа се обявяват богослуженията и условията за посещение.", zh: "这里仍是东正教礼拜场所，教堂入口可查看礼拜与访客开放安排。" } },
  'battenberg-mausoleum': {
    url: 'https://www.visitsofia.bg/en/cityinfrastructure/what-to-do/museums/alexander-i-battenberg-tomb',
    operator: { en: 'Regional History Museum – Sofia', bg: 'Регионален исторически музей – София', zh: '索菲亚地区历史博物馆' },
  },
  'borisova-gradina': {
    url: 'https://www.sofia.bg/web/mayor-of-sofia/mc-parkove-i-gradski-gradini',
    operator: { en: 'Municipal Parks and City Gardens enterprise (maintained park section)', bg: 'ОП „Паркове и градски градини“ (поддържана паркова част)', zh: '索菲亚市公园与城市花园事业单位（负责其管辖园区的维护）' },
  },
  'alexander-nevsky-cathedral': {
    url: 'https://www.cathedral.bg/en/visit-us',
    operator: { en: 'The cathedral is directly under the Holy Synod of the Bulgarian Orthodox Church.', bg: 'Катедралата е пряко подчинена на Светия синод на Българската православна църква.', zh: '这座主教座堂直属保加利亚东正教会圣主教公会。' },
  },
  'saint-sophia-basilica': {
    url: 'https://sofiahistorymuseum.bg/en/chain-offices/%E2%80%9Cst-sofia%E2%80%9D-basilica-archeological-level',
    operator: { en: 'The underground archaeology exhibition is a branch of Regional History Museum – Sofia. Worship takes place in the church above.', bg: 'Подземната археологическа експозиция е обект на Регионалния исторически музей – София. В храма над нея се отслужват богослужения.', zh: '地下考古展由索菲亚地区历史博物馆管理。地面长堂继续用于礼拜。' },
  },
  'russian-church': {
    url: 'https://svc.sofia.bg/en/web/sofia-municipality/w/russian-church-of-st-nicholas-the-miracle-maker',
    operator: { en: 'The church is under the ecclesiastical jurisdiction of the Moscow Patriarchate.', bg: 'Храмът е под църковната юрисдикция на Московската патриаршия.', zh: '教堂在教务上属莫斯科牧首区管辖。' },
  },
  'sofia-synagogue': {
    url: 'https://www.sofiasynagogue.com/en/contacts/',
    operator: { en: 'The synagogue office handles visitor information and arrangements for attending services.', bg: 'Канцеларията на синагогата предоставя информация за посещения и урежда достъпа до богослужения.', zh: '犹太会堂办公室负责访客咨询和礼拜参访安排。' },
  },
  'central-market-hall': {
    url: 'https://sofia-hali.bg/news/Tzentralni-hali-otvaryat-vrati-na-23-may/',
    operator: { en: 'Kaufland Bulgaria restored the historic hall and operates its food market.', bg: '„Кауфланд България“ възстанови историческите Хали и управлява хранителния пазар в тях.', zh: '保加利亚 Kaufland 修复历史大厅，并经营其中的食品市场。' },
  },
  'saint-nedelya-cathedral': {
    url: 'https://mitropolia-sofia.org/eparhya/svetini-za-poklonenie/',
    operator: { en: 'Saint Nedelya is the metropolitan cathedral of the Sofia Orthodox Diocese.', bg: '„Света Неделя“ е митрополитският катедрален храм на Софийската епархия.', zh: '圣内德利娅是索菲亚东正教教区的主教座堂。' },
  },
  'largo': {
    url: 'https://www.sofiahistorymuseum.bg/bg/obekti/kompleks-serdica',
    operator: { en: 'Regional History Museum – Sofia publishes access information for Ancient Serdica beneath the Largo. The surface square is a separate public space.', bg: 'Регионалният исторически музей – София публикува условията за посещение на антична Сердика под Ларгото. Площадът отгоре е отделно обществено пространство.', zh: '索菲亚地区历史博物馆发布拉尔戈地下古塞尔迪卡遗址的参观信息，地面广场是独立公共空间。' },
  },
  'south-park': {
    url: 'https://www.sofia.bg/w/7232540',
    operator: { en: 'Sofia Municipality oversees park improvements, with work carried out by its Parks and City Gardens enterprise.', bg: 'Столичната община ръководи обновяването, а дейностите се изпълняват от ОП „Паркове и градски градини“.', zh: '索菲亚市政府负责公园更新，由市属公园与城市花园事业单位实施有关工作。' },
  },
  'kvadrat-500': { url: 'https://nationalgallery.bg/visiting/kvadrat-500/', operator: { en: 'National Gallery', bg: 'Национална галерия', zh: '保加利亚国家美术馆' } },
  'national-gallery-palace': { url: 'https://nationalgallery.bg/visiting/the-palace/', operator: { en: 'National Gallery', bg: 'Национална галерия', zh: '保加利亚国家美术馆' } },
  'national-library': { url: 'https://www.nationallibrary.bg/', operator: { en: 'Saints Cyril and Methodius National Library', bg: 'Национална библиотека „Св. св. Кирил и Методий“', zh: '圣西里尔与美多德国家图书馆' } },
  'sofia-university': { url: 'https://www.uni-sofia.bg/', operator: { en: 'Sofia University St Kliment Ohridski', bg: 'Софийски университет „Св. Климент Охридски“', zh: '索菲亚圣克利门特·奥赫里德斯基大学' } },
  'ivan-vazov-theatre': { url: 'https://nationaltheatre.bg/', operator: { en: 'Ivan Vazov National Theatre', bg: 'Народен театър „Иван Вазов“', zh: '伊万·瓦佐夫国家剧院' } },
  'natural-history-museum': { url: 'https://www.nmnhs.com/website-help-en.html', operator: { en: 'Bulgarian Academy of Sciences', bg: 'Българска академия на науките', zh: '保加利亚科学院' } },
  'archaeological-museum': { url: 'https://naim.bg/', operator: { en: 'National Archaeological Institute with Museum, Bulgarian Academy of Sciences', bg: 'Национален археологически институт с музей при БАН', zh: '保加利亚科学院国家考古研究所暨博物馆' } },
  'central-mineral-baths': { url: 'https://www.sofiahistorymuseum.bg/', operator: { en: 'Regional History Museum – Sofia', bg: 'Регионален исторически музей – София', zh: '索菲亚地区历史博物馆' } },
  'national-palace-of-culture': { url: 'https://www.ndk.bg/', operator: { en: 'National Palace of Culture operates the indoor event venue.', bg: 'Националният дворец на културата управлява залите за събития.', zh: '国家文化宫负责室内活动场馆的运营。' } },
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

export const visitDetails: Partial<Record<string, { hours?: Record<Locale, string>; fee?: Record<Locale, string>; station?: Record<Locale, string>; hoursUrl?: string; ticketsUrl?: string }>> = {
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
      en: 'November–March 09:00–17:30, April–October 09:30–18:00. Entry is in 15-minute slots. Organised groups need a confirmed reservation.',
      bg: 'Ноември–март 09:00–17:30 ч., април–октомври 09:30–18:00 ч. Входът е на 15-минутни интервали. Организирани групи се приемат с потвърдена резервация.',
      zh: '11 月至次年 3 月 09:00–17:30，4 至 10 月 09:30–18:00。每 15 分钟一场，组织团体须提前确认预约。',
    },
    fee: { en: 'Standard individual admission €10; students €3. See the site for group and free admission terms.', bg: 'Стандартният индивидуален билет е 10 евро, а студентският — 3 евро. Вижте условията за групи и безплатен вход.', zh: '普通个人票 10 欧元，学生票 3 欧元。团体与免费入场条件见场馆公布的票务表。' },
    ticketsUrl: 'https://boyanachurch.info/en/visitors-information-en/',
  },
  'archaeological-museum': {
    hours: { en: 'May–October daily 10:00–18:00. November–April Tuesday–Sunday 10:00–17:00. Last admission 30 minutes before closing.', bg: 'Май–октомври всеки ден 10:00–18:00 ч. Ноември–април вторник–неделя 10:00–17:00 ч. Последен вход 30 минути преди затваряне.', zh: '5 至 10 月每日 10:00–18:00。11 月至次年 4 月周二至周日 10:00–17:00。闭馆前 30 分钟停止入场。' },
    fee: { en: 'Adults €6; school and university students €1.50. Additional ticket categories are on the museum website.', bg: 'Възрастни 6 евро, ученици и студенти 1,50 евро. Останалите категории са в сайта на музея.', zh: '成人票 6 欧元，中小学生和大学生票 1.50 欧元。其他票种见博物馆票务页。' },
    hoursUrl: 'https://naim.bg/en/content/category/300/80/',
    ticketsUrl: 'https://naim.bg/en/content/category/300/80/',
  },
  'central-mineral-baths': {
    hours: { en: 'May–October daily 10:00–18:00. November–April Tuesday–Sunday at the same hours. Last entry 17:30.', bg: 'Май–октомври всеки ден 10:00–18:00 ч. Ноември–април вторник–неделя със същите часове. Последен вход 17:30 ч.', zh: '5 至 10 月每日 10:00–18:00。11 月至次年 4 月同一时段开放，周一闭馆。最后入场 17:30。' },
    fee: { en: 'The indoor museum is ticketed. Banski Square is public and free to walk through.', bg: 'За музея в сградата се купува билет. Площад „Бански“ е обществен и достъпен без билет.', zh: '室内历史博物馆购票入场。班斯基广场免费步行参观。' },
    hoursUrl: 'https://www.sofiahistorymuseum.bg/en/chain-offices/central-mineral-bath',
    ticketsUrl: 'https://www.sofiahistorymuseum.bg/en/tickets/tickets',
  },
  'battenberg-mausoleum': {
    hours: { en: 'May–October daily 10:00–17:00. November–April Monday–Friday 10:00–17:00.', bg: 'Май–октомври всеки ден 10:00–17:00 ч. Ноември–април понеделник–петък 10:00–17:00 ч.', zh: '5 至 10 月每日 10:00–17:00。11 月至次年 4 月周一至周五 10:00–17:00。' },
    hoursUrl: 'https://www.sofiahistorymuseum.bg/en/chain-offices/alexander-i-battenberg-tomb',
    ticketsUrl: 'https://www.sofiahistorymuseum.bg/en/tickets/tickets',
  },
  'saint-sophia-basilica': {
    hours: { en: 'Underground archaeology exhibition: May–October daily 10:00–17:30, November–April Tuesday–Sunday 10:00–17:30. The church has separate worship access.', bg: 'Подземна експозиция: май–октомври всеки ден 10:00–17:30 ч., ноември–април вторник–неделя 10:00–17:30 ч. Богослужебният достъп е отделен.', zh: '地下考古展 5 至 10 月每日 10:00–17:30，11 月至次年 4 月周二至周日 10:00–17:30。地面教堂按礼拜安排开放。' },
    fee: { en: 'Exterior viewing is free. The underground archaeology exhibition has a separate ticket.', bg: 'Разглеждането отвън е безплатно. Подземната археологическа експозиция е с отделен билет.', zh: '教堂外观免费参观，地下考古展单独售票。' },
    ticketsUrl: 'https://www.sofiahistorymuseum.bg/en/tickets/tickets',
  },
  'earth-and-man-museum': {
    hours: { en: 'Daily 10:00–18:00, except the Christmas, New Year and Easter holidays.', bg: 'Всеки ден 10:00–18:00 ч., с изключение на празниците Коледа, Нова година и Великден.', zh: '每日 10:00–18:00，圣诞节、新年和复活节假期除外。' },
    fee: { en: 'Standard admission €5; pupils, students and pensioners €2. The family ticket is €7.60.', bg: 'Стандартният билет е 5 евро; ученици, студенти и пенсионери — 2 евро. Семейният билет е 7,60 евро.', zh: '普通票 5 欧元，学生与退休人士票 2 欧元，家庭票 7.60 欧元。' },
    hoursUrl: 'https://www.earthandman.org/language/en/working-hours-prices/?lang=en',
    ticketsUrl: 'https://www.earthandman.org/language/en/working-hours-prices/?lang=en',
    station: { en: 'European Union', bg: 'Европейски съюз', zh: '欧洲联盟站' },
  },
  'sofia-zoo': {
    hours: { en: 'Open daily. During the winter schedule, ticket offices open 08:30–16:30 and visitors leave by 17:00.', bg: 'Всеки ден. При зимното работно време касите работят 08:30–16:30 ч., а посетителите напускат до 17:00 ч.', zh: '每日开放。冬季时段售票处 08:30–16:30，游客在 17:00 前离园。' },
    fee: { en: 'Adult individual admission €5.11; ages 3–18 €2.56. The zoo also lists family and discounted tickets.', bg: 'Индивидуален билет за възрастен 5,11 евро; за 3–18 г. — 2,56 евро. Има и семейни билети и намаления.', zh: '成人个人票 5.11 欧元，3 至 18 岁票 2.56 欧元。另有家庭票及优惠票。' },
    hoursUrl: 'https://zoosofia.eu/en/home/',
    ticketsUrl: 'https://zoosofia.eu/en/tickets/',
  },
  'alexander-nevsky-cathedral': {
    hours: { en: 'Daily 07:00–19:00. See the cathedral’s service schedule if visiting the interior.', bg: 'Всеки ден 07:00–19:00 ч. За интериора вижте богослужебния график.', zh: '每天 07:00–19:00 开放。参观堂内可先查看教堂礼拜时间。' },
  },
  'sofia-synagogue': {
    hours: { en: 'Sunday–Thursday 09:00–17:00; Friday 09:00–15:00. Closed to visitors on Bulgarian public holidays and Jewish holidays.', bg: 'Неделя–четвъртък 09:00–17:00 ч.; петък 09:00–15:00 ч. Затворена за посетители на българските официални и еврейските празници.', zh: '周日至周四 09:00–17:00，周五 09:00–15:00。保加利亚法定节假日及犹太节日暂停接待访客。' },
    fee: { en: 'The synagogue and The Niche exhibition ticket is €10 for an individual adult visitor.', bg: 'Индивидуалният билет за синагогата и изложбата „Нишата“ е 10 евро.', zh: '会堂与「壁龛」展览的成人个人票为 10 欧元。' },
  },
  'eagles-bridge': { station: { en: 'Orlov Most', bg: 'Орлов мост', zh: '鹰桥站' } },
  'borisova-gradina': { station: { en: 'Orlov Most', bg: 'Орлов мост', zh: '鹰桥站' } },
  'lions-bridge': { station: { en: 'Lavov Most', bg: 'Лъвов мост', zh: '狮桥站' } },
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
