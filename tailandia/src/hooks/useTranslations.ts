import { useLanguage } from '../context/LanguageContext'
import { useEffect, useMemo } from 'react'
import { useAllSiteContent } from './useSiteContent'

interface Translations {
  // Hero Section
  heroTitle: string
  heroTitleHighlight: string
  heroTitleEnd: string
  heroSubtitle: string
  heroSubtitleLine2: string
  whatsappButton: string
  noCommission: string
  specialistExperience: string
  security100: string
  thousandsClients: string
  
  // About Section
  aboutLabel: string
  aboutTitle: string
  aboutText1: string
  aboutText2: string
  aboutText3: string
  aboutText4: string
  whyUsTitle: string
  whyUs1: string
  whyUs2: string
  whyUs3: string
  whyUs4: string
  whyUs5: string
  forWhomTitle: string
  forWhom1: string
  forWhom2: string
  forWhom3: string
  forWhom4: string
  noCommissionTitle: string
  noCommissionText: string
  
  // Projects Section
  offersLabel: string
  exclusiveTitle: string
  exclusiveHighlight: string
  exclusiveSubtitle: string
  priceFrom: string
  completion: string
  seeFullOffer: string
  seeAllProjects: string
  
  // Process Section
  processTitle: string
  processSubtitle: string
  step1Title: string
  step1Desc: string
  step2Title: string
  step2Desc: string
  step3Title: string
  step3Desc: string
  step4Title: string
  step4Desc: string
  step5Title: string
  step5Desc: string
  
  // Founder Section
  founderLabel: string
  founderName: string
  founderText1: string
  founderText2: string
  founderText3: string
  founderText4: string
  
  // Contact Section
  contactLabel: string
  contactTitle: string
  contactTitleHighlight: string
  contactSubtitle: string
  individualConsultation: string
  individualConsultationDesc: string
  legalSecurity: string
  legalSecurityDesc: string
  
  // Projects Page
  projectsHeroLabel: string
  projectsHeroTitle: string
  projects: string
  projectsHeroSubtitle: string
  filterLabel: string
  filterAll: string
  filterOpen: string
  filterWon: string
  filterAbandoned: string
  featured: string
  cost: string
  canFix: string
  available: string
  startDate: string
  endDate: string
  viewDetails: string
  noOffersAvailable: string
  offerCost: string
  consultPrice: string
  consultOffer: string
  moreInfo: string
  contactAboutOffer: string
  
  // Project Detail Page
  backToProjects: string
  projectNotFound: string
  aboutOffer: string
  offerDetails: string
  status: string
  availability: string
  startDateLabel: string
  endDateLabel: string
  location: string
  gallery: string
  stateLabel: string
  locationLabel: string
  projectHighlights: string
  contactUsAboutProject: string
  interestedInProject: string
  keyFeatures: string
  
  // Contact Page
  contactHeroLabel: string
  contactHeroTitle: string
  contactHeroSubtitle: string
  callUs: string
  callUsDesc: string
  writeMessage: string
  writeMessageDesc: string
  whatsappQuick: string
  startChat: string
  contactFormTitle: string
  contactFormDesc: string
  visitUs: string
  ourOffice: string
  officeLocation: string
  officeAddress: string
  officeHours: string
  officeHoursDesc: string
  contactWithUs: string
  contactWhatsAppDesc: string
  formNameLabel: string
  formEmailLabel: string
  formPhoneLabel: string
  formMessageLabel: string
  formNamePlaceholder: string
  formEmailPlaceholder: string
  formPhonePlaceholder: string
  formMessagePlaceholder: string
  formRodoLabel: string
  formSubmitButton: string
  formSubmitting: string
  formSuccessMessage: string
  formErrorMessage: string
  formErrorRequired: string
  formErrorRodo: string
  formErrorEmail: string
  notFoundTitle: string
  notFoundDescription: string
  notFoundBack: string
  
  // Investments Page
  investmentsHeroLabel: string
  investmentsHeroTitle: string
  investmentsHeroSubtitle: string
  avgRoi: string
  valueGrowth: string
  noPropertyTax: string
  whyInvestLabel: string
  whyInvestTitle: string
  stableEconomy: string
  stableEconomyDesc: string
  yearRoundTourism: string
  yearRoundTourismDesc: string
  lowEntryCosts: string
  lowEntryCostsDesc: string
  availableOpportunities: string
  activeInvestments: string
  totalAmount: string
  annualReturn: string
  minInvestment: string
  duration: string
  consult: string
  noInvestmentsAvailable: string
  tourismPotential: string
  tourismPotentialTitle: string
  tourismPotentialDesc: string
  infrastructureDevelopment: string
  infrastructureDevelopmentTitle: string
  infrastructureDevelopmentDesc: string
  downloadReport: string
  readyForInvestment: string
  readyForInvestmentDesc: string
  scheduleConsultation: string
  seeProjects: string
  investmentsHeroTitleHighlight: string
  riskLow: string
  riskMedium: string
  riskHigh: string
  tourismBullet1: string
  tourismBullet2: string
  tourismBullet3: string
  infrastructureLabel: string
  infrastructureTitle: string
  infrastructureDesc: string
  investmentSafe: string
  investmentWord: string
  legalSecurityInvest: string
  legalSecurityInvestDesc: string
  
  // Footer
  footerDescription: string
  footerAddress: string
  navigation: string
  home: string
  offers: string
  whyUs: string
  contact: string
  legal: string
  privacyPolicy: string
  termsOfService: string
  legalInfoDisclaimer: string
  footerLegalText: string
  allRightsReserved: string

  // Legal Info / Disclaimer Page
  legalInfoLabel: string
  legalInfoTitle: string
  legalInfoSubtitle: string
  disclaimerSection1Title: string
  disclaimerSection1Text: string
  disclaimerSection2Title: string
  disclaimerSection2Intro: string
  disclaimerSection2Point1: string
  disclaimerSection2Point2: string
  disclaimerSection2Point3: string
  disclaimerSection2Outro: string
  disclaimerSection3Title: string
  disclaimerSection3Text: string
  disclaimerSection4Title: string
  disclaimerSection4Text: string
  disclaimerSection5Title: string
  disclaimerSection5Text: string
  disclaimerSection6Title: string
  disclaimerSection6Intro: string
  disclaimerSection6Point1: string
  disclaimerSection6Point2: string
  disclaimerSection6Point3: string
  disclaimerSection7Title: string
  disclaimerSection7Text: string
  disclaimerSection8Title: string
  disclaimerSection8Text: string
  disclaimerSection9Title: string
  disclaimerSection9Text: string
  disclaimerSection10Title: string
  disclaimerSection10Text: string
}

const translations: Record<string, Translations> = {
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
    
    // Projects Page
    projectsHeroLabel: 'Ekskluzywna Oferta',
    projectsHeroTitle: 'Odkryj Nasze',
    projects: 'Projekty',
    projectsHeroSubtitle: 'Starannie wyselekcjonowane nieruchomości w najbardziej pożądanych lokalizacjach Tajlandii.',
    filterLabel: 'Filtruj:',
    filterAll: 'Wszystkie',
    filterOpen: 'Dostępne',
    filterWon: 'Sprzedane',
    filterAbandoned: 'Wycofane',
    featured: 'Wyróżnione',
    cost: 'Cena',
    canFix: 'Cena do negocjacji',
    available: '✓ Dostępne',
    startDate: 'Od:',
    endDate: 'Do:',
    viewDetails: 'Zobacz szczegóły',
    noOffersAvailable: 'Brak dostępnych ofert',
    offerCost: 'Cena oferty',
    consultPrice: 'Zapytaj o cenę',
    consultOffer: 'Zapytaj o ofertę',
    moreInfo: 'Więcej informacji',
    contactAboutOffer: 'Skontaktuj się w sprawie tej oferty',
    
    // Project Detail Page
    backToProjects: 'Wróć do projektów',
    projectNotFound: 'Projekt nie znaleziony',
    aboutOffer: 'O ofercie',
    offerDetails: 'Szczegóły oferty',
    status: 'Status',
    availability: 'Dostępność',
    startDateLabel: 'Data rozpoczęcia',
    endDateLabel: 'Data zakończenia',
    location: 'Lokalizacja',
    gallery: 'Galeria',
    stateLabel: 'Stan',
    locationLabel: 'Lokalizacja',
    projectHighlights: 'Najważniejsze informacje',
    contactUsAboutProject: 'Skontaktuj się z nami w sprawie tej oferty',
    interestedInProject: 'Zainteresowany tą nieruchomością?',
    keyFeatures: 'Kluczowe cechy',
    
    // Contact Page
    contactHeroLabel: 'Jesteśmy do Twojej dyspozycji',
    contactHeroTitle: 'Skontaktuj się',
    contactHeroSubtitle: 'Rozpocznij swoją inwestycyjną podróż z zespołem ekspertów, którzy znają Tajlandię od podszewki.',
    callUs: 'Zadzwoń do nas',
    callUsDesc: 'Jesteśmy dostępni pn-pt 9:00-18:00',
    writeMessage: 'Napisz wiadomość',
    writeMessageDesc: 'Odpowiadamy w ciągu 24h',
    whatsappQuick: 'WhatsApp',
    startChat: 'Rozpocznij czat',
    contactFormTitle: 'Formularz Kontaktowy',
    contactFormDesc: 'Wypełnij poniższy formularz, a nasz dedykowany opiekun klienta skontaktuje się z Tobą, aby omówić Twoje potrzeby inwestycyjne.',
    visitUs: 'Odwiedź Nas',
    ourOffice: 'Nasze Biuro',
    officeLocation: 'Londyn',
    officeAddress: '37 Cairns Avenue\nLondyn, Wielka Brytania',
    officeHours: 'Godziny Otwarcia',
    officeHoursDesc: 'Poniedziałek - Piątek: 09:00 - 18:00\nSobota: 10:00 - 14:00 (po umówieniu)',
    contactWithUs: 'z Nami',
    contactWhatsAppDesc: 'Szybki kontakt z doradcą',
    formNameLabel: 'Imię i nazwisko *',
    formEmailLabel: 'Email *',
    formPhoneLabel: 'Telefon *',
    formMessageLabel: 'Wiadomość *',
    formNamePlaceholder: 'np. Anna Nowak',
    formEmailPlaceholder: 'np. anna@email.com',
    formPhonePlaceholder: '+48 123 456 789',
    formMessagePlaceholder: 'Dzień dobry, interesuje mnie apartament w Phuket z widokiem na morze. Mój budżet to...',
    formRodoLabel: 'Wyrażam zgodę na przetwarzanie moich danych osobowych w celu otrzymania oferty. Podanie danych jest dobrowolne, ale niezbędne do kontaktu. *',
    formSubmitButton: 'Wyślij zapytanie',
    formSubmitting: 'Wysyłanie...',
    formSuccessMessage: 'Dziękujemy za wiadomość! Skontaktujemy się wkrótce.',
    formErrorMessage: 'Wystąpił błąd podczas wysyłania formularza. Proszę spróbować ponownie.',
    formErrorRequired: 'Proszę wypełnić wszystkie wymagane pola',
    formErrorRodo: 'Proszę zaakceptować zgodę RODO',
    formErrorEmail: 'Proszę podać prawidłowy adres email',
    notFoundTitle: 'Strona nie znaleziona',
    notFoundDescription: 'Przepraszamy, strona którą szukasz nie istnieje lub została przeniesiona.',
    notFoundBack: 'Wróć',
    
    // Investments Page
    investmentsHeroLabel: 'Globalne Możliwości',
    investmentsHeroTitle: 'Twoja Brama do',
    investmentsHeroSubtitle: 'Stabilny wzrost gospodarczy, kwitnąca turystyka i bezpieczne ramy prawne czynią Tajlandię jednym z najbardziej atrakcyjnych rynków inwestycyjnych na świecie.',
    avgRoi: 'Średni ROI z wynajmu',
    valueGrowth: 'Wzrost wartości rocznie',
    noPropertyTax: 'Podatku od nieruchomości',
    whyInvestLabel: 'Dlaczego Warto',
    whyInvestTitle: 'Filary Bezpiecznej Inwestycji',
    stableEconomy: 'Stabilna Gospodarka',
    stableEconomyDesc: 'Druga największa gospodarka ASEAN ze stałym wzrostem PKB i stabilną walutą.',
    yearRoundTourism: 'Turystyka Całoroczna',
    yearRoundTourismDesc: 'Ponad 40 milionów turystów rocznie zapewnia wysokie obłożenie nieruchomości.',
    lowEntryCosts: 'Niskie Koszty Wejścia',
    lowEntryCostsDesc: 'Ceny luksusowych apartamentów są ułamkiem cen w Europie czy USA.',
    availableOpportunities: 'Oportunidades Disponibles',
    activeInvestments: 'Inversiones Activas',
    totalAmount: 'Monto Total',
    annualReturn: 'Retorno Anual',
    minInvestment: 'Inversión Mínima',
    duration: 'Duración',
    consult: 'Consultar',
    noInvestmentsAvailable: 'No hay inversiones disponibles en este momento',
    tourismPotential: 'Potencjał Turystyczny',
    tourismPotentialTitle: 'Raj, który zarabia na siebie',
    tourismPotentialDesc: 'Tajlandia to nie tylko piękne plaże. To globalne centrum turystyczne, które przyciąga miliony odwiedzających przez cały rok. Dzięki temu, inwestując w nieruchomości wakacyjne, możesz liczyć na wysokie stopy zwrotu z wynajmu krótkoterminowego.',
    infrastructureDevelopment: 'Rozwój Infrastruktury',
    infrastructureDevelopmentTitle: 'Inwestycje Przyszłości',
    infrastructureDevelopmentDesc: 'Rząd Tajlandii inwestuje miliardy dolarów w rozwój infrastruktury transportowej. Nowe linie metra w Bangkoku, szybka kolej łącząca lotniska oraz rozbudowa dróg na wyspach bezpośrednio przekładają się na wzrost wartości nieruchomości w ich pobliżu.',
    downloadReport: 'Pobierz raport inwestycyjny 2024',
    readyForInvestment: 'Gotowy na',
    readyForInvestmentDesc: 'Umów się na bezpłatną konsultację. Pomożemy Ci dobrać strategię inwestycyjną dopasowaną do Twojego budżetu i celów.',
    scheduleConsultation: 'Umów Konsultację',
    seeProjects: 'Zobacz Projekty',
    investmentsHeroTitleHighlight: 'Azjatyckiego Tygrysa',
    riskLow: 'Niskie Ryzyko',
    riskMedium: 'Średnie Ryzyko',
    riskHigh: 'Wysokie Ryzyko',
    tourismBullet1: 'Średnie obłożenie w sezonie wysokim: 85%+',
    tourismBullet2: 'Rosnąca liczba cyfrowych nomadów',
    tourismBullet3: 'Rozbudowa lotnisk w Bangkoku i na Phuket',
    infrastructureLabel: 'Rozwój Infrastruktury',
    infrastructureTitle: 'Inwestycje Przyszłości',
    infrastructureDesc: 'Rząd Tajlandii inwestuje miliardy dolarów w rozwój infrastruktury transportowej. Nowe linie metra w Bangkoku, szybka kolej łącząca lotniska oraz rozbudowa dróg na wyspach bezpośrednio przekładają się na wzrost wartości nieruchomości w ich pobliżu.',
    investmentSafe: 'bezpieczną',
    investmentWord: 'inwestycję?',
    legalSecurityInvest: 'Bezpieczeństwo Prawne',
    legalSecurityInvestDesc: 'Przejrzyste prawo własności dla obcokrajowców (Freehold) w kondominiach.',
    
    // Footer
    footerDescription: 'Specjalizujemy się w prezentowaniu ofert deweloperów luksusowych nieruchomości w Tajlandii i pomagamy w procesie zakupu. Umowy i sprzedaż prowadzi wyłącznie deweloper.',
    footerAddress: '37 Cairns Avenue\nLondyn',
    navigation: 'Nawigacja',
    home: 'Strona Główna',
    offers: 'Oferty',
    whyUs: 'Dlaczego My?',
    contact: 'Kontakt',
    legal: 'Prawne & RODO',
    privacyPolicy: 'Polityka Prywatności',
    termsOfService: 'Regulamin Serwisu',
    legalInfoDisclaimer: 'Informacje prawne',
    footerLegalText: 'Administratorem Twoich danych osobowych jest Apartamenty w Tajlandii, Cyprian Kwapisiewicz, 37 Cairns Avenue, Londyn. Dane przetwarzane są w celu obsługi zapytań i przedstawienia ofert deweloperów. Kontakt: pbtcyprian@outlook.com. Szczegóły w Polityce Prywatności.',
    allRightsReserved: 'Apartamenty w Tajlandii. Wszelkie prawa zastrzeżone.',

    legalInfoLabel: 'Informacje prawne',
    legalInfoTitle: 'Informacje prawne / Zakres odpowiedzialności',
    legalInfoSubtitle: 'Disclaimer i zakres mojej działalności',
    disclaimerSection1Title: '1. Charakter informacji',
    disclaimerSection1Text: 'Informacje zamieszczone na niniejszej stronie internetowej mają charakter wyłącznie informacyjny i edukacyjny. Nie stanowią porady inwestycyjnej, prawnej ani podatkowej w rozumieniu obowiązujących przepisów prawa.',
    disclaimerSection2Title: '2. Zakres mojej roli',
    disclaimerSection2Intro: 'Moja działalność polega na:',
    disclaimerSection2Point1: 'prezentowaniu informacji o projektach deweloperskich realizowanych poza terytorium Polski i Wielkiej Brytanii,',
    disclaimerSection2Point2: 'wyjaśnianiu ogólnych realiów rynku nieruchomości w Tajlandii,',
    disclaimerSection2Point3: 'dzieleniu się obserwacjami i doświadczeniem dotyczącym lokalnych uwarunkowań rynkowych.',
    disclaimerSection2Outro: 'Nie świadczę usług doradztwa inwestycyjnego ani prawnego.',
    disclaimerSection3Title: '3. Brak strony umowy',
    disclaimerSection3Text: 'Nie jestem stroną umów sprzedaży nieruchomości. Umowy zakupu zawierane są bezpośrednio pomiędzy klientem a deweloperem lub innym podmiotem sprzedającym nieruchomość. Nie przyjmuję środków pieniężnych od klientów tytułem zakupu nieruchomości.',
    disclaimerSection4Title: '4. Odpowiedzialność za decyzje',
    disclaimerSection4Text: 'Każda decyzja zakupowa podejmowana jest samodzielnie przez klienta i na jego wyłączną odpowiedzialność. Zaleca się, aby przed podjęciem decyzji zakupowej klient przeprowadził indywidualną analizę oraz skonsultował się z niezależnym prawnikiem lub doradcą.',
    disclaimerSection5Title: '5. Brak gwarancji rezultatów',
    disclaimerSection5Text: 'Nie gwarantuję osiągnięcia określonych rezultatów finansowych, wzrostu wartości nieruchomości ani poziomu przyszłych przychodów. Rynek nieruchomości, w szczególności poza Unią Europejską, wiąże się z ryzykiem.',
    disclaimerSection6Title: '6. Ograniczenie odpowiedzialności',
    disclaimerSection6Intro: 'Nie ponoszę odpowiedzialności za:',
    disclaimerSection6Point1: 'decyzje podjęte na podstawie informacji zamieszczonych na stronie,',
    disclaimerSection6Point2: 'działania i zaniechania deweloperów lub innych podmiotów trzecich,',
    disclaimerSection6Point3: 'zmiany przepisów prawa, warunków rynkowych lub okoliczności niezależnych ode mnie.',
    disclaimerSection7Title: '7. Aktualność informacji',
    disclaimerSection7Text: 'Informacje prezentowane na stronie mogą ulegać zmianom i mogą nie odzwierciedlać aktualnego stanu prawnego lub rynkowego w danym momencie. Dokładam starań, aby były aktualne, jednak nie gwarantuję ich kompletności ani aktualności.',
    disclaimerSection8Title: '8. Kontakt',
    disclaimerSection8Text: 'Kontakt udostępniany na stronie służy wyłącznie do celów informacyjnych i nie stanowi oferty handlowej w rozumieniu przepisów prawa.',
    disclaimerSection9Title: '9. Prawo właściwe',
    disclaimerSection9Text: 'Niniejsza strona internetowa ma charakter informacyjny i nie stanowi działalności regulowanej na terytorium Rzeczypospolitej Polskiej ani Wielkiej Brytanii.',
    disclaimerSection10Title: '10. Akceptacja warunków',
    disclaimerSection10Text: 'Korzystając z niniejszej strony internetowej, użytkownik potwierdza, że zapoznał się z powyższymi informacjami i je akceptuje.',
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
    
    // Projects Page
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
    cost: 'Cost',
    canFix: 'Can be fixed',
    available: '✓ Available',
    startDate: 'Start:',
    endDate: 'End:',
    viewDetails: 'View Details',
    noOffersAvailable: 'No offers available',
    offerCost: 'Offer Cost',
    consultPrice: 'Consult price',
    consultOffer: 'Consult offer',
    moreInfo: 'More information',
    contactAboutOffer: 'Contact about this offer',
    
    // Project Detail Page
    backToProjects: 'Back to projects',
    projectNotFound: 'Project not found',
    aboutOffer: 'About the Offer',
    offerDetails: 'Offer Details',
    status: 'Status',
    availability: 'Availability',
    startDateLabel: 'Start Date',
    endDateLabel: 'End Date',
    location: 'Location',
    gallery: 'Gallery',
    stateLabel: 'Status',
    locationLabel: 'Location',
    projectHighlights: 'Key Highlights',
    contactUsAboutProject: 'Contact us about this offer',
    interestedInProject: 'Interested in this property?',
    keyFeatures: 'Key Features',
    
    // Contact Page
    contactHeroLabel: 'We are at your service',
    contactHeroTitle: 'Contact',
    contactHeroSubtitle: 'Start your investment journey with a team of experts who know Thailand inside out.',
    callUs: 'Call us',
    callUsDesc: 'We are available Mon-Fri 9:00-18:00',
    writeMessage: 'Write a message',
    writeMessageDesc: 'We respond within 24h',
    whatsappQuick: 'WhatsApp',
    startChat: 'Start chat',
    contactFormTitle: 'Contact Form',
    contactFormDesc: 'Fill out the form below, and our dedicated client manager will contact you to discuss your investment needs.',
    visitUs: 'Visit Us',
    ourOffice: 'Our Office',
    officeLocation: 'London',
    officeAddress: '37 Cairns Avenue\nLondon, United Kingdom',
    officeHours: 'Opening Hours',
    officeHoursDesc: 'Monday - Friday: 09:00 - 18:00\nSaturday: 10:00 - 14:00 (by appointment)',
    contactWithUs: 'with Us',
    contactWhatsAppDesc: 'Quick contact with advisor',
    formNameLabel: 'Full name *',
    formEmailLabel: 'Email *',
    formPhoneLabel: 'Phone *',
    formMessageLabel: 'Message *',
    formNamePlaceholder: 'e.g. John Smith',
    formEmailPlaceholder: 'e.g. john@email.com',
    formPhonePlaceholder: '+44 123 456 789',
    formMessagePlaceholder: 'Hello, I am interested in an apartment in Phuket with sea view. My budget is...',
    formRodoLabel: 'I consent to the processing of my personal data for the purpose of receiving offers. Providing data is voluntary but necessary for contact. *',
    formSubmitButton: 'Send inquiry',
    formSubmitting: 'Sending...',
    formSuccessMessage: 'Thank you for your message! We will contact you soon.',
    formErrorMessage: 'An error occurred while sending the form. Please try again.',
    formErrorRequired: 'Please fill in all required fields',
    formErrorRodo: 'Please accept the privacy consent',
    formErrorEmail: 'Please enter a valid email address',
    notFoundTitle: 'Page not found',
    notFoundDescription: 'Sorry, the page you are looking for does not exist or has been moved.',
    notFoundBack: 'Go back',
    
    // Investments Page
    investmentsHeroLabel: 'Global Opportunities',
    investmentsHeroTitle: 'Your Gateway to',
    investmentsHeroSubtitle: 'Stable economic growth, thriving tourism and secure legal frameworks make Thailand one of the most attractive investment markets in the world.',
    avgRoi: 'Average ROI from rental',
    valueGrowth: 'Value growth per year',
    noPropertyTax: 'Property tax',
    whyInvestLabel: 'Why Worth It',
    whyInvestTitle: 'Pillars of Safe Investment',
    stableEconomy: 'Stable Economy',
    stableEconomyDesc: 'Second largest ASEAN economy with steady GDP growth and stable currency.',
    yearRoundTourism: 'Year-Round Tourism',
    yearRoundTourismDesc: 'Over 40 million tourists annually ensure high property occupancy.',
    lowEntryCosts: 'Low Entry Costs',
    lowEntryCostsDesc: 'Luxury apartment prices are a fraction of prices in Europe or USA.',

    availableOpportunities: 'Available Opportunities',
    activeInvestments: 'Active Investments',
    totalAmount: 'Total Amount',
    annualReturn: 'Annual Return',
    minInvestment: 'Minimum Investment',
    duration: 'Duration',
    consult: 'Consult',
    noInvestmentsAvailable: 'No investments available at this time',
    tourismPotential: 'Tourism Potential',
    tourismPotentialTitle: 'Paradise that pays for itself',
    tourismPotentialDesc: 'Thailand is not just beautiful beaches. It is a global tourist center that attracts millions of visitors year-round. This means that by investing in vacation properties, you can count on high returns from short-term rentals.',
    infrastructureDevelopment: 'Infrastructure Development',
    infrastructureDevelopmentTitle: 'Investments of the Future',
    infrastructureDevelopmentDesc: 'The Thai government invests billions of dollars in transport infrastructure development. New metro lines in Bangkok, high-speed rail connecting airports and road expansion on the islands directly translate into increased property values nearby.',
    downloadReport: 'Download 2024 investment report',
    readyForInvestment: 'Ready for',
    readyForInvestmentDesc: 'Schedule a free consultation. We will help you choose an investment strategy tailored to your budget and goals.',
    scheduleConsultation: 'Schedule Consultation',
    seeProjects: 'See Projects',
    investmentsHeroTitleHighlight: 'the Asian Tiger',
    riskLow: 'Low Risk',
    riskMedium: 'Medium Risk',
    riskHigh: 'High Risk',
    tourismBullet1: 'Average occupancy in high season: 85%+',
    tourismBullet2: 'Growing number of digital nomads',
    tourismBullet3: 'Airport expansion in Bangkok and Phuket',
    infrastructureLabel: 'Infrastructure Development',
    infrastructureTitle: 'Investments of the Future',
    infrastructureDesc: 'The Thai government invests billions of dollars in transport infrastructure development. New metro lines in Bangkok, high-speed rail connecting airports and road expansion on the islands directly translate into increased property values nearby.',
    investmentSafe: 'safe',
    investmentWord: 'investment?',
    legalSecurityInvest: 'Legal Security',
    legalSecurityInvestDesc: 'Clear ownership law for foreigners (Freehold) in condominiums.',
    
    // Footer
    footerDescription: 'We specialize in presenting offers from luxury property developers in Thailand and help in the purchase process. Contracts and sales are handled exclusively by the developer.',
    footerAddress: '37 Cairns Avenue\nLondon',
    navigation: 'Navigation',
    home: 'Home',
    offers: 'Offers',
    whyUs: 'Why Us?',
    contact: 'Contact',
    legal: 'Legal & GDPR',
    privacyPolicy: 'Privacy Policy',
    termsOfService: 'Terms of Service',
    legalInfoDisclaimer: 'Disclaimer',
    footerLegalText: 'The administrator of your personal data is Apartamenty w Tajlandii, Cyprian Kwapisiewicz, 37 Cairns Avenue, London. Data is processed for the purpose of handling inquiries and presenting developer offers. Contact: pbtcyprian@outlook.com. Details in Privacy Policy.',
    allRightsReserved: 'Apartments in Thailand. All rights reserved.',

    legalInfoLabel: 'Legal Information',
    legalInfoTitle: 'Legal Information / Limitation of Liability',
    legalInfoSubtitle: 'Disclaimer and scope of my activity',
    disclaimerSection1Title: '1. Nature of information',
    disclaimerSection1Text: 'The information published on this website is for informational and educational purposes only. It does not constitute investment, legal or tax advice within the meaning of applicable law.',
    disclaimerSection2Title: '2. Scope of my role',
    disclaimerSection2Intro: 'My activity consists of:',
    disclaimerSection2Point1: 'presenting information about developer projects carried out outside Poland and the United Kingdom,',
    disclaimerSection2Point2: 'explaining the general realities of the real estate market in Thailand,',
    disclaimerSection2Point3: 'sharing observations and experience regarding local market conditions.',
    disclaimerSection2Outro: 'I do not provide investment or legal advisory services.',
    disclaimerSection3Title: '3. No contractual party',
    disclaimerSection3Text: 'I am not a party to property sales contracts. Purchase contracts are concluded directly between the client and the developer or other entity selling the property. I do not accept funds from clients for the purchase of property.',
    disclaimerSection4Title: '4. Responsibility for decisions',
    disclaimerSection4Text: 'Each purchase decision is made independently by the client and at their sole responsibility. It is recommended that before making a purchase decision, the client conducts an individual analysis and consults with an independent lawyer or advisor.',
    disclaimerSection5Title: '5. No guarantee of results',
    disclaimerSection5Text: 'I do not guarantee the achievement of specific financial results, increase in property value or level of future income. The real estate market, especially outside the European Union, involves risk.',
    disclaimerSection6Title: '6. Limitation of liability',
    disclaimerSection6Intro: 'I am not responsible for:',
    disclaimerSection6Point1: 'decisions made on the basis of information published on the website,',
    disclaimerSection6Point2: 'actions and omissions of developers or other third parties,',
    disclaimerSection6Point3: 'changes in legal regulations, market conditions or circumstances beyond my control.',
    disclaimerSection7Title: '7. Currency of information',
    disclaimerSection7Text: 'Information presented on the website may change and may not reflect the current legal or market status at a given moment. I strive to keep it up to date, but do not guarantee its completeness or currency.',
    disclaimerSection8Title: '8. Contact',
    disclaimerSection8Text: 'Contact information provided on the website is for informational purposes only and does not constitute a commercial offer within the meaning of the law.',
    disclaimerSection9Title: '9. Applicable law',
    disclaimerSection9Text: 'This website is for informational purposes and does not constitute regulated activity in the territory of the Republic of Poland or the United Kingdom.',
    disclaimerSection10Title: '10. Acceptance of terms',
    disclaimerSection10Text: 'By using this website, the user confirms that they have read and accept the above information.',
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
    legalSecurityDesc: 'Te guiaremos de manera segura a través de las complejidades de la ley de propiedad tailandesa.',
    
    // Projects Page
    projectsHeroLabel: 'Oferta Exclusiva',
    projectsHeroTitle: 'Descubre Nuestros',
    projects: 'Proyectos',
    projectsHeroSubtitle: 'Propiedades cuidadosamente seleccionadas en las ubicaciones más deseables de Tailandia.',
    filterLabel: 'Filtruj:',
    filterAll: 'Todo',
    filterOpen: 'Abierto',
    filterWon: 'Ganado',
    filterAbandoned: 'Abandonado',
    featured: 'Destacada',
    cost: 'Costo',
    canFix: 'Se puede fijar',
    available: '✓ Disponible',
    startDate: 'Inicio:',
    endDate: 'Fin:',
    viewDetails: 'Ver Detalles',
    noOffersAvailable: 'No hay ofertas disponibles',
    offerCost: 'Costo de la Oferta',
    consultPrice: 'Consulta el precio',
    consultOffer: 'Consultar oferta',
    moreInfo: 'Más información',
    contactAboutOffer: 'Contacta sobre esta oferta',
    
    // Project Detail Page
    backToProjects: 'Volver a proyectos',
    projectNotFound: 'Proyecto no encontrado',
    aboutOffer: 'Acerca de la Oferta',
    offerDetails: 'Detalles de la Oferta',
    status: 'Estado',
    availability: 'Disponibilidad',
    startDateLabel: 'Fecha de Inicio',
    endDateLabel: 'Fecha de Finalización',
    location: 'Ubicación',
    gallery: 'Galería',
    stateLabel: 'Estado',
    locationLabel: 'Ubicación',
    projectHighlights: 'Puntos destacados',
    contactUsAboutProject: 'Contáctanos sobre esta oferta',
    interestedInProject: '¿Interesado en esta propiedad?',
    keyFeatures: 'Características clave',
    
    // Contact Page
    contactHeroLabel: 'Estamos a tu disposición',
    contactHeroTitle: 'Contáctanos',
    contactHeroSubtitle: 'Comienza tu viaje de inversión con un equipo de expertos que conocen Tailandia de cabo a rabo.',
    callUs: 'Llámanos',
    callUsDesc: 'Estamos disponibles Lun-Vie 9:00-18:00',
    writeMessage: 'Escribe un mensaje',
    writeMessageDesc: 'Respondemos en 24h',
    whatsappQuick: 'WhatsApp',
    startChat: 'Iniciar chat',
    contactFormTitle: 'Formulario de Contacto',
    contactFormDesc: 'Completa el formulario a continuación, y nuestro gestor de clientes dedicado se pondrá en contacto contigo para discutir tus necesidades de inversión.',
    visitUs: 'Visítanos',
    ourOffice: 'Nuestra Oficina',
    officeLocation: 'Londres',
    officeAddress: '37 Cairns Avenue\nLondres, Reino Unido',
    officeHours: 'Horario de Atención',
    officeHoursDesc: 'Lunes - Viernes: 09:00 - 18:00\nSábado: 10:00 - 14:00 (con cita previa)',
    contactWithUs: 'con Nosotros',
    contactWhatsAppDesc: 'Contacto rápido con asesor',
    formNameLabel: 'Nombre completo *',
    formEmailLabel: 'Email *',
    formPhoneLabel: 'Teléfono *',
    formMessageLabel: 'Mensaje *',
    formNamePlaceholder: 'ej. María García',
    formEmailPlaceholder: 'ej. maria@email.com',
    formPhonePlaceholder: '+34 123 456 789',
    formMessagePlaceholder: 'Hola, me interesa un apartamento en Phuket con vista al mar. Mi presupuesto es...',
    formRodoLabel: 'Doy mi consentimiento para el tratamiento de mis datos personales con el fin de recibir ofertas. La provisión de datos es voluntaria pero necesaria para el contacto. *',
    formSubmitButton: 'Enviar consulta',
    formSubmitting: 'Enviando...',
    formSuccessMessage: '¡Gracias por tu mensaje! Nos pondremos en contacto pronto.',
    formErrorMessage: 'Ocurrió un error al enviar el formulario. Por favor, inténtalo de nuevo.',
    formErrorRequired: 'Por favor, completa todos los campos requeridos',
    formErrorRodo: 'Por favor, acepta el consentimiento de privacidad',
    formErrorEmail: 'Por favor, introduce una dirección de email válida',
    notFoundTitle: 'Página no encontrada',
    notFoundDescription: 'Lo sentimos, la página que buscas no existe o ha sido movida.',
    notFoundBack: 'Volver',
    
    // Investments Page
    investmentsHeroLabel: 'Oportunidades Globales',
    investmentsHeroTitle: 'Tu Puerta de Entrada a',
    investmentsHeroSubtitle: 'El crecimiento económico estable, el turismo próspero y los marcos legales seguros hacen de Tailandia uno de los mercados de inversión más atractivos del mundo.',
    avgRoi: 'ROI promedio del alquiler',
    valueGrowth: 'Crecimiento de valor anual',
    noPropertyTax: 'Impuesto sobre la propiedad',
    whyInvestLabel: 'Por Qué Vale la Pena',
    whyInvestTitle: 'Pilares de la Inversión Segura',
    stableEconomy: 'Economía Estable',
    stableEconomyDesc: 'Segunda economía más grande de la ASEAN con crecimiento constante del PIB y moneda estable.',
    yearRoundTourism: 'Turismo Todo el Año',
    yearRoundTourismDesc: 'Más de 40 millones de turistas al año aseguran alta ocupación de propiedades.',
    lowEntryCosts: 'Costos de Entrada Bajos',
    lowEntryCostsDesc: 'Los precios de apartamentos de lujo son una fracción de los precios en Europa o EE.UU.',
    availableOpportunities: 'Oportunidades Disponibles',
    activeInvestments: 'Inversiones Activas',
    totalAmount: 'Monto Total',
    annualReturn: 'Retorno Anual',
    minInvestment: 'Inversión Mínima',
    duration: 'Duración',
    consult: 'Consultar',
    noInvestmentsAvailable: 'No hay inversiones disponibles en este momento',
    tourismPotential: 'Potencial Turístico',
    tourismPotentialTitle: 'Paraíso que se paga solo',
    tourismPotentialDesc: 'Tailandia no es solo hermosas playas. Es un centro turístico global que atrae a millones de visitantes durante todo el año. Esto significa que al invertir en propiedades vacacionales, puedes contar con altos retornos de alquileres a corto plazo.',
    infrastructureDevelopment: 'Desarrollo de Infraestructura',
    infrastructureDevelopmentTitle: 'Inversiones del Futuro',
    infrastructureDevelopmentDesc: 'El gobierno tailandés invierte miles de millones de dólares en el desarrollo de infraestructura de transporte. Nuevas líneas de metro en Bangkok, tren de alta velocidad que conecta aeropuertos y expansión de carreteras en las islas se traducen directamente en el aumento del valor de las propiedades cercanas.',
    downloadReport: 'Descargar informe de inversión 2024',
    readyForInvestment: 'Listo para',
    readyForInvestmentDesc: 'Programa una consulta gratuita. Te ayudaremos a elegir una estrategia de inversión adaptada a tu presupuesto y objetivos.',
    scheduleConsultation: 'Programar Consulta',
    seeProjects: 'Ver Proyectos',
    investmentsHeroTitleHighlight: 'el Tigre Asiático',
    riskLow: 'Riesgo Bajo',
    riskMedium: 'Riesgo Medio',
    riskHigh: 'Riesgo Alto',
    tourismBullet1: 'Ocupación promedio en temporada alta: 85%+',
    tourismBullet2: 'Número creciente de nómadas digitales',
    tourismBullet3: 'Expansión de aeropuertos en Bangkok y Phuket',
    infrastructureLabel: 'Desarrollo de Infraestructura',
    infrastructureTitle: 'Inversiones del Futuro',
    infrastructureDesc: 'El gobierno tailandés invierte miles de millones de dólares en el desarrollo de infraestructura de transporte. Nuevas líneas de metro en Bangkok, tren de alta velocidad que conecta aeropuertos y expansión de carreteras en las islas se traducen directamente en un aumento del valor de las propiedades cercanas.',
    investmentSafe: 'segura',
    investmentWord: 'inversión?',
    legalSecurityInvest: 'Seguridad Legal',
    legalSecurityInvestDesc: 'Ley de propiedad clara para extranjeros (Freehold) en condominios.',
    
    // Footer
    footerDescription: 'Nos especializamos en presentar ofertas de desarrolladores de propiedades de lujo en Tailandia y ayudamos en el proceso de compra. Los contratos y ventas los maneja exclusivamente el desarrollador.',
    footerAddress: '37 Cairns Avenue\nLondres',
    navigation: 'Navegación',
    home: 'Inicio',
    offers: 'Ofertas',
    whyUs: '¿Por Qué Nosotros?',
    contact: 'Contacto',
    legal: 'Legal & RGPD',
    privacyPolicy: 'Política de Privacidad',
    termsOfService: 'Términos de Servicio',
    legalInfoDisclaimer: 'Aviso legal',
    footerLegalText: 'El administrador de sus datos personales es Apartamenty w Tajlandii, Cyprian Kwapisiewicz, 37 Cairns Avenue, Londres. Los datos se procesan con el propósito de manejar consultas y presentar ofertas de desarrolladores. Contacto: pbtcyprian@outlook.com. Detalles en Política de Privacidad.',
    allRightsReserved: 'Apartamentos en Tailandia. Todos los derechos reservados.',

    legalInfoLabel: 'Información legal',
    legalInfoTitle: 'Información legal / Limitación de responsabilidad',
    legalInfoSubtitle: 'Aviso legal y alcance de mi actividad',
    disclaimerSection1Title: '1. Naturaleza de la información',
    disclaimerSection1Text: 'La información publicada en este sitio web tiene carácter exclusivamente informativo y educativo. No constituye asesoramiento de inversión, legal o fiscal en el sentido de la legislación aplicable.',
    disclaimerSection2Title: '2. Alcance de mi función',
    disclaimerSection2Intro: 'Mi actividad consiste en:',
    disclaimerSection2Point1: 'presentar información sobre proyectos inmobiliarios realizados fuera de Polonia y el Reino Unido,',
    disclaimerSection2Point2: 'explicar las realidades generales del mercado inmobiliario en Tailandia,',
    disclaimerSection2Point3: 'compartir observaciones y experiencia sobre las condiciones del mercado local.',
    disclaimerSection2Outro: 'No presto servicios de asesoramiento de inversión ni legal.',
    disclaimerSection3Title: '3. Ausencia de parte contractual',
    disclaimerSection3Text: 'No soy parte en los contratos de venta de inmuebles. Los contratos de compra se celebran directamente entre el cliente y el promotor u otra entidad vendedora. No acepto fondos de los clientes para la compra de inmuebles.',
    disclaimerSection4Title: '4. Responsabilidad por las decisiones',
    disclaimerSection4Text: 'Cada decisión de compra la toma el cliente de forma independiente y bajo su exclusiva responsabilidad. Se recomienda que antes de tomar una decisión de compra, el cliente realice un análisis individual y consulte con un abogado o asesor independiente.',
    disclaimerSection5Title: '5. Sin garantía de resultados',
    disclaimerSection5Text: 'No garantizo la consecución de resultados financieros específicos, el aumento del valor de los inmuebles ni el nivel de ingresos futuros. El mercado inmobiliario, especialmente fuera de la Unión Europea, implica riesgos.',
    disclaimerSection6Title: '6. Limitación de responsabilidad',
    disclaimerSection6Intro: 'No soy responsable de:',
    disclaimerSection6Point1: 'decisiones tomadas sobre la base de información publicada en el sitio web,',
    disclaimerSection6Point2: 'acciones y omisiones de promotores u otras terceras partes,',
    disclaimerSection6Point3: 'cambios en normativas legales, condiciones de mercado o circunstancias ajenas a mi control.',
    disclaimerSection7Title: '7. Actualidad de la información',
    disclaimerSection7Text: 'La información presentada en el sitio web puede cambiar y puede no reflejar el estado legal o de mercado actual en un momento dado. Me esfuerzo por mantenerla actualizada, pero no garantizo su integridad ni actualidad.',
    disclaimerSection8Title: '8. Contacto',
    disclaimerSection8Text: 'La información de contacto proporcionada en el sitio web es únicamente con fines informativos y no constituye una oferta comercial en el sentido de la ley.',
    disclaimerSection9Title: '9. Ley aplicable',
    disclaimerSection9Text: 'Este sitio web tiene carácter informativo y no constituye actividad regulada en el territorio de la República de Polonia ni del Reino Unido.',
    disclaimerSection10Title: '10. Aceptación de los términos',
    disclaimerSection10Text: 'Al utilizar este sitio web, el usuario confirma que ha leído y acepta la información anterior.',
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
    aboutText2: 'Мы лично проверяем проекты, общаемся с отделами продаж застройщиков, анализируем локации, стандарты и инвестиционный потенциал, чтобы выбрать лучшие варианты, достойные внимания инвесторов – как для краткосрочной и долгосрочной аренды, так и для покупки off-plan с перепродажей после завершения строительства.',
    aboutText3: 'Мы представляем предложения застройщиков и помогаем в выборе подходящего проекта и процессе покупки, в то время как договоры и продажи обрабатываются исключительно застройщиком.',
    aboutText4: 'Мы показываем, на что действительно стоит обратить внимание при покупке недвижимости в Азии: какие документы требуются, какие формы собственности безопасны, чего избегать и как выглядит процесс покупки шаг за шагом.',
    whyUsTitle: 'Почему мы?',
    whyUs1: 'Мы работаем на месте в Таиланде.',
    whyUs2: 'Мы знаем местные реалии, цены и риски.',
    whyUs3: 'Без комиссии для покупателя.',
    whyUs4: 'Прямой контакт с застройщиками.',
    whyUs5: 'Отбор проектов – мы не предлагаем все, что есть на рынке.',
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
    
    processTitle: 'Как работает сотрудничество – шаг за шагом',
    processSubtitle: 'Процесс работы с нами в 5 шагах',
    step1Title: 'Звонок / WhatsApp',
    step1Desc: 'Мы общаемся по телефону или WhatsApp, чтобы понять ваши потребности, бюджет и ожидания.',
    step2Title: 'Понимание целей инвестиций',
    step2Desc: 'Мы определяем, является ли целью краткосрочная аренда, долгосрочная аренда, покупка off-plan или постоянное проживание.',
    step3Title: 'Выбор проектов',
    step3Desc: 'Мы готовим подборку проверенных проектов, наиболее подходящих вашему профилю и цели.',
    step4Title: 'Контакт с застройщиком',
    step4Desc: 'Мы связываем вас напрямую с отделами продаж застройщиков, чтобы вы с самого начала попали к компетентным лицам, принимающим решения.',
    step5Title: 'Поддержка в процессе покупки',
    step5Desc: 'Мы сопровождаем вас в процессе покупки, помогая пройти формальности и безопасно завершить сделку.',
    
    founderLabel: 'Основатель',
    founderName: 'Циприан Кваписевич',
    founderText1: 'Основателем проекта является Циприан Кваписевич — энтузиаст Таиланда и специалист по рынку недвижимости на тайском рынке, работающий непосредственно на месте.',
    founderText2: 'Много лет связан с недвижимостью и инвестициями. Он приобрел опыт за многие годы в Лондоне, одном из самых требовательных и конкурентных рынков недвижимости в Европе, а затем перенес свой бизнес в Юго-Восточную Азию.',
    founderText3: 'В настоящее время он лично проверяет проекты застройщиков в Таиланде, общается с отделами продаж застройщиков и анализирует локации с точки зрения аренды, покупки off-plan и долгосрочного инвестиционного потенциала.',
    founderText4: 'Его цель — предоставить надежные, практические знания о рынке недвижимости в Таиланде, помочь в принятии обоснованных инвестиционных решений и связать клиентов напрямую с застройщиками, не взимая комиссию с покупателей.',
    
    contactLabel: 'Контакты',
    contactTitle: 'Начните свое путешествие',
    contactTitleHighlight: 'в рай',
    contactSubtitle: 'Мы не просто продаем недвижимость. Мы помогаем воплощать мечты о жизни в тропиках. Оставьте контакты – наши эксперты перезвонят с предложениями, адаптированными под ваш образ жизни.',
    individualConsultation: 'Индивидуальная консультация',
    individualConsultationDesc: 'Расскажите нам о своих ожиданиях, и мы найдем идеальное место для вас.',
    legalSecurity: 'Правовая безопасность',
    legalSecurityDesc: 'Мы безопасно проведем вас через сложности тайского права собственности.',
    
    // Projects Page
    projectsHeroLabel: 'Эксклюзивное предложение',
    projectsHeroTitle: 'Откройте для себя наши',
    projects: 'Проекты',
    projectsHeroSubtitle: 'Тщательно отобранная недвижимость в самых желанных локациях Таиланда.',
    filterLabel: 'Фильтр:',
    filterAll: 'Все',
    filterOpen: 'Открыто',
    filterWon: 'Выиграно',
    filterAbandoned: 'Заброшено',
    featured: 'Рекомендуется',
    cost: 'Стоимость',
    canFix: 'Можно зафиксировать',
    available: '✓ Доступно',
    startDate: 'Начало:',
    endDate: 'Конец:',
    viewDetails: 'Посмотреть детали',
    noOffersAvailable: 'Нет доступных предложений',
    offerCost: 'Стоимость предложения',
    consultPrice: 'Уточнить цену',
    consultOffer: 'Консультация по предложению',
    moreInfo: 'Больше информации',
    contactAboutOffer: 'Связаться по этому предложению',
    
    // Project Detail Page
    backToProjects: 'Вернуться к проектам',
    projectNotFound: 'Проект не найден',
    aboutOffer: 'О предложении',
    offerDetails: 'Детали предложения',
    status: 'Статус',
    availability: 'Доступность',
    startDateLabel: 'Дата начала',
    endDateLabel: 'Дата окончания',
    location: 'Местоположение',
    gallery: 'Галерея',
    stateLabel: 'Статус',
    locationLabel: 'Расположение',
    projectHighlights: 'Ключевые особенности',
    contactUsAboutProject: 'Свяжитесь с нами по поводу этого предложения',
    interestedInProject: 'Заинтересованы в этой недвижимости?',
    keyFeatures: 'Ключевые характеристики',
    
    // Contact Page
    contactHeroLabel: 'Мы к вашим услугам',
    contactHeroTitle: 'Свяжитесь с нами',
    contactHeroSubtitle: 'Начните свое инвестиционное путешествие с командой экспертов, которые знают Таиланд изнутри.',
    callUs: 'Позвоните нам',
    callUsDesc: 'Мы доступны Пн-Пт 9:00-18:00',
    writeMessage: 'Написать сообщение',
    writeMessageDesc: 'Отвечаем в течение 24 часов',
    whatsappQuick: 'WhatsApp',
    startChat: 'Начать чат',
    contactFormTitle: 'Контактная форма',
    contactFormDesc: 'Заполните форму ниже, и наш выделенный менеджер по работе с клиентами свяжется с вами, чтобы обсудить ваши инвестиционные потребности.',
    visitUs: 'Посетите нас',
    ourOffice: 'Наш офис',
    officeLocation: 'Лондон',
    officeAddress: '37 Cairns Avenue\nЛондон, Великобритания',
    officeHours: 'Часы работы',
    officeHoursDesc: 'Понедельник - Пятница: 09:00 - 18:00\nСуббота: 10:00 - 14:00 (по предварительной записи)',
    contactWithUs: 'с нами',
    contactWhatsAppDesc: 'Быстрый контакт с консультантом',
    formNameLabel: 'Имя и фамилия *',
    formEmailLabel: 'Email *',
    formPhoneLabel: 'Телефон *',
    formMessageLabel: 'Сообщение *',
    formNamePlaceholder: 'напр. Иван Иванов',
    formEmailPlaceholder: 'напр. ivan@email.com',
    formPhonePlaceholder: '+7 123 456 789',
    formMessagePlaceholder: 'Здравствуйте, меня интересует квартира в Пхукете с видом на море. Мой бюджет...',
    formRodoLabel: 'Я даю согласие на обработку моих персональных данных с целью получения предложений. Предоставление данных добровольно, но необходимо для связи. *',
    formSubmitButton: 'Отправить запрос',
    formSubmitting: 'Отправка...',
    formSuccessMessage: 'Спасибо за ваше сообщение! Мы свяжемся с вами в ближайшее время.',
    formErrorMessage: 'Произошла ошибка при отправке формы. Пожалуйста, попробуйте снова.',
    formErrorRequired: 'Пожалуйста, заполните все обязательные поля',
    formErrorRodo: 'Пожалуйста, примите согласие на обработку данных',
    formErrorEmail: 'Пожалуйста, введите действительный адрес электронной почты',
    notFoundTitle: 'Страница не найдена',
    notFoundDescription: 'Извините, страница, которую вы ищете, не существует или была перемещена.',
    notFoundBack: 'Назад',
    
    // Investments Page
    investmentsHeroLabel: 'Глобальные возможности',
    investmentsHeroTitle: 'Ваш путь к',
    investmentsHeroSubtitle: 'Стабильный экономический рост, процветающий туризм и безопасные правовые рамки делают Таиланд одним из самых привлекательных инвестиционных рынков в мире.',
    avgRoi: 'Средний ROI от аренды',
    valueGrowth: 'Рост стоимости в год',
    noPropertyTax: 'Налог на недвижимость',
    whyInvestLabel: 'Почему стоит',
    whyInvestTitle: 'Столпы безопасных инвестиций',
    stableEconomy: 'Стабильная экономика',
    stableEconomyDesc: 'Вторая по величине экономика АСЕАН со стабильным ростом ВВП и стабильной валютой.',
    yearRoundTourism: 'Круглогодичный туризм',
    yearRoundTourismDesc: 'Более 40 миллионов туристов в год обеспечивают высокую загрузку недвижимости.',
    lowEntryCosts: 'Низкие затраты на вход',
    lowEntryCostsDesc: 'Цены на роскошные апартаменты составляют долю от цен в Европе или США.',
    availableOpportunities: 'Доступные возможности',
    activeInvestments: 'Активные инвестиции',
    totalAmount: 'Общая сумма',
    annualReturn: 'Годовая доходность',
    minInvestment: 'Минимальная инвестиция',
    duration: 'Продолжительность',
    consult: 'Консультация',
    noInvestmentsAvailable: 'В данный момент нет доступных инвестиций',
    tourismPotential: 'Туристический потенциал',
    tourismPotentialTitle: 'Рай, который окупается',
    tourismPotentialDesc: 'Таиланд - это не просто красивые пляжи. Это глобальный туристический центр, который привлекает миллионы посетителей круглый год. Это означает, что, инвестируя в курортную недвижимость, вы можете рассчитывать на высокую доходность от краткосрочной аренды.',
    infrastructureDevelopment: 'Развитие инфраструктуры',
    infrastructureDevelopmentTitle: 'Инвестиции будущего',
    infrastructureDevelopmentDesc: 'Правительство Таиланда инвестирует миллиарды долларов в развитие транспортной инфраструктуры. Новые линии метро в Бангкоке, высокоскоростная железная дорога, соединяющая аэропорты, и расширение дорог на островах напрямую приводят к росту стоимости недвижимости поблизости.',
    downloadReport: 'Скачать инвестиционный отчет 2024',
    readyForInvestment: 'Готовы к',
    readyForInvestmentDesc: 'Запишитесь на бесплатную консультацию. Мы поможем вам выбрать инвестиционную стратегию, адаптированную к вашему бюджету и целям.',
    scheduleConsultation: 'Записаться на консультацию',
    seeProjects: 'Посмотреть проекты',
    investmentsHeroTitleHighlight: 'Азиатскому Тигру',
    riskLow: 'Низкий риск',
    riskMedium: 'Средний риск',
    riskHigh: 'Высокий риск',
    tourismBullet1: 'Средняя заполняемость в высокий сезон: 85%+',
    tourismBullet2: 'Растущее число цифровых кочевников',
    tourismBullet3: 'Расширение аэропортов в Бангкоке и на Пхукете',
    infrastructureLabel: 'Развитие инфраструктуры',
    infrastructureTitle: 'Инвестиции будущего',
    infrastructureDesc: 'Правительство Таиланда инвестирует миллиарды долларов в развитие транспортной инфраструктуры. Новые линии метро в Бангкоке, высокоскоростная железная дорога, соединяющая аэропорты, и расширение дорог на островах напрямую приводят к росту стоимости недвижимости поблизости.',
    investmentSafe: 'безопасные',
    investmentWord: 'инвестиции?',
    legalSecurityInvest: 'Правовая безопасность',
    legalSecurityInvestDesc: 'Прозрачное право собственности для иностранцев (Freehold) в кондоминиумах.',
    
    // Footer
    footerDescription: 'Мы специализируемся на представлении предложений от застройщиков роскошной недвижимости в Таиланде и помогаем в процессе покупки. Договоры и продажи обрабатываются исключительно застройщиком.',
    footerAddress: '37 Cairns Avenue\nЛондон',
    navigation: 'Навигация',
    home: 'Главная',
    offers: 'Предложения',
    whyUs: 'Почему мы?',
    contact: 'Контакты',
    legal: 'Правовые вопросы & GDPR',
    privacyPolicy: 'Политика конфиденциальности',
    termsOfService: 'Условия использования',
    legalInfoDisclaimer: 'Правовая информация',
    footerLegalText: 'Администратором ваших персональных данных является Apartamenty w Tajlandii, Cyprian Kwapisiewicz, 37 Cairns Avenue, Лондон. Данные обрабатываются с целью обработки запросов и представления предложений застройщиков. Контакт: pbtcyprian@outlook.com. Подробности в Политике конфиденциальности.',
    allRightsReserved: 'Апартаменты в Таиланде. Все права защищены.',

    legalInfoLabel: 'Правовая информация',
    legalInfoTitle: 'Правовая информация / Ограничение ответственности',
    legalInfoSubtitle: 'Отказ от ответственности и сфера моей деятельности',
    disclaimerSection1Title: '1. Характер информации',
    disclaimerSection1Text: 'Информация, размещенная на данном веб-сайте, носит исключительно информационный и образовательный характер. Она не является консультацией по инвестициям, правовым или налоговым вопросам в смысле применимого законодательства.',
    disclaimerSection2Title: '2. Сфера моей деятельности',
    disclaimerSection2Intro: 'Моя деятельность заключается в:',
    disclaimerSection2Point1: 'представлении информации о проектах застройщиков, осуществляемых за пределами Польши и Великобритании,',
    disclaimerSection2Point2: 'разъяснении общих реалий рынка недвижимости в Таиланде,',
    disclaimerSection2Point3: 'обмене наблюдениями и опытом относительно локальных рыночных условий.',
    disclaimerSection2Outro: 'Я не предоставляю консультационные услуги по инвестициям или правовым вопросам.',
    disclaimerSection3Title: '3. Отсутствие стороны договора',
    disclaimerSection3Text: 'Я не являюсь стороной договоров купли-продажи недвижимости. Договоры купли-продажи заключаются непосредственно между клиентом и застройщиком или другим продавцом недвижимости. Я не принимаю денежные средства от клиентов для приобретения недвижимости.',
    disclaimerSection4Title: '4. Ответственность за решения',
    disclaimerSection4Text: 'Каждое решение о покупке принимается клиентом самостоятельно и под его исключительную ответственность. Рекомендуется, чтобы перед принятием решения о покупке клиент провел индивидуальный анализ и проконсультировался с независимым юристом или советником.',
    disclaimerSection5Title: '5. Отсутствие гарантии результатов',
    disclaimerSection5Text: 'Я не гарантирую достижение определенных финансовых результатов, рост стоимости недвижимости или уровень будущих доходов. Рынок недвижимости, особенно за пределами Европейского Союза, сопряжен с рисками.',
    disclaimerSection6Title: '6. Ограничение ответственности',
    disclaimerSection6Intro: 'Я не несу ответственности за:',
    disclaimerSection6Point1: 'решения, принятые на основании информации, размещенной на сайте,',
    disclaimerSection6Point2: 'действия и бездействие застройщиков или других третьих лиц,',
    disclaimerSection6Point3: 'изменения законодательства, рыночных условий или обстоятельств, не зависящих от меня.',
    disclaimerSection7Title: '7. Актуальность информации',
    disclaimerSection7Text: 'Информация, представленная на сайте, может изменяться и может не отражать текущее правовое или рыночное состояние в данный момент. Я прилагаю усилия для ее актуализации, однако не гарантирую ее полноту или актуальность.',
    disclaimerSection8Title: '8. Контакт',
    disclaimerSection8Text: 'Контактная информация, размещенная на сайте, предназначена исключительно для информационных целей и не является коммерческим предложением в смысле законодательства.',
    disclaimerSection9Title: '9. Применимое право',
    disclaimerSection9Text: 'Данный веб-сайт носит информационный характер и не является регулируемой деятельностью на территории Республики Польша или Великобритании.',
    disclaimerSection10Title: '10. Принятие условий',
    disclaimerSection10Text: 'Используя данный веб-сайт, пользователь подтверждает, что ознакомился с вышеуказанной информацией и принимает ее.',
  },
}

export function useTranslations(): Translations {
  const { currentLanguage } = useLanguage()
  
  // Normalize language code (trim and lowercase)
  const normalizedLang = (currentLanguage?.trim().toLowerCase() || 'pl')
  
  // Get base translations for current language or fallback to Polish
  const baseTranslation = translations[normalizedLang] || translations['pl']
  
  // Get custom content for current language
  const customContent = useAllSiteContent(normalizedLang)
  
  // Merge base translations with custom content
  const translation = useMemo(() => {
    const merged = { ...baseTranslation }
    
    // Override with custom content if it exists and is active
    Object.keys(merged).forEach((key) => {
      if (customContent[key]) {
        merged[key as keyof Translations] = customContent[key]
      }
    })
    
    return merged
  }, [baseTranslation, customContent])
  
  // Debug: log current language (only in development)
  useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      console.log('🔍 Translation Debug:', {
        currentLanguage,
        normalizedLang,
        availableKeys: Object.keys(translations),
        hasTranslation: !!translations[normalizedLang],
        usingTranslation: normalizedLang,
        customContentKeys: Object.keys(customContent)
      })
    }
  }, [currentLanguage, normalizedLang, customContent])
  
  return translation
}
