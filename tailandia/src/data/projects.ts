import vibeMain from '../../correctas/IMG_9744.jpeg';
import vibeImg1 from '../../correctas/IMG_9696.jpeg';
import vibeImg2 from '../../correctas/IMG_9725.jpeg';
import vibeImg3 from '../../correctas/IMG_9743.jpeg';

export interface Project {
  id: string;
  title: string;
  location: string;
  price: string;
  description: string;
  features: string[];
  images: string[];
  mainImage: string;
  completionDate: string;
  type: string;
  videos?: string[];
}

export const projects: Project[] = [
  {
    id: '1',
    title: 'Vibe Karon Residence – apartamenty premium na Phuket',
    location: 'Phuket, Karon Beach',
    price: 'Cena na zapytanie',
    description: 'Vibe Karon Residence to nowoczesny projekt apartamentów premium, położony zaledwie 250 metrów od plaży Karon Beach – jednej z najbardziej popularnych i poszukiwanych lokalizacji na Phuket. Inwestycja doskonale sprawdza się jako nieruchomość na wynajem krótkoterminowy oraz długoterminowy dla cyfrowych nomadów i osób pracujących zdalnie.',
    features: [
      'Kawalerki oraz apartamenty z 1 i 2 sypialniami',
      'Mieszkania w pełni urządzone, z meblami i dekoracjami',
      '3 baseny, w tym basen na dachu z widokiem na ocean',
      'Siłownia',
      'Strefy co-workingowe',
      'Parkingi podziemne',
      'Idealne pod najem krótko- i długoterminowy'
    ],
    mainImage: vibeMain,
    images: [
      vibeImg1,
      vibeImg2,
      vibeImg3
    ],
    completionDate: 'Planowane ukończenie – szczegóły na zapytanie',
    type: 'Apartamenty premium',
    videos: [
      '/video/vibe-karon-1.mp4',
      '/video/vibe-karon-2.mp4'
    ]
  },
  {
    id: '2',
    title: 'Siam Tower Elite',
    location: 'Bangkok, Sukhumvit',
    price: 'od 850 000 PLN',
    description: 'Prestiżowy wieżowiec w sercu Bangkoku, oferujący panoramiczne widoki na miasto. Idealna inwestycja dla osób ceniących wielkomiejski styl życia i bliskość centrów biznesowych.',
    features: [
      'Sky Lounge na 45. piętrze',
      'Prywatne kino',
      'Co-working space',
      'Zautomatyzowany parking',
      'Concierge 24/7',
      'Bezpośredni dostęp do BTS'
    ],
    mainImage: 'https://coreva-normal.trae.ai/api/ide/v1/text_to_image?prompt=Futuristic%20skyscraper%20in%20Bangkok%20with%20vertical%20gardens%2C%20luxury%20architecture%2C%20city%20lights%2C%20modern%20design&image_size=portrait_4_3',
    images: [
      'https://coreva-normal.trae.ai/api/ide/v1/text_to_image?prompt=Luxury%20penthouse%20living%20room%20Bangkok%20skyline%20view%2C%20modern%20interior%2C%20glass%20walls&image_size=landscape_4_3',
      'https://coreva-normal.trae.ai/api/ide/v1/text_to_image?prompt=High%20end%20gym%20facility%20in%20condo%2C%20city%20view%2C%20modern%20equipment%2C%20spacious&image_size=landscape_4_3',
      'https://coreva-normal.trae.ai/api/ide/v1/text_to_image?prompt=Luxury%20lobby%20design%20marble%20floor%2C%20chandelier%2C%20reception%20desk%2C%20elegant%20atmosphere&image_size=landscape_4_3'
    ],
    completionDate: 'Q2 2025',
    type: 'Apartamenty miejskie'
  },
  {
    id: '3',
    title: 'Coconut Grove Villas',
    location: 'Koh Samui, Bophut',
    price: 'od 1 200 000 PLN',
    description: 'Ekskluzywne osiedle prywatnych willi z basenami, zatopione w gaju kokosowym. Oaza spokoju i prywatności, idealna na drugi dom lub luksusowy wynajem wakacyjny.',
    features: [
      'Prywatny basen przy każdej willi',
      'Ogród tropikalny',
      'Obsługa hotelowa',
      'Dostęp do prywatnej plaży',
      'Zarządzanie wynajmem',
      'Spa i Wellness'
    ],
    mainImage: 'https://coreva-normal.trae.ai/api/ide/v1/text_to_image?prompt=Modern%20luxury%20villa%20in%20Koh%20Samui%20with%20private%20pool%2C%20tropical%20garden%2C%20wooden%20deck%2C%20architectural%20design&image_size=landscape_4_3',
    images: [
      'https://coreva-normal.trae.ai/api/ide/v1/text_to_image?prompt=Modern%20villa%20interior%20open%20plan%20kitchen%20dining%2C%20pool%20view%2C%20tropical%20decor&image_size=landscape_4_3',
      'https://coreva-normal.trae.ai/api/ide/v1/text_to_image?prompt=Luxury%20bathroom%20outdoor%20shower%2C%20stone%20bathtub%2C%20tropical%20plants%2C%20spa%20feel&image_size=landscape_4_3',
      'https://coreva-normal.trae.ai/api/ide/v1/text_to_image?prompt=Villa%20terrace%20at%20night%20pool%20lighting%2C%20tropical%20ambiance%2C%20outdoor%20furniture&image_size=landscape_4_3'
    ],
    completionDate: 'Gotowe do odbioru',
    type: 'Wille luksusowe'
  }
];
