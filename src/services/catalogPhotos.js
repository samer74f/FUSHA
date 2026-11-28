const photos = {
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Wadi_Qelt_-_canyon.jpg/960px-Wadi_Qelt_-_canyon.jpg': {
    author: 'Hardscarf',
    source: 'https://commons.wikimedia.org/wiki/File:Wadi_Qelt_-_canyon.jpg',
    license: 'CC BY-SA 4.0',
    altEn: 'The limestone cliffs of Wadi Qelt',
    altAr: 'جروف الحجر الجيري في وادي القلط',
  },
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Beitar-148.jpg/960px-Beitar-148.jpg': {
    author: 'Bukvoed',
    source: 'https://commons.wikimedia.org/wiki/File:Beitar-148.jpg',
    license: 'CC BY 4.0',
    altEn: 'Terraces and olive trees in Battir',
    altAr: 'المدرّجات وأشجار الزيتون في بتّير',
  },
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Backpack_on_a_tree_stump%2C_Quebec_City.jpg/960px-Backpack_on_a_tree_stump%2C_Quebec_City.jpg': {
    author: 'Wilfredor',
    source: 'https://commons.wikimedia.org/wiki/File:Backpack_on_a_tree_stump,_Quebec_City.jpg',
    license: 'CC0 1.0',
  },
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/2016_WLM_-_OVEDC_-_Ancient_Roman_theatre_of_Sebastia_033.jpg/960px-2016_WLM_-_OVEDC_-_Ancient_Roman_theatre_of_Sebastia_033.jpg': {
    author: 'Ovedc',
    source: 'https://commons.wikimedia.org/wiki/File:2016_WLM_-_OVEDC_-_Ancient_Roman_theatre_of_Sebastia_033.jpg',
    license: 'CC BY-SA 4.0',
    altAr: 'بقايا المسرح الروماني في سبسطية',
  },
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/118578_apollonia_national_park_herzliya_PikiWiki_Israel.jpg/960px-118578_apollonia_national_park_herzliya_PikiWiki_Israel.jpg': {
    author: 'Ze’ev Stein / PikiWiki',
    source: 'https://commons.wikimedia.org/wiki/File:118578_apollonia_national_park_herzliya_PikiWiki_Israel.jpg',
    license: 'CC BY 2.5',
    altAr: 'الساحل والآثار في منتزه أبولونيا',
  },
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/%D7%9E%D7%91%D7%98_%D7%90%D7%9C_%D7%A1%D7%9B%D7%A8_%D7%A0%D7%97%D7%9C_%D7%AA%D7%A0%D7%99%D7%A0%D7%99%D7%9D.jpg/960px-%D7%9E%D7%91%D7%98_%D7%90%D7%9C_%D7%A1%D7%9B%D7%A8_%D7%A0%D7%97%D7%9C_%D7%AA%D7%A0%D7%99%D7%A0%D7%99%D7%9D.jpg': {
    author: 'Pomponad',
    source: 'https://commons.wikimedia.org/wiki/File:%D7%9E%D7%91%D7%98_%D7%90%D7%9C_%D7%A1%D7%9B%D7%A8_%D7%A0%D7%97%D7%9C_%D7%AA%D7%A0%D7%99%D7%A0%D7%99%D7%9D.jpg',
    license: 'CC BY-SA 4.0',
    altAr: 'إطلالة على السدّ في محمية نهر التماسيح',
  },
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Stainless_steel_water_bottle.jpg/500px-Stainless_steel_water_bottle.jpg': {
    author: 'Corn cheese',
    source: 'https://commons.wikimedia.org/wiki/File:Stainless_steel_water_bottle.jpg',
    license: 'CC BY-SA 4.0',
  },
  'https://upload.wikimedia.org/wikipedia/commons/1/11/Trekking_poles.jpg': {
    author: 'Daniel Case',
    source: 'https://commons.wikimedia.org/wiki/File:Trekking_poles.jpg',
    license: 'CC BY-SA 3.0',
  },
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Mens_straw_sun_hat.jpg/500px-Mens_straw_sun_hat.jpg': {
    author: 'Lewis Ronald',
    source: 'https://commons.wikimedia.org/wiki/File:Mens_straw_sun_hat.jpg',
    license: 'CC BY-SA 3.0',
  },
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/LED-headlamp.jpg/960px-LED-headlamp.jpg': {
    author: 'Evan-Amos',
    source: 'https://commons.wikimedia.org/wiki/File:LED-headlamp.jpg',
  },
}

export function getCatalogPhoto(url) {
  return Object.hasOwn(photos, url) ? photos[url] : null
}
