import { demoProductIds } from '../store/productContent.js'

const activityNames = {
  hike: { en: 'Trail hiking', ar: 'المشي على المسارات' },
  heritage: { en: 'Heritage walk', ar: 'جولة تراثية مشيًا' },
  birds: { en: 'Birdwatching', ar: 'مراقبة الطيور' },
  photos: { en: 'Landscape photography', ar: 'تصوير المناظر الطبيعية' },
  coast: { en: 'Coastal walking', ar: 'المشي بمحاذاة الساحل' },
  stream: { en: 'Streamside walking', ar: 'المشي بجانب النهر' },
}

const backpack = {
  productId: demoProductIds.backpack,
  name: { en: 'Day backpack', ar: 'حقيبة ظهر للرحلات اليومية' },
  reason: {
    en: 'Carry water, snacks, and personal items together on the walk.',
    ar: 'احمل الماء والوجبات الخفيفة وأغراضك الشخصية في حقيبة واحدة أثناء المشي.',
  },
}

const waterBottle = {
  productId: demoProductIds.bottle,
  name: { en: 'Reusable water bottle', ar: 'قارورة ماء قابلة لإعادة الاستخدام' },
  reason: {
    en: 'Keep drinking water within reach during your visit.',
    ar: 'خلّي ماء الشرب بمتناول يدك أثناء الزيارة.',
  },
}

const trekkingPoles = {
  productId: demoProductIds.poles,
  name: { en: 'Trekking poles', ar: 'عصي المشي' },
  reason: {
    en: 'Extra support on uneven ground and downhill sections.',
    ar: 'بتعطيك ثباتًا إضافيًا على الأرض غير المستوية وأثناء النزول.',
  },
}

const sunHat = {
  productId: demoProductIds.sunHat,
  name: { en: 'Wide-brim sun hat', ar: 'قبعة شمس عريضة الحواف' },
  reason: {
    en: 'Shade your face on exposed trails and viewpoints.',
    ar: 'بتظلّل وجهك على المسارات المكشوفة وعند نقاط الإطلالة.',
  },
}

const plans = {
  'wadi-qelt': {
    activities: ['hike', 'birds', 'photos'],
    source: 'https://www.mahmiyat.ps/en/protected-areas/12',
    gear: [backpack, waterBottle, trekkingPoles],
  },
  'battir-terraces': {
    activities: ['heritage', 'photos'],
    source: 'https://whc.unesco.org/en/list/1492/',
    gear: [backpack, waterBottle, sunHat],
  },
  'sebastia-archaeological-site': {
    activities: ['heritage', 'photos'],
    source: 'https://whc.unesco.org/en/list/1809/',
    gear: [backpack, sunHat, waterBottle],
  },
  'apollonia-national-park': {
    activities: ['coast', 'heritage', 'photos'],
    adultAdmission: 24,
    source: 'https://en.parks.org.il/reserve-park/apollonia-national-park-tel-arsuf/',
    gear: [sunHat, waterBottle, backpack],
  },
  'taninim-stream-reserve': {
    activities: ['stream', 'birds', 'heritage'],
    adultAdmission: 24,
    source: 'https://en.parks.org.il/reserve-park/taninim-stream-nature-reserve/',
    gear: [waterBottle, backpack, sunHat],
  },
}

export function getPlacePlan(slug) {
  return Object.hasOwn(plans, slug) ? plans[slug] : null
}

export function getPlaceActivities(plan, language) {
  return plan?.activities.map((activity) => activityNames[activity][language]) ?? []
}
