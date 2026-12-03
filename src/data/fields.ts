import type { Field, PitchType, SportType } from '../types'
import { supabase, isSupabaseConfigured } from '../lib/supabase'

export const localFields: Field[] = [
  {
    id: 'nasr-city-arena',
    name: 'أرينا مدينة نصر',
    nameEn: 'Nasr City Arena',
    area: 'مدينة نصر',
    areaEn: 'Nasr City',
    city: 'القاهرة',
    cityEn: 'Cairo',
    sportType: 'كرة قدم',
    pitchType: 'خماسي',
    pricePerHour: 450,
    rating: 4.8,
    reviews: 312,
    description:
      'ملعب خماسي بعشب صناعي جديد من الجيل الخامس، إضاءة ليد قوية تسمح باللعب حتى منتصف الليل، وكافتيريا تقدم مشروبات ومشويات بين المباريات.',
    descriptionEn:
      'A five-a-side pitch with new fifth-generation artificial turf, strong LED lighting for play until midnight, and a cafeteria serving drinks and grills between matches.',
    amenities: ['عشب صناعي', 'إضاءة ليلية', 'غرف تغيير', 'كافتيريا', 'موقف سيارات'],
    amenitiesEn: ['Artificial Turf','Night Lighting','Changing Rooms','Cafeteria','Parking'],
    openFrom: 10,
    openTo: 24,
    hue: 145,
    featured: true,
  },
  {
    id: 'maadi-pitch',
    name: 'ملعب المعادي الرياضي',
    nameEn: 'Maadi Sports Pitch',
    area: 'المعادي',
    areaEn: 'Maadi',
    city: 'القاهرة',
    cityEn: 'Cairo',
    sportType: 'كرة قدم',
    pitchType: 'سباعي',
    pricePerHour: 700,
    rating: 4.6,
    reviews: 198,
    description:
      'الملعب الأنسب للمباريات الكبيرة: سباعي بمقاسات رسمية، شبك حراسة جديد، وحكم متاح عند الطلب. يوجد ممر مشي حول الملعب لعمليات الإحماء.',
    descriptionEn:
      'The best pitch for big matches: a seven-a-side with official dimensions, new safety netting, and a referee available on request. There is a walkway around the pitch for warm-ups.',
    amenities: ['عشب صناعي', 'إضاءة ليلية', 'دشات مياه', 'حكم', 'موقف سيارات'],
    amenitiesEn: ['Artificial Turf','Night Lighting','Showers','Referee','Parking'],
    openFrom: 9,
    openTo: 23,
    hue: 160,
    featured: true,
  },
  {
    id: 'tagamoa-rooftop',
    name: 'رووف التجمع الخامس',
    nameEn: 'Fifth Settlement Rooftop',
    area: 'التجمع الخامس',
    areaEn: 'Fifth Settlement',
    city: 'القاهرة الجديدة',
    cityEn: 'New Cairo',
    sportType: 'كرة قدم',
    pitchType: 'خماسي',
    pricePerHour: 520,
    rating: 4.9,
    reviews: 421,
    description:
      'ملعب على السطح بإطلالة مفتوحة، أرضية مطاطية مريحة للركبة، وشاشة لعرض النتيجة. المكان المفضل لمباريات ما بعد العمل.',
    descriptionEn:
      'A rooftop pitch with an open view, knee-friendly rubber flooring, and a scoreboard screen. The favorite spot for after-work matches.',
    amenities: ['أرضية مطاطية', 'إضاءة ليلية', 'كرات', 'كافتيريا', 'واي فاي'],
    amenitiesEn: ['Rubber Flooring','Night Lighting','Balls','Cafeteria','Wi-Fi'],
    openFrom: 12,
    openTo: 24,
    hue: 132,
    featured: true,
  },
  {
    id: 'sheikh-zayed-club',
    name: 'كلوب الشيخ زايد',
    nameEn: 'Sheikh Zayed Club',
    area: 'الشيخ زايد',
    areaEn: 'Sheikh Zayed',
    city: 'الجيزة',
    cityEn: 'Giza',
    sportType: 'كرة قدم',
    pitchType: 'سباعي',
    pricePerHour: 780,
    rating: 4.7,
    reviews: 264,
    description:
      'ملعب سباعي داخل كمبوند هادئ مع غرف تغيير مكيفة، منطقة انتظار مظللة، وأسعار خاصة للحجز الشهري للفرق.',
    descriptionEn:
      'A seven-a-side pitch inside a quiet compound with air-conditioned changing rooms, a shaded waiting area, and special rates for monthly team bookings.',
    amenities: ['عشب صناعي', 'غرف تغيير', 'دشات مياه', 'منطقة انتظار', 'أسعار شهرية'],
    amenitiesEn: ['Artificial Turf','Changing Rooms','Showers','Waiting Area','Monthly Rates'],
    openFrom: 9,
    openTo: 23,
    hue: 170,
    featured: true,
  },
  {
    id: 'smouha-park',
    name: 'حديقة سموحة للكرة',
    nameEn: 'Smouha Football Park',
    area: 'سموحة',
    areaEn: 'Smouha',
    city: 'الإسكندرية',
    cityEn: 'Alexandria',
    sportType: 'كرة قدم',
    pitchType: 'خماسي',
    pricePerHour: 380,
    rating: 4.5,
    reviews: 156,
    description:
      'ملعب خماسي في قلب سموحة، قريب من الكورنيش، مع مدرجات صغيرة للمشجعين وأسعار مناسبة للمجموعات والشركات.',
    descriptionEn:
      'A five-a-side pitch in the heart of Smouha, close to the corniche, with small stands for fans and affordable prices for groups and companies.',
    amenities: ['عشب صناعي', 'مدرجات', 'إضاءة ليلية', 'دشات مياه'],
    amenitiesEn: ['Artificial Turf','Stands','Night Lighting','Showers'],
    openFrom: 10,
    openTo: 23,
    hue: 190,
  },
  {
    id: 'october-mini',
    name: 'ميني بيتش ٦ أكتوبر',
    nameEn: '6th of October Mini Pitch',
    area: 'الحي الأول',
    areaEn: 'District 1',
    city: '٦ أكتوبر',
    cityEn: '6th of October',
    sportType: 'كرة قدم',
    pitchType: 'ثلاثي',
    pricePerHour: 250,
    rating: 4.3,
    reviews: 88,
    description:
      'ملعب صغير مثالي للتحديات السريعة بعد الجامعة أو لتدريبات الناشئين، أرضية سريعة ومرمى بحجم مناسب للتمرير القصير.',
    descriptionEn:
      'A small pitch perfect for quick challenges after university or for youth training, with a fast surface and goals sized for short passing.',
    amenities: ['أرضية سريعة', 'كرات', 'إضاءة ليلية'],
    amenitiesEn: ['Fast Surface','Balls','Night Lighting'],
    openFrom: 11,
    openTo: 23,
    hue: 210,
  },
  {
    id: 'mansoura-star',
    name: 'ستار المنصورة',
    nameEn: 'Mansoura Star',
    area: 'طلخا',
    areaEn: 'Talkha',
    city: 'المنصورة',
    cityEn: 'Mansoura',
    sportType: 'كرة قدم',
    pitchType: 'سباعي',
    pricePerHour: 550,
    rating: 4.4,
    reviews: 121,
    description:
      'ملعب سباعي واسع بمرمى احتياطي للتدريب، يقدم باقات للمدارس والأكاديميات خلال فترات الصباح بأسعار مخفضة.',
    descriptionEn:
      'A spacious seven-a-side pitch with a spare training goal, offering packages for schools and academies during morning hours at discounted rates.',
    amenities: ['عشب صناعي', 'مرمى تدريب', 'غرف تغيير', 'باقات للمدارس'],
    amenitiesEn: ['Artificial Turf','Training Goal','Changing Rooms','School Packages'],
    openFrom: 9,
    openTo: 22,
    hue: 30,
  },
  {
    id: 'heliopolis-garden',
    name: 'جاردن مصر الجديدة',
    nameEn: 'Heliopolis Garden',
    area: 'مصر الجديدة',
    areaEn: 'Heliopolis',
    city: 'القاهرة',
    cityEn: 'Cairo',
    sportType: 'كرة قدم',
    pitchType: 'خماسي',
    pricePerHour: 480,
    rating: 4.6,
    reviews: 233,
    description:
      'ملعب محاط بأشجار وممرات خضراء، مناسب للمباريات العائلية. يوفر تحضير وتسخين مجاني قبل بداية الوقت المحجوز.',
    descriptionEn:
      'A pitch surrounded by trees and green walkways, suitable for family matches. Provides free warm-up preparation before the booked time starts.',
    amenities: ['عشب صناعي', 'إضاءة ليلية', 'كافتيريا', 'موقف سيارات', 'تسخين مجاني'],
    amenitiesEn: ['Artificial Turf','Night Lighting','Cafeteria','Parking','Free Warm-up'],
    openFrom: 10,
    openTo: 24,
    hue: 92,
  },
  {
    id: 'nasr-city-padel',
    name: 'كورت بادل مدينة نصر',
    nameEn: 'Nasr City Padel Court',
    area: 'مدينة نصر',
    areaEn: 'Nasr City',
    city: 'القاهرة',
    cityEn: 'Cairo',
    sportType: 'بادل',
    pitchType: 'بادل',
    pricePerHour: 450,
    rating: 4.7,
    reviews: 164,
    description:
      'كورت بادل مغلق بحوائط زجاجية شفافة وأرضية معتمدة، مناسب للمبتدئين والمحترفين. تأجير مضارب وكرات بادل متاح في المكان، وإضاءة ليد قوية للمباريات بعد المغرب.',
    descriptionEn:
      'An indoor padel court with transparent glass walls and certified flooring, suitable for beginners and pros. Racket and padel ball rental available on-site, with strong LED lighting for evening matches.',
    amenities: ['حوائط زجاجية', 'تأجير مضارب', 'كرات بادل', 'إضاءة ليلية', 'غرف تغيير'],
    amenitiesEn: ['Glass Walls','Racket Rental','Padel Balls','Night Lighting','Changing Rooms'],
    openFrom: 10,
    openTo: 24,
    hue: 268,
  },
  {
    id: 'maadi-padel-club',
    name: 'بادل كلوب المعادي',
    nameEn: 'Maadi Padel Club',
    area: 'المعادي',
    areaEn: 'Maadi',
    city: 'القاهرة',
    cityEn: 'Cairo',
    sportType: 'بادل',
    pitchType: 'بادل',
    pricePerHour: 550,
    rating: 4.8,
    reviews: 211,
    description:
      'كورتين بادل بجوار بعض بحوائط زجاجية جديدة وشبك احترافي، مع مدرب متاح عند الطلب. المكان فيه كافتيريا وموقف سيارات، وأسعار خاصة للعبة الأسبوعية الثابتة.',
    descriptionEn:
      'Two adjacent padel courts with new glass walls and professional netting, with a coach available on request. The venue has a cafeteria and parking, with special rates for regular weekly games.',
    amenities: ['حوائط زجاجية', 'تأجير مضارب', 'كرات بادل', 'كافتيريا', 'موقف سيارات'],
    amenitiesEn: ['Glass Walls','Racket Rental','Padel Balls','Cafeteria','Parking'],
    openFrom: 9,
    openTo: 23,
    hue: 285,
  },
  {
    id: 'sheikh-zayed-padel-arena',
    name: 'بادل أرينا الشيخ زايد',
    nameEn: 'Sheikh Zayed Padel Arena',
    area: 'الشيخ زايد',
    areaEn: 'Sheikh Zayed',
    city: 'الجيزة',
    cityEn: 'Giza',
    sportType: 'بادل',
    pitchType: 'بادل',
    pricePerHour: 650,
    rating: 4.9,
    reviews: 138,
    description:
      'أرينا بادل داخل كمبوند هادئ بكورت مغلق بالكامل، مدرجات صغيرة للمشجعين، وتأجير مضارب وكرات بادل ضمن السعر. الإضاءة والتهوية ممتازة طول اليوم.',
    descriptionEn:
      'A padel arena inside a quiet compound with a fully enclosed court, small stands for fans, and racket and padel ball rental included in the price. Lighting and ventilation are excellent all day.',
    amenities: ['حوائط زجاجية', 'تأجير مضارب', 'كرات بادل', 'مدرجات', 'غرف تغيير'],
    amenitiesEn: ['Glass Walls','Racket Rental','Padel Balls','Stands','Changing Rooms'],
    openFrom: 10,
    openTo: 24,
    hue: 305,
  },
  {
    id: 'october-stadium',
    name: 'ستاد ٦ أكتوبر الدولي',
    nameEn: '6th of October International Stadium',
    area: 'الحي المتميز',
    areaEn: 'Distinguished District',
    city: '٦ أكتوبر',
    cityEn: '6th of October',
    sportType: 'كرة قدم',
    pitchType: 'حادي عشر',
    pricePerHour: 950,
    rating: 4.7,
    reviews: 142,
    description:
      'ملعب حادي عشر قانوني بمساحة كاملة، نجيلة طبيعية ممتازة، كشافات إضاءة دولية، ومدرجات تسع لـ ٥٠٠ شخص. مثالي للمباريات الودية الرسمية والبطولات.',
    descriptionEn:
      'A full-size legal eleven-a-side pitch with excellent natural grass, international floodlights, and stands seating 500 people. Ideal for official friendlies and tournaments.',
    amenities: ['عشب طبيعي', 'إضاءة ليلية', 'غرف تغيير', 'موقف سيارات', 'مدرجات'],
    amenitiesEn: ['Natural Grass','Night Lighting','Changing Rooms','Parking','Stands'],
    openFrom: 8,
    openTo: 22,
    hue: 120,
    featured: false,
  },
  {
    id: 'tagamoa-grand-pitch',
    name: 'ملعب التجمع الكبير',
    nameEn: 'Fifth Settlement Grand Pitch',
    area: 'التجمع الخامس',
    areaEn: 'Fifth Settlement',
    city: 'القاهرة الجديدة',
    cityEn: 'New Cairo',
    sportType: 'كرة قدم',
    pitchType: 'حادي عشر',
    pricePerHour: 1100,
    rating: 4.8,
    reviews: 95,
    description:
      'أحدث ملعب حادي عشر في التجمع الخامس، عشب صناعي من أعلى فئة، نظام صوتي للمباريات، وبوفيه متكامل. يوفر أطقم ملابس للفرق عند الطلب.',
    descriptionEn:
      'The newest eleven-a-side pitch in Fifth Settlement, top-class artificial turf, a match sound system, and a full buffet. Provides team kits on request.',
    amenities: ['عشب صناعي', 'إضاءة ليلية', 'غرف تغيير', 'كافتيريا', 'نظام صوتي'],
    amenitiesEn: ['Artificial Turf','Night Lighting','Changing Rooms','Cafeteria','Sound System'],
    openFrom: 10,
    openTo: 24,
    hue: 155,
    featured: false,
  },
]

export let fields: Field[] = [...localFields]
export let cities = [...new Set(fields.map((field) => field.city))]
export let pitchTypes = [...new Set(fields.map((field) => field.pitchType))]

function mapDbRowToField(row: any, fallbackField?: Field): Field {
  const typeMap: Record<string, { sportType: SportType; pitchType: PitchType }> = {
    '5-a-side': { sportType: 'كرة قدم', pitchType: 'خماسي' },
    '7-a-side': { sportType: 'كرة قدم', pitchType: 'سباعي' },
    '3-a-side': { sportType: 'كرة قدم', pitchType: 'ثلاثي' },
    '11-a-side': { sportType: 'كرة قدم', pitchType: 'حادي عشر' },
    'padel': { sportType: 'بادل', pitchType: 'بادل' },
  }

  const mappedType = typeMap[row.type] || { sportType: 'كرة قدم', pitchType: 'خماسي' }

  let openFrom = 10
  let openTo = 24
  if (row.working_hours) {
    const parts = row.working_hours.split('-')
    if (parts.length === 2) {
      openFrom = parseInt(parts[0].trim(), 10) || 10
      openTo = parseInt(parts[1].trim(), 10) || 24
    }
  }

  return {
    id: row.id,
    name: row.name_ar,
    nameEn: row.name_en,
    area: row.location_ar || row.area,
    areaEn: row.location_en || row.area,
    city: row.city_ar,
    cityEn: row.city_en,
    sportType: mappedType.sportType,
    pitchType: mappedType.pitchType,
    pricePerHour: row.price_per_hour,
    rating: Number(row.rating),
    reviews: row.reviews_count,
    description: row.description_ar || '',
    descriptionEn: row.description_en || '',
    amenities: row.amenities_ar || [],
    amenitiesEn: row.amenities_en || [],
    openFrom,
    openTo,
    hue: fallbackField?.hue || 140,
    featured: fallbackField?.featured ?? false,
  }
}

if (isSupabaseConfigured && supabase) {
  (async () => {
    try {
      const { data, error } = await supabase.from('fields').select('*')
      if (!error && data && data.length > 0) {
        const fetched = data.map((row) => {
          const fallback = localFields.find((f) => f.id === row.id)
          return mapDbRowToField(row, fallback)
        })
        fields.length = 0
        fields.push(...fetched)
        
        cities.length = 0
        cities.push(...[...new Set(fields.map((field) => field.city))])
        
        pitchTypes.length = 0
        pitchTypes.push(...[...new Set(fields.map((field) => field.pitchType))])
      }
    } catch (err) {
      console.warn('Failed to fetch fields from Supabase, using local fallback:', err)
    }
  })()
}

export function getField(id: string | undefined): Field | undefined {
  return fields.find((field) => field.id === id)
}
