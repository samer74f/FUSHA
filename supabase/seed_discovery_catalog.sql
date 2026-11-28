-- Sample catalog content for the existing FUSHA tables.
-- Existing places, photos, products, reviews, and stock are preserved on rerun.
begin;

insert into public.places (id, slug, name, description, region, country, difficulty, category_id, is_published)
select entry.id::uuid, entry.slug, entry.name, entry.description, entry.region,
       entry.country, entry.difficulty, category.id, true
from (values
  (
    'fb70e93e-5660-4fd8-bc0f-4c7d8f05554e',
    'sebastia-archaeological-site',
    'Sebastia Archaeological Site',
    'A hilltop archaeological site northwest of Nablus. Its columns and ruins tell a story that spans the Roman, Byzantine, and other periods.',
    'Nablus', 'Palestine', 'moderate', 'historic-sites'
  ),
  (
    '79f68764-6376-469c-9461-c8b37242ddf6',
    'apollonia-national-park',
    'Apollonia National Park (Arsuf)',
    'A fortress site on the Mediterranean cliffs near Herzliya. Paths through the park lead to viewpoints over the coast and the ruins.',
    'Herzliya', 'Israel', 'easy', 'historic-sites'
  ),
  (
    '571d05a9-60b9-4b82-a527-4165f35b806b',
    'taninim-stream-reserve',
    'Taninim Stream Nature Reserve',
    'A coastal reserve near Jisr az-Zarqa. Its streamside paths pass an ancient dam and the remains of water-powered mills.',
    'Haifa District', 'Israel', 'easy', 'nature-reserves'
  )
) as entry(id, slug, name, description, region, country, difficulty, category_slug)
join public.place_categories as category on category.slug = entry.category_slug
where not exists (select 1 from public.places where slug = entry.slug)
on conflict do nothing;

insert into public.place_photos (id, place_id, image_url, alt_text, sort_order)
select photo.id::uuid, place.id, photo.image_url, photo.alt_text, 0
from (values
  (
    'd9925ae0-4929-4915-a8d7-ccf95fc77c7f',
    'fb70e93e-5660-4fd8-bc0f-4c7d8f05554e',
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/2016_WLM_-_OVEDC_-_Ancient_Roman_theatre_of_Sebastia_033.jpg/960px-2016_WLM_-_OVEDC_-_Ancient_Roman_theatre_of_Sebastia_033.jpg',
    'Remains of the Roman theatre at Sebastia'
  ),
  (
    '78b68433-5f90-43d6-80b5-9782bbcbd72f',
    '79f68764-6376-469c-9461-c8b37242ddf6',
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/118578_apollonia_national_park_herzliya_PikiWiki_Israel.jpg/960px-118578_apollonia_national_park_herzliya_PikiWiki_Israel.jpg',
    'The coast and ruins at Apollonia National Park'
  ),
  (
    'efa74f08-8d8e-4905-b92e-30986d8c485f',
    '571d05a9-60b9-4b82-a527-4165f35b806b',
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/%D7%9E%D7%91%D7%98_%D7%90%D7%9C_%D7%A1%D7%9B%D7%A8_%D7%A0%D7%97%D7%9C_%D7%AA%D7%A0%D7%99%D7%A0%D7%99%D7%9D.jpg/960px-%D7%9E%D7%91%D7%98_%D7%90%D7%9C_%D7%A1%D7%9B%D7%A8_%D7%A0%D7%97%D7%9C_%D7%AA%D7%A0%D7%99%D7%A0%D7%99%D7%9D.jpg',
    'A view of the dam at Taninim Stream Nature Reserve'
  )
) as photo(id, place_id, image_url, alt_text)
join public.places as place on place.id = photo.place_id::uuid
on conflict (id) do nothing;

insert into public.products (id, name, description, price, category, image_url, stock, is_active)
values
  (
    '6fb86f07-1cd1-475b-a5eb-292bb62665ce',
    'Steel Water Bottle (Demo)',
    'A reusable bottle with a screw cap for carrying drinking water on day trips.',
    35, 'Hydration', 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Stainless_steel_water_bottle.jpg/500px-Stainless_steel_water_bottle.jpg', 14, true
  ),
  (
    '7eba7339-93c9-43f3-af77-23da145463b2',
    'Adjustable Trekking Poles (Demo)',
    'A pair of adjustable poles for extra support on uneven walking trails.',
    95, 'Trekking poles', 'https://upload.wikimedia.org/wikipedia/commons/1/11/Trekking_poles.jpg', 8, true
  ),
  (
    'cda823c6-35b2-4714-90b4-9b2ddb0ab05f',
    'Wide-Brim Sun Hat (Demo)',
    'A wide-brim hat for sunny paths, viewpoints, and open picnic areas.',
    39, 'Clothing', 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Mens_straw_sun_hat.jpg/500px-Mens_straw_sun_hat.jpg', 10, true
  ),
  (
    '69a9d486-6a52-458c-adba-5a2e33c12ecb',
    'Compact Headlamp (Demo)',
    'A hands-free light with an adjustable strap for setting up camp or finding gear after dark.',
    49, 'Lighting', 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/LED-headlamp.jpg/960px-LED-headlamp.jpg', 12, true
  )
on conflict (id) do nothing;

commit;
