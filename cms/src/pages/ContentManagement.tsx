import { useState, useEffect } from 'react'
import { 
  Save, 
  RefreshCw, 
  Edit3, 
  CheckCircle, 
  AlertCircle,
  Search,
  Power,
  PowerOff,
  Type
} from 'lucide-react'
import { supabase } from '@/lib/supabaseClient'
import { useToast } from '@/components/Toast'
import { translateText } from '@/services/translationService'
import { useLanguage } from '@/context/LanguageContext'

interface CustomContent {
  id?: string
  content_key: string
  language_code: string
  content_value: string
  is_active: boolean
  page_path: string
}

// Default translation values for each language (to show current value)
const DEFAULT_TRANSLATIONS: Record<string, Record<string, string>> = {
  pl: {
    heroTitle: 'Znajdź swój',
    heroTitleHighlight: 'wymarzony',
    heroTitleEnd: 'apartament w Tajlandii',
    heroSubtitle: 'Inwestuj w luksusowe nieruchomości na sprzedaż',
    heroSubtitleLine2: 'w rajskich lokalizacjach',
    whatsappButton: 'WhatsApp: +44 7841 934986',
    noCommission: 'Brak prowizji od kupującego · Umowy i sprzedaż prowadzi wyłącznie deweloper',
    specialistExperience: 'Specjaliści z doświadczeniem',
    security100: '100% bezpieczeństwa',
    thousandsClients: 'Tysiące zadowolonych klientów',
    aboutLabel: 'Kim jesteśmy',
    aboutTitle: 'Overseas Agenci nieruchomości w Tajlandii',
    aboutText1: 'Jesteśmy Overseas Agentami rynku nieruchomości w Tajlandii, działającymi bezpośrednio na miejscu – na Phuket oraz w innych regionach kraju.',
    aboutText2: 'Sprawdzamy projekty osobiście, rozmawiamy z działami sprzedaży deweloperów, analizujemy lokalizacje, standardy i potencjał inwestycyjny, aby wybrać najlepsze opcje warte uwagi inwestorów – zarówno pod wynajem krótkoterminowy i długoterminowy, jak i zakup w off-planie z myślą o odsprzedaży po zakończeniu budowy.',
    aboutText3: 'Przedstawiamy oferty deweloperów i pomagamy w wyborze odpowiedniego projektu oraz procesie zakupu, natomiast umowy i sprzedaż prowadzi wyłącznie deweloper.',
    aboutText4: 'Pokazujemy, na co realnie zwrócić uwagę przy zakupie nieruchomości w Azji: jakie dokumenty są wymagane, jakie formy własności są bezpieczne, czego unikać oraz jak wygląda proces zakupu krok po kroku.',
    whyUsTitle: 'Dlaczego my?',
    whyUs1: 'Działamy na miejscu w Tajlandii.',
    whyUs2: 'Znamy lokalne realia, ceny i ryzyka.',
    whyUs3: 'Brak prowizji dla kupującego.',
    whyUs4: 'Bezpośredni kontakt z deweloperami.',
    whyUs5: 'Selekcja projektów – nie oferujemy wszystkiego, co jest na rynku.',
    forWhomTitle: 'Dla kogo są te inwestycje?',
    forWhom1: 'Inwestorzy szukający pasywnego dochodu.',
    forWhom2: 'Osoby chcące kupić nieruchomość w Azji.',
    forWhom3: 'Cyfrowi nomadzi.',
    forWhom4: 'Osoby planujące relokację.',
    noCommissionTitle: 'Nie pobieramy żadnej prowizji od kupującego.',
    noCommissionText: 'Rozmowa z nami nic Cię nie kosztuje, a może zaoszczędzić czas i pieniądze oraz uchronić przed kosztownymi błędami, dostarczając rzetelnej wiedzy o lokalnym rynku nieruchomości w Tajlandii.',
    offersLabel: 'Nasze Oferty',
    exclusiveTitle: 'Ekskluzywne',
    exclusiveHighlight: 'Inwestycje',
    exclusiveSubtitle: 'Wyselekcjonowane nieruchomości o najwyższym potencjale wzrostu wartości i zwrotu z inwestycji.',
    priceFrom: 'Cena od',
    completion: 'Ukończenie',
    seeFullOffer: 'Zobacz pełną ofertę',
    seeAllProjects: 'Zobacz Wszystkie Projekty',
    processTitle: 'Jak wygląda współpraca – krok po kroku',
    processSubtitle: 'Proces współpracy z nami w 5 krokach',
    step1Title: 'Rozmowa / WhatsApp',
    step1Desc: 'Rozmawiamy telefonicznie lub przez WhatsApp, aby zrozumieć Twoje potrzeby, budżet i oczekiwania.',
    step2Title: 'Poznanie celu inwestycji',
    step2Desc: 'Ustalamy, czy celem jest wynajem krótkoterminowy, długoterminowy, zakup off-plan czy zamieszkanie na stałe.',
    step3Title: 'Wybór projektów',
    step3Desc: 'Przygotowujemy selekcję sprawdzonych projektów najlepiej dopasowanych do Twojego profilu i celu.',
    step4Title: 'Kontakt z deweloperem',
    step4Desc: 'Łączymy Cię bezpośrednio z działami sprzedaży deweloperów, abyś od początku trafił do kompetentnych osób decyzyjnych.',
    step5Title: 'Wsparcie w procesie zakupu',
    step5Desc: 'Towarzyszymy Ci w procesie zakupu, pomagając przejść przez formalności i bezpiecznie sfinalizować transakcję.',
    founderLabel: 'Założyciel',
    founderName: 'Cyprian Kwapisiewicz',
    founderText1: 'Założycielem projektu jest Cyprian Kwapisiewicz — pasjonat Tajlandii oraz specjalista rynku nieruchomości na rynku tajskim, działający bezpośrednio na miejscu.',
    founderText2: 'Od lat związany z rynkiem nieruchomości i inwestycjami. Doświadczenie zdobywał przez wiele lat w Londynie, na jednym z najbardziej wymagających i konkurencyjnych rynków nieruchomości w Europie, a następnie przeniósł swoją działalność do Azji Południowo-Wschodniej.',
    founderText3: 'Obecnie osobiście weryfikuje projekty deweloperskie w Tajlandii, rozmawia z działami sprzedaży deweloperów oraz analizuje lokalizacje pod kątem wynajmu, zakupu off-plan oraz długoterminowego potencjału inwestycyjnego.',
    founderText4: 'Jego celem jest dostarczanie rzetelnej, praktycznej wiedzy o rynku nieruchomości w Tajlandii, pomoc w podejmowaniu świadomych decyzji inwestycyjnych oraz łączenie klientów bezpośrednio z deweloperami, bez pobierania prowizji od kupujących.',
    contactLabel: 'Kontakt',
    contactTitle: 'Zacznij swoją podróż',
    contactTitleHighlight: 'do raju',
    contactSubtitle: 'Nie sprzedajemy tylko nieruchomości. Pomagamy spełniać marzenia o życiu w tropikach. Zostaw kontakt – nasi eksperci oddzwonią z propozycjami skrojonymi pod Twój styl życia.',
    individualConsultation: 'Indywidualna Konsultacja',
    individualConsultationDesc: 'Opowiedz nam o swoich oczekiwaniach, a my znajdziemy idealne miejsce dla Ciebie.',
    legalSecurity: 'Bezpieczeństwo Prawne',
    legalSecurityDesc: 'Przeprowadzimy Cię bezpiecznie przez zawiłości tajskiego prawa własności.',
    projectsHeroLabel: 'Ekskluzywna Oferta',
    projectsHeroTitle: 'Odkryj Nasze',
    projects: 'Projekty',
    projectsHeroSubtitle: 'Starannie wyselekcjonowane nieruchomości w najbardziej pożądanych lokalizacjach Tajlandii.',
    filterLabel: 'Filtruj:',
    filterAll: 'Wszystkie',
    filterOpen: 'Otwarte',
    filterWon: 'Wygrane',
    filterAbandoned: 'Porzucone',
    featured: 'Wyróżnione',
    contactHeroLabel: 'Jesteśmy do Twojej dyspozycji',
    contactHeroTitle: 'Skontaktuj się',
    contactHeroSubtitle: 'Rozpocznij swoją inwestycyjną podróż z zespołem ekspertów, którzy znają Tajlandię od podszewki.',
    investmentsHeroLabel: 'Globalne Możliwości',
    investmentsHeroTitle: 'Twoja Brama do',
    investmentsHeroSubtitle: 'Stabilny wzrost gospodarczy, kwitnąca turystyka i bezpieczne ramy prawne czynią Tajlandię jednym z najbardziej atrakcyjnych rynków inwestycyjnych na świecie.',
  },
  en: {
    heroTitle: 'Find your',
    heroTitleHighlight: 'dream',
    heroTitleEnd: 'apartment in Thailand',
    heroSubtitle: 'Invest in luxury properties for sale',
    heroSubtitleLine2: 'in paradise locations',
    whatsappButton: 'WhatsApp: +44 7841 934986',
    noCommission: 'No buyer commission · Contracts and sales are handled exclusively by the developer',
    specialistExperience: 'Specialists with experience',
    security100: '100% security',
    thousandsClients: 'Thousands of satisfied clients',
    aboutLabel: 'Who we are',
    aboutTitle: 'Overseas Real Estate Agents in Thailand',
    aboutText1: 'We are Overseas Agents in the Thai real estate market, operating directly on-site – in Phuket and other regions of the country.',
    aboutText2: 'We personally check projects, talk to developer sales departments, analyze locations, standards and investment potential to select the best options worth investors\' attention – both for short-term and long-term rental, as well as off-plan purchases with resale in mind after construction completion.',
    aboutText3: 'We present developer offers and help in choosing the right project and purchase process, while contracts and sales are handled exclusively by the developer.',
    aboutText4: 'We show what to really pay attention to when buying property in Asia: what documents are required, what forms of ownership are safe, what to avoid, and how the purchase process looks step by step.',
    whyUsTitle: 'Why us?',
    whyUs1: 'We operate on-site in Thailand.',
    whyUs2: 'We know local realities, prices and risks.',
    whyUs3: 'No commission for the buyer.',
    whyUs4: 'Direct contact with developers.',
    whyUs5: 'Project selection – we don\'t offer everything on the market.',
    forWhomTitle: 'Who are these investments for?',
    forWhom1: 'Investors seeking passive income.',
    forWhom2: 'People wanting to buy property in Asia.',
    forWhom3: 'Digital nomads.',
    forWhom4: 'People planning relocation.',
    noCommissionTitle: 'We do not charge any commission from the buyer.',
    noCommissionText: 'Talking to us costs you nothing, and can save time and money as well as protect you from costly mistakes, providing reliable knowledge about the local real estate market in Thailand.',
    offersLabel: 'Our Offers',
    exclusiveTitle: 'Exclusive',
    exclusiveHighlight: 'Investments',
    exclusiveSubtitle: 'Carefully selected properties with the highest potential for value growth and return on investment.',
    priceFrom: 'Price from',
    completion: 'Completion',
    seeFullOffer: 'See Full Offer',
    seeAllProjects: 'See All Projects',
    processTitle: 'How cooperation works – step by step',
    processSubtitle: 'The process of working with us in 5 steps',
    step1Title: 'Call / WhatsApp',
    step1Desc: 'We talk by phone or WhatsApp to understand your needs, budget and expectations.',
    step2Title: 'Understanding investment goals',
    step2Desc: 'We determine whether the goal is short-term rental, long-term rental, off-plan purchase or permanent residence.',
    step3Title: 'Project selection',
    step3Desc: 'We prepare a selection of verified projects best suited to your profile and goal.',
    step4Title: 'Contact with developer',
    step4Desc: 'We connect you directly with developer sales departments so you reach competent decision-makers from the start.',
    step5Title: 'Support in the purchase process',
    step5Desc: 'We accompany you in the purchase process, helping you go through formalities and safely finalize the transaction.',
    founderLabel: 'Founder',
    founderName: 'Cyprian Kwapisiewicz',
    founderText1: 'The founder of the project is Cyprian Kwapisiewicz — a Thailand enthusiast and real estate market specialist in the Thai market, operating directly on-site.',
    founderText2: 'For years associated with real estate and investments. He gained experience over many years in London, one of the most demanding and competitive real estate markets in Europe, and then moved his business to Southeast Asia.',
    founderText3: 'Currently, he personally verifies developer projects in Thailand, talks to developer sales departments and analyzes locations in terms of rental, off-plan purchase and long-term investment potential.',
    founderText4: 'His goal is to provide reliable, practical knowledge about the real estate market in Thailand, help in making informed investment decisions and connecting clients directly with developers, without charging commissions from buyers.',
    contactLabel: 'Contact',
    contactTitle: 'Start your journey',
    contactTitleHighlight: 'to paradise',
    contactSubtitle: 'We don\'t just sell properties. We help fulfill dreams of living in the tropics. Leave your contact – our experts will call back with proposals tailored to your lifestyle.',
    individualConsultation: 'Individual Consultation',
    individualConsultationDesc: 'Tell us about your expectations, and we will find the perfect place for you.',
    legalSecurity: 'Legal Security',
    legalSecurityDesc: 'We will safely guide you through the complexities of Thai property law.',
    projectsHeroLabel: 'Exclusive Offer',
    projectsHeroTitle: 'Discover Our',
    projects: 'Projects',
    projectsHeroSubtitle: 'Carefully selected properties in the most desirable locations in Thailand.',
    filterLabel: 'Filter:',
    filterAll: 'All',
    filterOpen: 'Open',
    filterWon: 'Won',
    filterAbandoned: 'Abandoned',
    featured: 'Featured',
    contactHeroLabel: 'We are at your service',
    contactHeroTitle: 'Contact us',
    contactHeroSubtitle: 'Start your investment journey with a team of experts who know Thailand inside out.',
    investmentsHeroLabel: 'Global Opportunities',
    investmentsHeroTitle: 'Your Gateway to',
    investmentsHeroSubtitle: 'Stable economic growth, thriving tourism and secure legal frameworks make Thailand one of the most attractive investment markets in the world.',
  },
  es: {
    heroTitle: 'Encuentra tu',
    heroTitleHighlight: 'sueño',
    heroTitleEnd: 'apartamento en Tailandia',
    heroSubtitle: 'Invierte en propiedades de lujo en venta',
    heroSubtitleLine2: 'en ubicaciones paradisíacas',
    whatsappButton: 'WhatsApp: +44 7841 934986',
    noCommission: 'Sin comisión para el comprador · Los contratos y ventas los maneja exclusivamente el desarrollador',
    specialistExperience: 'Especialistas con experiencia',
    security100: '100% seguridad',
    thousandsClients: 'Miles de clientes satisfechos',
    aboutLabel: 'Quiénes somos',
    aboutTitle: 'Agentes Inmobiliarios Overseas en Tailandia',
    aboutText1: 'Somos Agentes Overseas en el mercado inmobiliario tailandés, operando directamente en el lugar – en Phuket y otras regiones del país.',
    aboutText2: 'Verificamos proyectos personalmente, hablamos con los departamentos de ventas de desarrolladores, analizamos ubicaciones, estándares y potencial de inversión para seleccionar las mejores opciones que merecen la atención de los inversores – tanto para alquiler a corto y largo plazo, como para compra off-plan con reventa en mente después de la finalización de la construcción.',
    aboutText3: 'Presentamos ofertas de desarrolladores y ayudamos en la elección del proyecto adecuado y el proceso de compra, mientras que los contratos y ventas los maneja exclusivamente el desarrollador.',
    aboutText4: 'Mostramos a qué prestar realmente atención al comprar propiedades en Asia: qué documentos se requieren, qué formas de propiedad son seguras, qué evitar y cómo se ve el proceso de compra paso a paso.',
    whyUsTitle: '¿Por qué nosotros?',
    whyUs1: 'Operamos en el lugar en Tailandia.',
    whyUs2: 'Conocemos las realidades locales, precios y riesgos.',
    whyUs3: 'Sin comisión para el comprador.',
    whyUs4: 'Contacto directo con desarrolladores.',
    whyUs5: 'Selección de proyectos – no ofrecemos todo lo que hay en el mercado.',
    forWhomTitle: '¿Para quién son estas inversiones?',
    forWhom1: 'Inversores que buscan ingresos pasivos.',
    forWhom2: 'Personas que quieren comprar propiedades en Asia.',
    forWhom3: 'Nómadas digitales.',
    forWhom4: 'Personas que planean reubicarse.',
    noCommissionTitle: 'No cobramos ninguna comisión al comprador.',
    noCommissionText: 'Hablar con nosotros no te cuesta nada, y puede ahorrarte tiempo y dinero además de protegerte de errores costosos, proporcionando conocimiento confiable sobre el mercado inmobiliario local en Tailandia.',
    offersLabel: 'Nuestras Ofertas',
    exclusiveTitle: 'Inversiones',
    exclusiveHighlight: 'Exclusivas',
    exclusiveSubtitle: 'Propiedades cuidadosamente seleccionadas con el mayor potencial de crecimiento de valor y retorno de inversión.',
    priceFrom: 'Precio desde',
    completion: 'Finalización',
    seeFullOffer: 'Ver Oferta Completa',
    seeAllProjects: 'Ver Todos los Proyectos',
    processTitle: 'Cómo funciona la cooperación – paso a paso',
    processSubtitle: 'El proceso de trabajar con nosotros en 5 pasos',
    step1Title: 'Llamada / WhatsApp',
    step1Desc: 'Hablamos por teléfono o WhatsApp para entender tus necesidades, presupuesto y expectativas.',
    step2Title: 'Entender los objetivos de inversión',
    step2Desc: 'Determinamos si el objetivo es alquiler a corto plazo, alquiler a largo plazo, compra off-plan o residencia permanente.',
    step3Title: 'Selección de proyectos',
    step3Desc: 'Preparamos una selección de proyectos verificados mejor adaptados a tu perfil y objetivo.',
    step4Title: 'Contacto con desarrollador',
    step4Desc: 'Te conectamos directamente con los departamentos de ventas de desarrolladores para que llegues a tomadores de decisiones competentes desde el principio.',
    step5Title: 'Apoyo en el proceso de compra',
    step5Desc: 'Te acompañamos en el proceso de compra, ayudándote a pasar por las formalidades y finalizar la transacción de manera segura.',
    founderLabel: 'Fundador',
    founderName: 'Cyprian Kwapisiewicz',
    founderText1: 'El fundador del proyecto es Cyprian Kwapisiewicz — un entusiasta de Tailandia y especialista del mercado inmobiliario en el mercado tailandés, operando directamente en el lugar.',
    founderText2: 'Durante años asociado con bienes raíces e inversiones. Ganó experiencia durante muchos años en Londres, uno de los mercados inmobiliarios más exigentes y competitivos de Europa, y luego trasladó su negocio al Sudeste Asiático.',
    founderText3: 'Actualmente, verifica personalmente proyectos de desarrolladores en Tailandia, habla con los departamentos de ventas de desarrolladores y analiza ubicaciones en términos de alquiler, compra off-plan y potencial de inversión a largo plazo.',
    founderText4: 'Su objetivo es proporcionar conocimiento confiable y práctico sobre el mercado inmobiliario en Tailandia, ayudar en la toma de decisiones de inversión informadas y conectar clientes directamente con desarrolladores, sin cobrar comisiones a los compradores.',
    contactLabel: 'Contacto',
    contactTitle: 'Comienza tu viaje',
    contactTitleHighlight: 'al paraíso',
    contactSubtitle: 'No solo vendemos propiedades. Ayudamos a cumplir sueños de vivir en los trópicos. Deja tu contacto – nuestros expertos te llamarán con propuestas adaptadas a tu estilo de vida.',
    individualConsultation: 'Consulta Individual',
    individualConsultationDesc: 'Cuéntanos sobre tus expectativas, y encontraremos el lugar perfecto para ti.',
    legalSecurity: 'Seguridad Legal',
    legalSecurityDesc: 'Ley de propiedad transparente para extranjeros (Freehold) en condominios.',
    projectsHeroLabel: 'Oferta Exclusiva',
    projectsHeroTitle: 'Descubre Nuestros',
    projects: 'Proyectos',
    projectsHeroSubtitle: 'Propiedades cuidadosamente seleccionadas en las ubicaciones más deseables de Tailandia.',
    filterLabel: 'Filtrar:',
    filterAll: 'Todo',
    filterOpen: 'Abierto',
    filterWon: 'Ganado',
    filterAbandoned: 'Abandonado',
    featured: 'Destacada',
    contactHeroLabel: 'Estamos a tu servicio',
    contactHeroTitle: 'Contáctanos',
    contactHeroSubtitle: 'Comienza tu viaje de inversión con un equipo de expertos que conocen Tailandia de adentro hacia afuera.',
    investmentsHeroLabel: 'Oportunidades Globales',
    investmentsHeroTitle: 'Tu Puerta de Entrada a',
    investmentsHeroSubtitle: 'Crecimiento económico estable, turismo próspero y marcos legales seguros hacen de Tailandia uno de los mercados de inversión más atractivos del mundo.',
  },
  ru: {
    heroTitle: 'Найдите свою',
    heroTitleHighlight: 'мечту',
    heroTitleEnd: 'квартиру в Таиланде',
    heroSubtitle: 'Инвестируйте в роскошную недвижимость на продажу',
    heroSubtitleLine2: 'в райских местах',
    whatsappButton: 'WhatsApp: +44 7841 934986',
    noCommission: 'Без комиссии для покупателя · Договоры и продажи обрабатываются исключительно застройщиком',
    specialistExperience: 'Специалисты с опытом',
    security100: '100% безопасность',
    thousandsClients: 'Тысячи довольных клиентов',
    aboutLabel: 'Кто мы',
    aboutTitle: 'Зарубежные агенты по недвижимости в Таиланде',
    aboutText1: 'Мы зарубежные агенты на рынке недвижимости Таиланда, работающие непосредственно на месте – на Пхукете и в других регионах страны.',
    aboutText2: 'Мы лично проверяем проекты, разговариваем с отделами продаж застройщиков, анализируем локации, стандарты и инвестиционный потенциал, чтобы выбрать лучшие варианты, достойные внимания инвесторов – как для краткосрочной и долгосрочной аренды, так и для покупки off-plan с перепродажей после завершения строительства.',
    aboutText3: 'Мы представляем предложения застройщиков и помогаем в выборе подходящего проекта и процессе покупки, в то время как договоры и продажи обрабатываются исключительно застройщиком.',
    aboutText4: 'Мы показываем, на что действительно обратить внимание при покупке недвижимости в Азии: какие документы требуются, какие формы собственности безопасны, чего избегать и как выглядит процесс покупки шаг за шагом.',
    whyUsTitle: 'Почему мы?',
    whyUs1: 'Мы работаем на месте в Таиланде.',
    whyUs2: 'Мы знаем местные реалии, цены и риски.',
    whyUs3: 'Без комиссии для покупателя.',
    whyUs4: 'Прямой контакт с застройщиками.',
    whyUs5: 'Отбор проектов – мы не предлагаем все на рынке.',
    forWhomTitle: 'Для кого эти инвестиции?',
    forWhom1: 'Инвесторы, ищущие пассивный доход.',
    forWhom2: 'Люди, желающие купить недвижимость в Азии.',
    forWhom3: 'Цифровые кочевники.',
    forWhom4: 'Люди, планирующие переезд.',
    noCommissionTitle: 'Мы не взимаем комиссию с покупателя.',
    noCommissionText: 'Разговор с нами ничего вам не стоит и может сэкономить время и деньги, а также защитить от дорогостоящих ошибок, предоставляя надежные знания о местном рынке недвижимости в Таиланде.',
    offersLabel: 'Наши предложения',
    exclusiveTitle: 'Эксклюзивные',
    exclusiveHighlight: 'Инвестиции',
    exclusiveSubtitle: 'Тщательно отобранная недвижимость с наибольшим потенциалом роста стоимости и возврата инвестиций.',
    priceFrom: 'Цена от',
    completion: 'Завершение',
    seeFullOffer: 'Посмотреть полное предложение',
    seeAllProjects: 'Посмотреть все проекты',
    processTitle: 'Как выглядит сотрудничество – шаг за шагом',
    processSubtitle: 'Процесс работы с нами в 5 шагов',
    step1Title: 'Звонок / WhatsApp',
    step1Desc: 'Мы говорим по телефону или WhatsApp, чтобы понять ваши потребности, бюджет и ожидания.',
    step2Title: 'Понимание целей инвестиций',
    step2Desc: 'Мы определяем, является ли целью краткосрочная аренда, долгосрочная аренда, покупка off-plan или постоянное проживание.',
    step3Title: 'Выбор проектов',
    step3Desc: 'Мы готовим подборку проверенных проектов, наиболее подходящих вашему профилю и цели.',
    step4Title: 'Контакт с застройщиком',
    step4Desc: 'Мы связываем вас напрямую с отделами продаж застройщиков, чтобы вы с самого начала попали к компетентным лицам, принимающим решения.',
    step5Title: 'Поддержка в процессе покупки',
    step5Desc: 'Мы сопровождаем вас в процессе покупки, помогая пройти через формальности и безопасно завершить сделку.',
    founderLabel: 'Основатель',
    founderName: 'Циприан Кваписевич',
    founderText1: 'Основателем проекта является Циприан Кваписевич — энтузиаст Таиланда и специалист рынка недвижимости на тайском рынке, работающий непосредственно на месте.',
    founderText2: 'Многие годы связан с недвижимостью и инвестициями. Он приобрел опыт в течение многих лет в Лондоне, одном из самых требовательных и конкурентных рынков недвижимости в Европе, а затем перенес свой бизнес в Юго-Восточную Азию.',
    founderText3: 'В настоящее время он лично проверяет проекты застройщиков в Таиланде, разговаривает с отделами продаж застройщиков и анализирует локации с точки зрения аренды, покупки off-plan и долгосрочного инвестиционного потенциала.',
    founderText4: 'Его цель — предоставить надежные, практические знания о рынке недвижимости в Таиланде, помочь в принятии обоснованных инвестиционных решений и связать клиентов напрямую с застройщиками, не взимая комиссию с покупателей.',
    contactLabel: 'Контакты',
    contactTitle: 'Начните свое путешествие',
    contactTitleHighlight: 'в рай',
    contactSubtitle: 'Мы не просто продаем недвижимость. Мы помогаем воплощать мечты о жизни в тропиках. Оставьте контакт – наши эксперты перезвонят с предложениями, адаптированными под ваш образ жизни.',
    individualConsultation: 'Индивидуальная консультация',
    individualConsultationDesc: 'Расскажите нам о своих ожиданиях, и мы найдем идеальное место для вас.',
    legalSecurity: 'Правовая безопасность',
    legalSecurityDesc: 'Прозрачное право собственности для иностранцев (Freehold) в кондоминиумах.',
    projectsHeroLabel: 'Эксклюзивное предложение',
    projectsHeroTitle: 'Откройте для себя наши',
    projects: 'Проекты',
    projectsHeroSubtitle: 'Тщательно отобранная недвижимость в самых желанных локациях Таиланда.',
    filterLabel: 'Фильтр:',
    filterAll: 'Все',
    filterOpen: 'Открыто',
    filterWon: 'Выиграно',
    filterAbandoned: 'Заброшено',
    featured: 'Рекомендуемое',
    contactHeroLabel: 'Мы к вашим услугам',
    contactHeroTitle: 'Свяжитесь с нами',
    contactHeroSubtitle: 'Начните свое инвестиционное путешествие с командой экспертов, которые знают Таиланд изнутри.',
    investmentsHeroLabel: 'Глобальные возможности',
    investmentsHeroTitle: 'Ваш путь к',
    investmentsHeroSubtitle: 'Стабильный экономический рост, процветающий туризм и безопасные правовые рамки делают Таиланд одним из самых привлекательных рынков инвестиций в мире.',
  }
}

// All content keys organized by page
const CONTENT_KEYS = [
  // Home Page (/)
  { key: 'heroTitle', label: 'Título Principal', page: '/', group: 'Hero', description: 'Primera parte del título principal' },
  { key: 'heroTitleHighlight', label: 'Título Principal (Resaltado)', page: '/', group: 'Hero', description: 'Parte resaltada del título' },
  { key: 'heroTitleEnd', label: 'Título Principal (Final)', page: '/', group: 'Hero', description: 'Final del título principal' },
  { key: 'heroSubtitle', label: 'Subtítulo Principal', page: '/', group: 'Hero', description: 'Primera línea del subtítulo' },
  { key: 'heroSubtitleLine2', label: 'Subtítulo Principal (Línea 2)', page: '/', group: 'Hero', description: 'Segunda línea del subtítulo' },
  { key: 'whatsappButton', label: 'Botón WhatsApp', page: '/', group: 'Hero', description: 'Texto del botón de WhatsApp' },
  { key: 'noCommission', label: 'Texto Sin Comisión', page: '/', group: 'Hero', description: 'Texto sobre no comisión para el comprador' },
  { key: 'specialistExperience', label: 'Especialistas con Experiencia', page: '/', group: 'Hero', description: 'Texto de la primera característica' },
  { key: 'security100', label: '100% Seguridad', page: '/', group: 'Hero', description: 'Texto de la segunda característica' },
  { key: 'thousandsClients', label: 'Miles de Clientes', page: '/', group: 'Hero', description: 'Texto de la tercera característica' },
  
  { key: 'aboutLabel', label: 'Etiqueta Sección Sobre Nosotros', page: '/', group: 'Sobre Nosotros', description: 'Etiqueta pequeña arriba del título' },
  { key: 'aboutTitle', label: 'Título Sección Sobre Nosotros', page: '/', group: 'Sobre Nosotros', description: 'Título principal de la sección' },
  { key: 'aboutText1', label: 'Texto Sobre Nosotros 1', page: '/', group: 'Sobre Nosotros', description: 'Primer párrafo' },
  { key: 'aboutText2', label: 'Texto Sobre Nosotros 2', page: '/', group: 'Sobre Nosotros', description: 'Segundo párrafo' },
  { key: 'aboutText3', label: 'Texto Sobre Nosotros 3', page: '/', group: 'Sobre Nosotros', description: 'Tercer párrafo' },
  { key: 'aboutText4', label: 'Texto Sobre Nosotros 4', page: '/', group: 'Sobre Nosotros', description: 'Cuarto párrafo' },
  
  { key: 'whyUsTitle', label: 'Título Por Qué Nosotros', page: '/', group: 'Sobre Nosotros', description: 'Título de la sección' },
  { key: 'whyUs1', label: 'Razón 1', page: '/', group: 'Sobre Nosotros', description: 'Primera razón' },
  { key: 'whyUs2', label: 'Razón 2', page: '/', group: 'Sobre Nosotros', description: 'Segunda razón' },
  { key: 'whyUs3', label: 'Razón 3', page: '/', group: 'Sobre Nosotros', description: 'Tercera razón' },
  { key: 'whyUs4', label: 'Razón 4', page: '/', group: 'Sobre Nosotros', description: 'Cuarta razón' },
  { key: 'whyUs5', label: 'Razón 5', page: '/', group: 'Sobre Nosotros', description: 'Quinta razón' },
  
  { key: 'forWhomTitle', label: 'Título Para Quién', page: '/', group: 'Sobre Nosotros', description: 'Título de la sección' },
  { key: 'forWhom1', label: 'Para Quién 1', page: '/', group: 'Sobre Nosotros', description: 'Primer punto' },
  { key: 'forWhom2', label: 'Para Quién 2', page: '/', group: 'Sobre Nosotros', description: 'Segundo punto' },
  { key: 'forWhom3', label: 'Para Quién 3', page: '/', group: 'Sobre Nosotros', description: 'Tercer punto' },
  { key: 'forWhom4', label: 'Para Quién 4', page: '/', group: 'Sobre Nosotros', description: 'Cuarto punto' },
  
  { key: 'noCommissionTitle', label: 'Título Sin Comisión', page: '/', group: 'Sobre Nosotros', description: 'Título de la sección sin comisión' },
  { key: 'noCommissionText', label: 'Texto Sin Comisión', page: '/', group: 'Sobre Nosotros', description: 'Descripción de la sección sin comisión' },
  
  { key: 'offersLabel', label: 'Etiqueta Ofertas', page: '/', group: 'Ofertas', description: 'Etiqueta pequeña arriba del título' },
  { key: 'exclusiveTitle', label: 'Título Ofertas Exclusivas', page: '/', group: 'Ofertas', description: 'Primera parte del título' },
  { key: 'exclusiveHighlight', label: 'Título Ofertas (Resaltado)', page: '/', group: 'Ofertas', description: 'Parte resaltada del título' },
  { key: 'exclusiveSubtitle', label: 'Subtítulo Ofertas', page: '/', group: 'Ofertas', description: 'Subtítulo de la sección' },
  { key: 'priceFrom', label: 'Precio Desde', page: '/', group: 'Ofertas', description: 'Etiqueta "Precio desde" en las ofertas' },
  { key: 'completion', label: 'Finalización', page: '/', group: 'Ofertas', description: 'Etiqueta "Finalización" en las ofertas' },
  { key: 'seeFullOffer', label: 'Ver Oferta Completa', page: '/', group: 'Ofertas', description: 'Texto del botón ver oferta completa' },
  { key: 'seeAllProjects', label: 'Ver Todos los Proyectos', page: '/', group: 'Ofertas', description: 'Texto del botón ver todos los proyectos' },
  
  { key: 'processTitle', label: 'Título Proceso', page: '/', group: 'Proceso', description: 'Título principal' },
  { key: 'processSubtitle', label: 'Subtítulo Proceso', page: '/', group: 'Proceso', description: 'Subtítulo' },
  { key: 'step1Title', label: 'Paso 1 - Título', page: '/', group: 'Proceso', description: 'Título del primer paso' },
  { key: 'step1Desc', label: 'Paso 1 - Descripción', page: '/', group: 'Proceso', description: 'Descripción del primer paso' },
  { key: 'step2Title', label: 'Paso 2 - Título', page: '/', group: 'Proceso', description: 'Título del segundo paso' },
  { key: 'step2Desc', label: 'Paso 2 - Descripción', page: '/', group: 'Proceso', description: 'Descripción del segundo paso' },
  { key: 'step3Title', label: 'Paso 3 - Título', page: '/', group: 'Proceso', description: 'Título del tercer paso' },
  { key: 'step3Desc', label: 'Paso 3 - Descripción', page: '/', group: 'Proceso', description: 'Descripción del tercer paso' },
  { key: 'step4Title', label: 'Paso 4 - Título', page: '/', group: 'Proceso', description: 'Título del cuarto paso' },
  { key: 'step4Desc', label: 'Paso 4 - Descripción', page: '/', group: 'Proceso', description: 'Descripción del cuarto paso' },
  { key: 'step5Title', label: 'Paso 5 - Título', page: '/', group: 'Proceso', description: 'Título del quinto paso' },
  { key: 'step5Desc', label: 'Paso 5 - Descripción', page: '/', group: 'Proceso', description: 'Descripción del quinto paso' },
  
  { key: 'founderLabel', label: 'Etiqueta Fundador', page: '/', group: 'Fundador', description: 'Etiqueta pequeña arriba del nombre' },
  { key: 'founderName', label: 'Nombre del Fundador', page: '/', group: 'Fundador', description: 'Nombre completo del fundador' },
  { key: 'founderText1', label: 'Texto Fundador 1', page: '/', group: 'Fundador', description: 'Primer párrafo sobre el fundador' },
  { key: 'founderText2', label: 'Texto Fundador 2', page: '/', group: 'Fundador', description: 'Segundo párrafo sobre el fundador' },
  { key: 'founderText3', label: 'Texto Fundador 3', page: '/', group: 'Fundador', description: 'Tercer párrafo sobre el fundador' },
  { key: 'founderText4', label: 'Texto Fundador 4', page: '/', group: 'Fundador', description: 'Cuarto párrafo sobre el fundador' },
  
  { key: 'contactLabel', label: 'Etiqueta Contacto', page: '/', group: 'Contacto', description: 'Etiqueta pequeña arriba del título' },
  { key: 'contactTitle', label: 'Título Contacto', page: '/', group: 'Contacto', description: 'Primera parte del título' },
  { key: 'contactTitleHighlight', label: 'Título Contacto (Resaltado)', page: '/', group: 'Contacto', description: 'Parte resaltada del título' },
  { key: 'contactSubtitle', label: 'Subtítulo Contacto', page: '/', group: 'Contacto', description: 'Subtítulo de la sección' },
  { key: 'individualConsultation', label: 'Consulta Individual', page: '/', group: 'Contacto', description: 'Título de la primera tarjeta' },
  { key: 'individualConsultationDesc', label: 'Descripción Consulta Individual', page: '/', group: 'Contacto', description: 'Descripción de la primera tarjeta' },
  { key: 'legalSecurity', label: 'Seguridad Legal', page: '/', group: 'Contacto', description: 'Título de la segunda tarjeta' },
  { key: 'legalSecurityDesc', label: 'Descripción Seguridad Legal', page: '/', group: 'Contacto', description: 'Descripción de la segunda tarjeta' },
  
  // Projects Page (/projects, /projekty)
  { key: 'projectsHeroLabel', label: 'Etiqueta Hero Proyectos', page: '/projects', group: 'Hero', description: 'Etiqueta pequeña' },
  { key: 'projectsHeroTitle', label: 'Título Hero Proyectos', page: '/projects', group: 'Hero', description: 'Primera parte del título' },
  { key: 'projects', label: 'Palabra "Proyectos"', page: '/projects', group: 'Hero', description: 'Parte resaltada del título' },
  { key: 'projectsHeroSubtitle', label: 'Subtítulo Hero Proyectos', page: '/projects', group: 'Hero', description: 'Subtítulo de la sección hero' },
  { key: 'filterLabel', label: 'Etiqueta Filtro', page: '/projects', group: 'Filtros', description: 'Texto "Filtruj:" o "Filter:"' },
  { key: 'filterAll', label: 'Filtro: Todos', page: '/projects', group: 'Filtros', description: 'Opción "Todos" o "All"' },
  { key: 'filterOpen', label: 'Filtro: Abierto', page: '/projects', group: 'Filtros', description: 'Opción "Abierto" o "Open"' },
  { key: 'filterWon', label: 'Filtro: Ganado', page: '/projects', group: 'Filtros', description: 'Opción "Ganado" o "Won"' },
  { key: 'filterAbandoned', label: 'Filtro: Abandonado', page: '/projects', group: 'Filtros', description: 'Opción "Abandonado" o "Abandoned"' },
  { key: 'featured', label: 'Etiqueta "Destacada"', page: '/projects', group: 'General', description: 'Badge de oferta destacada' },
  
  // Contact Page (/contact, /kontakt)
  { key: 'contactHeroLabel', label: 'Etiqueta Hero Contacto', page: '/contact', group: 'Hero', description: 'Etiqueta pequeña' },
  { key: 'contactHeroTitle', label: 'Título Hero Contacto', page: '/contact', group: 'Hero', description: 'Título principal' },
  { key: 'contactHeroSubtitle', label: 'Subtítulo Hero Contacto', page: '/contact', group: 'Hero', description: 'Subtítulo' },
  
  // Investments Page (/investments, /inwestycje-w-tajlandii)
  { key: 'investmentsHeroLabel', label: 'Etiqueta Hero Inversiones', page: '/investments', group: 'Hero', description: 'Etiqueta pequeña' },
  { key: 'investmentsHeroTitle', label: 'Título Hero Inversiones', page: '/investments', group: 'Hero', description: 'Primera parte del título' },
  { key: 'investmentsHeroSubtitle', label: 'Subtítulo Hero Inversiones', page: '/investments', group: 'Hero', description: 'Subtítulo' },
]

// Pages will be translated dynamically using the t function
const PAGE_KEYS = {
  '/': 'pages.home',
  '/projects': 'pages.projects',
  '/contact': 'pages.contact',
  '/investments': 'pages.investments'
}

export default function ContentManagement() {
  const toast = useToast()
  const { t } = useLanguage()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedLanguage, setSelectedLanguage] = useState<string>('pl')
  const [activeLanguageTab, setActiveLanguageTab] = useState<string>('pl') // Tab activo para edición
  const [selectedPage, setSelectedPage] = useState<string>('/')
  const [selectedGroup, setSelectedGroup] = useState<string>('all')
  const [languages, setLanguages] = useState<Array<{ code: string; name: string; native_name?: string; flag_emoji: string }>>([])
  const [content, setContent] = useState<Record<string, CustomContent>>({})
  const [editingKey, setEditingKey] = useState<string | null>(null)
  const [editValue, setEditValue] = useState('')
  
  useEffect(() => {
    fetchLanguages()
  }, [])

  useEffect(() => {
    if (selectedLanguage) {
      fetchContent()
    }
  }, [selectedLanguage, selectedPage])

  // Reset group filter when page changes if current group doesn't exist in new page
  useEffect(() => {
    const pageGroups = Array.from(new Set(CONTENT_KEYS.filter(k => k.page === selectedPage).map(k => k.group)))
    if (selectedGroup !== 'all' && !pageGroups.includes(selectedGroup)) {
      setSelectedGroup('all')
    }
  }, [selectedPage])

  const fetchLanguages = async () => {
    try {
      const { data, error } = await supabase
        .from('site_languages')
        .select('code, name, native_name, flag_emoji')
        .eq('is_active', true)
        .order('is_default', { ascending: false })

      if (error) throw error
      setLanguages(data || [])
      if (data && data.length > 0) {
        const defaultLang = data.find((l: any) => l.code === 'pl') || data.find((l: any) => l.is_default) || data[0]
        if (!selectedLanguage) {
          setSelectedLanguage(defaultLang.code)
        }
        if (!activeLanguageTab) {
          setActiveLanguageTab(defaultLang.code)
        }
      }
    } catch (error: any) {
      console.error('Error fetching languages:', error)
      toast.error(`Error: ${error.message}`)
    }
  }

  const fetchContent = async () => {
    setLoading(true)
    try {
      // Fetch content for ALL languages for the selected page
      const { data, error } = await supabase
        .from('site_custom_content')
        .select('*')
        .eq('page_path', selectedPage)

      if (error) throw error

      // Organize content by content_key and language_code
      const contentMap: Record<string, CustomContent> = {}
      const translationsMap: Record<string, Record<string, string>> = {}
      
      data?.forEach((item: CustomContent) => {
        const normalizedLang = (item.language_code || '').trim().toLowerCase()
        const key = `${item.content_key}_${normalizedLang}`
        contentMap[key] = item
        
        // Build translations map for easy access
        if (!translationsMap[item.content_key]) {
          translationsMap[item.content_key] = {}
        }
        if (item.is_active) {
          translationsMap[item.content_key][normalizedLang] = item.content_value
        }
      })
      
      setContent(contentMap)
    } catch (error: any) {
      console.error('Error fetching content:', error)
      toast.error(`Error: ${error.message}`)
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async (contentKey: string) => {
    setSaving(true)
    try {
      const valueToSave = editValue.trim()
      
      if (!valueToSave) {
        toast.error(t('content_cannot_be_empty'))
        setSaving(false)
        return
      }

      // Use activeLanguageTab (the tab being edited) instead of selectedLanguage (the filter)
      const normalizedLangCode = activeLanguageTab.trim().toLowerCase()
      const contentKeyInfo = CONTENT_KEYS.find(k => k.key === contentKey)
      
      // Check if content exists for this key and language
      const existingKey = `${contentKey}_${normalizedLangCode}`
      const contentItem = content[existingKey]

      // Save the content for the active language
      if (contentItem?.id) {
        // Update existing
        const { error } = await supabase
          .from('site_custom_content')
          .update({
            content_value: valueToSave,
            language_code: normalizedLangCode,
            updated_at: new Date().toISOString()
          })
          .eq('id', contentItem.id)

        if (error) throw error
      } else {
        // Create new
        const { error } = await supabase
          .from('site_custom_content')
          .insert({
            content_key: contentKey,
            language_code: normalizedLangCode,
            content_value: valueToSave,
            is_active: true,
            page_path: contentKeyInfo?.page || selectedPage
          })

        if (error) throw error
      }

      // Automatically translate to all other languages
      const targetLanguages = languages
        .filter(lang => lang.code.toLowerCase() !== normalizedLangCode)
        .map(lang => lang.code.toLowerCase())

      if (targetLanguages.length > 0) {
        toast.info(`${t('translating_to')} ${targetLanguages.length} idioma(s)...`)
        
        // Translate to all target languages sequentially with delay to avoid rate limiting
        const results = []
        for (let i = 0; i < targetLanguages.length; i++) {
          const targetLang = targetLanguages[i]
          
          // Add delay between translations (except for the first one)
          if (i > 0) {
            await new Promise(resolve => setTimeout(resolve, 200)) // 200ms delay
          }
          
          try {
            console.log(`🔄 Translating "${valueToSave}" from ${normalizedLangCode} to ${targetLang}...`)
            
            // Add a small delay to avoid rate limiting
            await new Promise(resolve => setTimeout(resolve, 300))
            
            const translatedText = await translateText(valueToSave, normalizedLangCode, targetLang)
            
            console.log(`📥 Translation result for ${targetLang}:`, {
              original: valueToSave,
              translated: translatedText,
              isDifferent: translatedText.toLowerCase() !== valueToSave.toLowerCase(),
              isEmpty: !translatedText || !translatedText.trim()
            })
            
            // Validate translation - it should be different from original and not empty
            if (!translatedText || !translatedText.trim()) {
              console.warn(`⚠️ Translation for ${targetLang} is empty, skipping...`)
              results.push({ lang: targetLang, success: false, error: 'Empty translation' })
              continue
            }
            
            const finalText = translatedText.trim()
            
            // Warn if translation is the same as original (might indicate a failed translation)
            if (finalText.toLowerCase() === valueToSave.toLowerCase()) {
              console.warn(`⚠️ Translation for ${targetLang} is the same as original. This might indicate a failed translation.`)
              // Still save it, but mark it as potentially failed
              results.push({ lang: targetLang, success: true, warning: 'Translation same as original' })
            }
            
            // Check if content exists for this key and target language
            const targetKey = `${contentKey}_${targetLang}`
            const targetContentItem = content[targetKey]

            if (targetContentItem?.id) {
              // Update existing
              const { error } = await supabase
                .from('site_custom_content')
                .update({
                  content_value: finalText,
                  language_code: targetLang,
                  updated_at: new Date().toISOString()
                })
                .eq('id', targetContentItem.id)

              if (error) {
                console.error(`❌ Error updating translation for ${targetLang}:`, error)
                results.push({ lang: targetLang, success: false, error })
                continue
              }
              console.log(`✅ Updated translation for ${targetLang}: "${finalText}"`)
            } else {
              // Create new
              const { error } = await supabase
                .from('site_custom_content')
                .insert({
                  content_key: contentKey,
                  language_code: targetLang,
                  content_value: finalText,
                  is_active: true,
                  page_path: contentKeyInfo?.page || selectedPage
                })

              if (error) {
                console.error(`❌ Error creating translation for ${targetLang}:`, error)
                results.push({ lang: targetLang, success: false, error })
                continue
              }
              console.log(`✅ Created translation for ${targetLang}: "${finalText}"`)
            }

            results.push({ lang: targetLang, success: true })
          } catch (error: any) {
            console.error(`❌ Error translating to ${targetLang}:`, error)
            results.push({ lang: targetLang, success: false, error })
          }
        }

        const successful = results.filter(r => r.success && !r.warning).length
        const withWarnings = results.filter(r => r.success && r.warning).length
        const failed = results.filter(r => !r.success).length

        if (failed > 0 || withWarnings > 0) {
          console.warn(`Translation summary: ${successful} successful, ${withWarnings} with warnings, ${failed} failed`)
          if (withWarnings > 0) {
            toast.info(t('some_translations_warning'))
          }
          if (failed > 0) {
            toast.error(`${failed} ${t('translations_failed')}`)
          }
        }

        if (successful > 0) {
          toast.success(`${t('content_saved_translated')} ${successful} idioma(s)${withWarnings > 0 ? ` (${withWarnings} ${t('with_warnings')})` : ''}${failed > 0 ? ` (${failed} ${t('translations_failed')})` : ''}`)
        } else if (withWarnings > 0) {
          toast.info(t('some_translations_warning'))
        }
      } else {
        toast.success(`${t('content_saved')} ${languages.find(l => l.code.toLowerCase() === normalizedLangCode)?.name || normalizedLangCode}`)
      }

      await fetchContent()
      setEditingKey(null)
      setEditValue('')
    } catch (error: any) {
      console.error('Error saving content:', error)
      toast.error(`Error: ${error.message}`)
    } finally {
      setSaving(false)
    }
  }

  const toggleActive = async (contentKey: string, langCode?: string) => {
    try {
      const langToUse = (langCode || selectedLanguage).trim().toLowerCase()
      const existingKey = `${contentKey}_${langToUse}`
      const contentItem = content[existingKey]
      
      if (!contentItem?.id) {
        toast.error(t('must_save_first'))
        return
      }

      const { error } = await supabase
        .from('site_custom_content')
        .update({ is_active: !contentItem.is_active })
        .eq('id', contentItem.id)

      if (error) throw error
      await fetchContent()
      toast.success(`${t('status_updated')} ${languages.find(l => l.code.toLowerCase() === langToUse)?.name || langToUse}`)
    } catch (error: any) {
      console.error('Error toggling active:', error)
      toast.error(`Error: ${error.message}`)
    }
  }

  const startEditing = (contentKey: string) => {
    // Get value for the active language tab
    const normalizedLangCode = activeLanguageTab.trim().toLowerCase()
    const existingKey = `${contentKey}_${normalizedLangCode}`
    const contentItem = content[existingKey]
    
    // Get default value for the active language tab
    const defaultValue = DEFAULT_TRANSLATIONS[normalizedLangCode]?.[contentKey] || ''
    
    // Use custom content if active, otherwise use default
    const valueToShow = contentItem?.is_active && contentItem.content_value 
      ? contentItem.content_value 
      : defaultValue
    
    setEditValue(valueToShow)
    setEditingKey(contentKey)
  }

  const cancelEditing = () => {
    setEditingKey(null)
    setEditValue('')
  }

  const getCurrentValue = (contentKey: string, langCode?: string): string => {
    // Use provided langCode or fallback to selectedLanguage for display
    const langToUse = (langCode || selectedLanguage).trim().toLowerCase()
    const existingKey = `${contentKey}_${langToUse}`
    const contentItem = content[existingKey]
    
    if (contentItem?.is_active && contentItem.content_value) {
      return contentItem.content_value
    }
    return DEFAULT_TRANSLATIONS[langToUse]?.[contentKey] || 'Sin valor por defecto'
  }

  const filteredKeys = CONTENT_KEYS.filter(key => {
    const matchesPage = key.page === selectedPage
    const matchesSearch = key.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         key.key.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         getCurrentValue(key.key).toLowerCase().includes(searchTerm.toLowerCase())
    const matchesGroup = selectedGroup === 'all' || key.group === selectedGroup
    return matchesPage && matchesSearch && matchesGroup
  })

  // Get groups only for the selected page
  const groups = ['all', ...Array.from(new Set(CONTENT_KEYS.filter(k => k.page === selectedPage).map(k => k.group)))]
  
  // Reset group filter when page changes if current group doesn't exist in new page
  useEffect(() => {
    const pageGroups = Array.from(new Set(CONTENT_KEYS.filter(k => k.page === selectedPage).map(k => k.group)))
    if (selectedGroup !== 'all' && !pageGroups.includes(selectedGroup)) {
      setSelectedGroup('all')
    }
  }, [selectedPage, selectedGroup])

  if (loading) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-center py-12">
          <RefreshCw className="h-8 w-8 text-blue-600 animate-spin" />
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <Type className="h-5 w-5 text-blue-600" />
              {t('content_management')}
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              {t('content_management_desc')}
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">{t('page')}</label>
            <select
              value={selectedPage}
              onChange={(e) => {
                setSelectedPage(e.target.value)
                setSelectedGroup('all')
              }}
              className="w-full border border-gray-300 rounded-md px-3 py-2"
            >
              {Object.entries(PAGE_KEYS).map(([path, key]) => {
                return (
                  <option key={path} value={path}>
                    {t(key)}
                  </option>
                )
              })}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">{t('language_filter')}</label>
            <select
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2"
            >
              {languages.map(lang => (
                <option key={lang.code} value={lang.code}>
                  {lang.flag_emoji} {lang.name}
                </option>
              ))}
            </select>
            <p className="text-xs text-gray-500 mt-1">{t('language_filter_desc')}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">{t('group')}</label>
            <select
              value={selectedGroup}
              onChange={(e) => setSelectedGroup(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2"
            >
              {groups.map(group => (
                <option key={group} value={group}>
                  {group === 'all' ? t('all_groups') : group}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">{t('search')}</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={t('search_content')}
                className="w-full border border-gray-300 rounded-md pl-10 pr-3 py-2"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Content List */}
      <div className="space-y-4">
        {filteredKeys.map(contentKey => {
          // Check if content is active for the selected language (filter)
          const normalizedFilterLang = selectedLanguage.trim().toLowerCase()
          const filterKey = `${contentKey.key}_${normalizedFilterLang}`
          const contentItem = content[filterKey]
          const isActive = contentItem?.is_active || false
          const isEditing = editingKey === contentKey.key

          return (
            <div key={contentKey.key} className="bg-white rounded-lg border border-gray-200 p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded">
                      {contentKey.group}
                    </span>
                    <span className="text-xs text-gray-400">{contentKey.key}</span>
                    {isActive && (
                      <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded flex items-center gap-1">
                        <CheckCircle className="h-3 w-3" />
                        {t('active')}
                      </span>
                    )}
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1">{contentKey.label}</h3>
                  {contentKey.description && (
                    <p className="text-xs text-gray-500 mb-2">{contentKey.description}</p>
                  )}
                  {isEditing ? (
                    <div className="mt-3 space-y-3">
                      {/* Language Tabs for Editing */}
                      {languages.length > 0 && (
                        <div className="border-b border-gray-200">
                          <div className="flex gap-2 overflow-x-auto">
                            {languages.map(lang => {
                              const langCode = lang.code.toLowerCase()
                              const isActive = activeLanguageTab.toLowerCase() === langCode
                              const hasCustomContent = content[`${contentKey.key}_${langCode}`]?.is_active
                              
                              return (
                                <button
                                  key={lang.code}
                                  type="button"
                                  onClick={() => {
                                    setActiveLanguageTab(lang.code)
                                    // Update edit value when switching tabs
                                    const existingKey = `${contentKey.key}_${langCode}`
                                    const contentItem = content[existingKey]
                                    const defaultValue = DEFAULT_TRANSLATIONS[langCode]?.[contentKey.key] || ''
                                    setEditValue(contentItem?.is_active && contentItem.content_value 
                                      ? contentItem.content_value 
                                      : defaultValue)
                                  }}
                                  className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                                    isActive
                                      ? 'border-blue-500 text-blue-600'
                                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                  }`}
                                >
                                  <span className="mr-2">{lang.flag_emoji}</span>
                                  {lang.native_name || lang.name}
                                  {hasCustomContent && (
                                    <span className="ml-2 text-xs bg-green-100 text-green-700 px-1.5 py-0.5 rounded">
                                      ✓
                                    </span>
                                  )}
                                </button>
                              )
                            })}
                          </div>
                        </div>
                      )}
                      
                      <div className="bg-blue-50 border border-blue-200 rounded-md p-3 mb-2">
                        <p className="text-xs font-medium text-blue-900 mb-1">
                          {t('current_site_value')} ({languages.find(l => l.code === activeLanguageTab)?.native_name || activeLanguageTab}):
                        </p>
                        <p className="text-sm text-blue-700">{getCurrentValue(contentKey.key, activeLanguageTab)}</p>
                      </div>
                      <textarea
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        rows={4}
                        className="w-full border border-gray-300 rounded-md px-3 py-2"
                        placeholder={`${t('enter_custom_content')} ${languages.find(l => l.code === activeLanguageTab)?.native_name || activeLanguageTab}...`}
                      />
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleSave(contentKey.key)}
                          disabled={saving}
                          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 flex items-center gap-2"
                        >
                          <Save size={16} />
                          {t('save_for')} {languages.find(l => l.code === activeLanguageTab)?.native_name || activeLanguageTab}
                        </button>
                        <button
                          onClick={cancelEditing}
                          className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200"
                        >
                          {t('cancel')}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-2">
                      {/* Show values for all languages */}
                      <div className="space-y-2">
                        {languages.map(lang => {
                          const langCode = lang.code.toLowerCase()
                          const valueForLang = getCurrentValue(contentKey.key, lang.code)
                          const existingKey = `${contentKey.key}_${langCode}`
                          const langContentItem = content[existingKey]
                          const hasCustomContent = langContentItem?.is_active
                          const isLangActive = langContentItem?.is_active || false
                          
                          return (
                            <div key={lang.code} className="bg-gray-50 border border-gray-200 rounded-md p-3">
                              <div className="flex items-center justify-between mb-1">
                                <p className="text-xs font-medium text-gray-500 flex items-center gap-2">
                                  <span>{lang.flag_emoji}</span>
                                  <span>{lang.native_name || lang.name}:</span>
                                  {hasCustomContent ? (
                                    <span className="text-green-600 text-xs">✓ {t('customized')}</span>
                                  ) : (
                                    <span className="text-gray-400 text-xs">{t('default_value')}</span>
                                  )}
                                  {langContentItem?.id && (
                                    <span className={`text-xs px-2 py-0.5 rounded ${
                                      isLangActive 
                                        ? 'bg-green-100 text-green-700' 
                                        : 'bg-gray-100 text-gray-500'
                                    }`}>
                                      {isLangActive ? t('active') : t('inactive')}
                                    </span>
                                  )}
                                </p>
                                {langContentItem?.id && (
                                  <button
                                    onClick={() => toggleActive(contentKey.key, lang.code)}
                                    className={`px-2 py-1 text-xs rounded-md flex items-center gap-1 ${
                                      isLangActive
                                        ? 'bg-yellow-50 text-yellow-700 hover:bg-yellow-100'
                                        : 'bg-green-50 text-green-700 hover:bg-green-100'
                                    }`}
                                  >
                                    {isLangActive ? (
                                      <>
                                        <PowerOff size={12} />
                                        {t('deactivate')}
                                      </>
                                    ) : (
                                      <>
                                        <Power size={12} />
                                        {t('activate')}
                                      </>
                                    )}
                                  </button>
                                )}
                              </div>
                              <p className="text-sm text-gray-900 font-medium">{valueForLang}</p>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  )}
                </div>
                {!isEditing && (
                  <div className="flex items-center gap-2 ml-4">
                    <button
                      onClick={() => startEditing(contentKey.key)}
                      className="px-3 py-1.5 text-sm bg-blue-50 text-blue-700 rounded-md hover:bg-blue-100 flex items-center gap-1"
                    >
                      <Edit3 size={14} />
                      {t('edit')}
                    </button>
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {filteredKeys.length === 0 && (
        <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
          <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">{t('no_content_found')}</p>
        </div>
      )}
    </div>
  )
}
