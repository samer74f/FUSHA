export const demoProductIds = {
  backpack: '2bd8279e-0e72-4f03-8c17-98eefdea1225',
  bottle: '6fb86f07-1cd1-475b-a5eb-292bb62665ce',
  poles: '7eba7339-93c9-43f3-af77-23da145463b2',
  sunHat: 'cda823c6-35b2-4714-90b4-9b2ddb0ab05f',
  headlamp: '69a9d486-6a52-458c-adba-5a2e33c12ecb',
}

const demoProducts = {
  [demoProductIds.backpack]: {
    name: 'Day Hike Backpack',
    nameAr: 'حقيبة ظهر لرحلة يومية',
    originalDescription: 'A daypack for water, snacks and an extra layer. Demo listing for FUSHA. Checkout creates a practice order. Photo by Wilfredor (CC0 1.0).',
    description: 'A daypack for water, snacks and an extra layer.',
    descriptionAr: 'حقيبة للماء والوجبات الخفيفة وقطعة ملابس إضافية.',
  },
  [demoProductIds.bottle]: {
    name: 'Steel Water Bottle',
    nameAr: 'قارورة ماء من الفولاذ',
    description: 'A reusable bottle with a screw cap for carrying drinking water on day trips.',
    descriptionAr: 'قارورة قابلة لإعادة الاستخدام بغطاء لولبي لحمل ماء الشرب في الرحلات اليومية.',
  },
  [demoProductIds.poles]: {
    name: 'Adjustable Trekking Poles',
    nameAr: 'عصي مشي قابلة للتعديل',
    description: 'A pair of adjustable poles for extra support on uneven walking trails.',
    descriptionAr: 'زوج من عصي المشي القابلة للتعديل لثبات إضافي على المسارات غير المستوية.',
  },
  [demoProductIds.sunHat]: {
    name: 'Wide-Brim Sun Hat',
    nameAr: 'قبعة شمس عريضة الحواف',
    description: 'A wide-brim hat for sunny paths, viewpoints, and open picnic areas.',
    descriptionAr: 'قبعة عريضة الحواف للمسارات المشمسة ونقاط الإطلالة ومناطق التنزّه المكشوفة.',
  },
  [demoProductIds.headlamp]: {
    name: 'Compact Headlamp',
    nameAr: 'مصباح رأس صغير',
    description: 'A hands-free light with an adjustable strap for setting up camp or finding gear after dark.',
    descriptionAr: 'مصباح بحزام قابل للتعديل يترك يديك حرتين عند تجهيز المخيّم أو البحث عن أغراضك في الظلام.',
  },
}

const arabicCategories = {
  Backpacks: 'حقائب الظهر',
  Hydration: 'قوارير الماء',
  'Trekking poles': 'عصي المشي',
  Clothing: 'الملابس',
  Lighting: 'الإضاءة',
}

export function getProductCategory(category, language) {
  return language === 'ar' && Object.hasOwn(arabicCategories, category)
    ? arabicCategories[category]
    : category
}

export function getProductContent(product, language) {
  const catalog = demoProducts[product.id]
  const useCatalogName = catalog && (product.name === catalog.name || product.name === `${catalog.name} (Demo)`)
  const useCatalogDescription = catalog && product.description
    && (product.description === catalog.description || product.description === catalog.originalDescription)
  return {
    name: useCatalogName ? (language === 'ar' ? catalog.nameAr : catalog.name) : product.name,
    description: useCatalogDescription ? (language === 'ar' ? catalog.descriptionAr : catalog.description) : product.description,
    category: getProductCategory(product.category, language),
  }
}
