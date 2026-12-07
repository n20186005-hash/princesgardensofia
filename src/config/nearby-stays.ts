import type { Locale } from '@/i18n/routing';

type Localized = Record<Locale, string>;

const cathedralQuarter: Localized = {
  en: 'Base yourself near Sofia University or the cathedral square for an early walking start. The university side is useful for the metro; the cathedral side puts the churches and Kvadrat 500 on the doorstep.',
  bg: 'За ранна разходка изберете настаняване край Софийския университет или катедралния площад. До университета има метро, а откъм площада храмовете и „Квадрат 500“ са наблизо.',
  zh: '想一早开始步行，可住索菲亚大学或大教堂广场附近。大学一侧便于搭地铁，广场一侧靠近两座教堂和 500 广场馆。',
};

const oldCentre: Localized = {
  en: 'Stay near Serdika station for a walking itinerary through the old centre. A base by City Garden suits visitors combining the theatre and galleries; Serdika is handier when connecting by metro.',
  bg: 'За пешеходна обиколка на стария център изберете район около метростанция „Сердика“. Градската градина е удобна за театъра и галериите, а „Сердика“ — за придвижване с метро.',
  zh: '计划步行逛老城，可住塞尔迪卡地铁站附近。同一天要看剧院和美术馆，也可选城市花园一带；需要频繁换乘时，塞尔迪卡更方便。',
};

const cultureQuarter: Localized = {
  en: 'Look near the National Palace of Culture or the southern end of pedestrian Vitosha Boulevard. This area suits a late performance or an itinerary combining the palace plaza and the Earth and Man Museum.',
  bg: 'Потърсете настаняване при НДК или южния край на пешеходния бул. „Витоша“. Районът е удобен за късно представление или за маршрут между НДК и музея „Земята и хората“.',
  zh: '可住国家文化宫或维托沙步行街南端附近。看晚场演出后回住处较方便，也适合把文化宫广场与地球与人类国家博物馆排在同一天。',
};

const cityBase: Localized = {
  en: 'A central base near a metro station makes sense if this stop is part of a wider Sofia itinerary. Plan the outward and return trips to the exact visitor entrance before leaving.',
  bg: 'За маршрут с няколко обекта в София е удобно да отседнете близо до метростанция в центъра. Планирайте отиването и връщането до точния посетителски вход.',
  zh: '如果这处景点只是索菲亚多日行程的一站，可继续住市中心地铁站附近。出发前按实际访客入口安排去程和返程。',
};

const boyana: Localized = {
  en: 'Stay in central Sofia if Boyana Church is your only stop on the outskirts, then plan transport around the timed visit. A base in Boyana makes sense if you are spending more time in the southern district.',
  bg: 'Ако Боянската църква е единствената ви спирка извън центъра, отседнете в централна София и съобразете транспорта с часа за вход. Бояна е удобна база за по-дълъг престой в южния район.',
  zh: '若城郊只安排博亚纳教堂，可住索菲亚市中心，再按预约时段规划往返交通。计划多逛南部街区时，可考虑住在博亚纳一带。',
};

const staysByArea = [cathedralQuarter, oldCentre, cultureQuarter, cityBase];

export function guideStay(slug: string, areaIndex: number, locale: Locale) {
  return (slug === 'boyana-church' ? boyana : staysByArea[areaIndex])[locale];
}
