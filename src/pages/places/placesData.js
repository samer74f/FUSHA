export const typeIcons = {
  desert: '🏜️',
  sea: '🌊',
  forest: '🌲',
  mountain: '⛰️',
  valley: '🏞️',
  heritage: '🏛️',
  mountains: '⛰️',
  valleys: '🏞️',
  forests: '🌲',
  waterfalls: '💧',
  beaches: '🌊',
  caves: '🪨',
  'nature-reserves': '🌿',
  'historic-sites': '🏛️',
}

const arabicRegions = new Map([
  ['Jericho', 'أريحا'],
  ['Bethlehem', 'بيت لحم'],
  ['Nablus', 'نابلس'],
  ['Herzliya', 'هرتسليا'],
  ['Haifa District', 'منطقة حيفا'],
])

const placeTranslations = new Map([
  ['wadi-qelt', {
    name: 'وادي القلط',
    description: 'وادٍ صحراوي قرب أريحا تحيط به جروف من الحجر الجيري. تحكي ينابيعه وآثار قنوات المياه القديمة قصة الوادي.',
    oldPhotoCredit: 'Photo by Hardscarf, Wikimedia Commons, CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/).',
  }],
  ['battir-terraces', {
    name: 'مدرّجات بتّير',
    description: 'تغطي المدرّجات الحجرية وبساتين الزيتون التلال المحيطة ببتّير. وما زالت قنوات تغذّيها الينابيع تروي أجزاء من هذا المشهد الثقافي المدرج على قائمة اليونسكو للتراث العالمي.',
    oldPhotoCredit: 'Photo by Bukvoed, Wikimedia Commons, CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/).',
  }],
  ['sebastia-archaeological-site', {
    name: 'موقع سبسطية الأثري',
    description: 'موقع أثري على تلّ شمال غرب نابلس. بين أعمدته وبقايا مبانيه آثار لفترات تاريخية متعاقبة، منها الرومانية والبيزنطية.',
  }],
  ['apollonia-national-park', {
    name: 'منتزه أبولونيا (أرسوف)',
    description: 'آثار حصن قديم على جرف يطلّ على البحر المتوسط قرب هرتسليا. تمرّ مسارات المنتزه بمحاذاة الساحل وتصل إلى نقاط تطلّ على الحصن والبحر.',
  }],
  ['taninim-stream-reserve', {
    name: 'محمية نهر التماسيح (وادي الزرقاء)',
    description: 'محمية على الساحل قرب جسر الزرقاء. يمتدّ مسار الزيارة بجانب النهر ويكشف عن سدّ قديم وبقايا طواحين كانت تعمل بالماء.',
  }],
])

const arabicCountries = { Palestine: 'فلسطين', Israel: 'إسرائيل' }
const arabicDifficulty = { easy: 'سهل', moderate: 'متوسط', hard: 'صعب' }

export function getLocalizedRegionName(region, language) {
  return language === 'ar' ? arabicRegions.get(region) ?? region : region
}

export function getLocalizedPlaceContent(place, language) {
  const placeTranslation = placeTranslations.get(place.slug)
  const translation = language === 'ar' ? placeTranslation : undefined
  const photoCredit = placeTranslation?.oldPhotoCredit
  const description = place.description?.trimEnd()
  const englishDescription = photoCredit && description?.endsWith(photoCredit)
    ? description.slice(0, -photoCredit.length).trimEnd()
    : place.description
  return {
    name: translation?.name ?? place.name,
    region: getLocalizedRegionName(place.region, language),
    description: translation?.description ?? englishDescription,
  }
}

export function getPlaceFacts(place, language) {
  return {
    country: language === 'ar' && Object.hasOwn(arabicCountries, place.country)
      ? arabicCountries[place.country] : place.country,
    difficulty: language === 'ar' && Object.hasOwn(arabicDifficulty, place.difficulty)
      ? arabicDifficulty[place.difficulty] : place.difficulty,
  }
}
