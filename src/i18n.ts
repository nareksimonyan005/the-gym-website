import type { DayKey, ScheduleActivityKey, ScheduleEntryType, TrainerKey } from './schedule';

export type Language = 'hy' | 'ru' | 'en';

export type ServiceId =
  | 'gymFloor'
  | 'boxing'
  | 'stretching'
  | 'kinesiotherapy'
  | 'personalTraining'
  | 'giftCard';

export type DurationKey = 'oneMonth' | 'sixMonths' | 'twelveMonths';

export type InterestKey =
  | 'gymFloor'
  | 'boxing'
  | 'stretching'
  | 'kinesiotherapy'
  | 'personalTraining'
  | 'giftCard';

export interface ServiceTextItem {
  id: ServiceId;
  number: string;
  title: string;
  description: string;
  detailLine?: string;
}

export interface PricingPackageItem {
  id: DurationKey;
  name: string;
  durationNote: string;
  priceLabel: string;
  demoTag: string;
  features: string[];
  cta: string;
}

export interface ComparisonRow {
  id: string;
  label: string;
  oneMonth: string;
  sixMonths: string;
  twelveMonths: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  statusNote: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  authorLabel: string;
  marker: string;
}

export interface Translations {
  meta: {
    title: string;
    description: string;
  };
  brand: {
    ariaLabel: string;
  };
  nav: {
    services: string;
    schedule: string;
    pricing: string;
    trainers: string;
    contact: string;
    join: string;
    openMenu: string;
    closeMenu: string;
    mainNavLabel: string;
    languageLabel: string;
  };
  hero: {
    openNow: string;
    closedNow: string;
    badge: string;
    headlinePrefix: string;
    headlineAccent: string;
    subline: string;
    primaryCta: string;
    secondaryCta: string;
    trustRow: string;
    phoneHref: string;
    imageAlt: string;
  };
  stats: {
    ariaLabel: string;
    daysValue: string;
    daysLabel: string;
    classesLabel: string;
    trainersLabel: string;
    followersValue: string;
    followersLabel: string;
  };
  services: {
    heading: string;
    intro: string;
    partnerNote: string;
    photoNote: string;
    items: ServiceTextItem[];
    imageAlts: Record<ServiceId, string>;
  };
  schedule: {
    heading: string;
    intro: string;
    tabsLabel: string;
    filterLabel: string;
    filterAll: string;
    timeColumn: string;
    classColumn: string;
    trainerColumn: string;
    emptyDay: string;
    emptyFiltered: string;
    note: string;
    days: Record<DayKey, { short: string; full: string }>;
    entryTypes: Record<ScheduleEntryType, string>;
    activities: Record<ScheduleActivityKey, string>;
    trainers: Record<TrainerKey, string>;
  };
  pricing: {
    heading: string;
    intro: string;
    membershipLabel: string;
    bestValue: string;
    giftCard: {
      kicker: string;
      demoTag: string;
      headline: string;
      details: string;
      cta: string;
    };
    packages: PricingPackageItem[];
    comparison: {
      heading: string;
      featureColumn: string;
      rows: ComparisonRow[];
      summaryNote: string;
    };
    disclaimer: string;
  };
  faq: {
    heading: string;
    intro: string;
    items: FaqItem[];
  };
  trainers: {
    heading: string;
    intro: string;
    tabsLabel: string;
    gymFloorHeading: string;
    classesHeading: string;
    gymFloorRole: string;
    boxingRole: string;
    stretchingRole: string;
  };
  kinesiotherapy: {
    kicker: string;
    heading: string;
    body: string;
    equipmentNote: string;
    cta: string;
    imageAlt: string;
  };
  socialProof: {
    heading: string;
    testimonials: TestimonialItem[];
    instagramLabel: string;
    instagramHeadline: string;
    instagramHandle: string;
    instagramCta: string;
    instagramUrl: string;
  };
  trial: {
    heading: string;
    intro: string;
    benefits: string[];
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    durationLabel: string;
    durations: Record<DurationKey, string>;
    interestLabel: string;
    interests: Record<InterestKey, string>;
    submitLabel: string;
    errorName: string;
    errorPhone: string;
    successTitle: string;
    successBody: string;
    resetLabel: string;
    demoNotice: string;
  };
  contact: {
    heading: string;
    intro: string;
    addressLabel: string;
    addressValue: string;
    phoneLabel: string;
    phoneNumber: string;
    phoneHref: string;
    hoursLabel: string;
    hoursMonSat: string;
    hoursSun: string;
    hoursNote: string;
    mapTitle: string;
    mapApproxNote: string;
    getDirections: string;
    directionsUrl: string;
  };
  footer: {
    location: string;
    socialLabel: string;
    instagram: string;
    partnerNote: string;
    photoNote: string;
    demoNote: string;
    copyright: string;
  };
  mobileBar: {
    ariaLabel: string;
    call: string;
    whatsapp: string;
    map: string;
    callHref: string;
    whatsappHref: string;
  };
}

export const LANGUAGES: ReadonlyArray<{ code: Language; label: string }> = [
  { code: 'hy', label: 'HY' },
  { code: 'ru', label: 'RU' },
  { code: 'en', label: 'EN' },
];

export const i18n: Record<Language, Translations> = {
  hy: {
    meta: {
      title: 'The Gym Armenia | Պրեմիում մարզասրահ Երևանում',
      description: 'The Gym Armenia | Պրեմիում մարզասրահ Երևանում — Power. Performance. Heal naturally.',
    },
    brand: {
      ariaLabel: 'The Gym Armenia — գլխավոր էջ',
    },
    nav: {
      services: 'Ծառայություններ',
      schedule: 'Գրաֆիկ',
      pricing: 'Աբոնեմենտներ',
      trainers: 'Մարզիչներ',
      contact: 'Կապ',
      join: 'Միացիր',
      openMenu: 'Բացել մենյուն',
      closeMenu: 'Փակել մենյուն',
      mainNavLabel: 'Հիմնական նավիգացիա',
      languageLabel: 'Ընտրել լեզուն',
    },
    hero: {
      openNow: 'Հիմա բաց է',
      closedNow: 'Հիմա փակ է',
      badge: 'Power. Performance. · Heal naturally.',
      headlinePrefix: 'Premium experience. Modern space in',
      headlineAccent: 'Yerevan.',
      subline:
        'Ժամանակակից պրեմիում մարզասրահ Մաշտոցի պողոտայում՝ հերթապահ մարզիչներով, բռնցքամարտի, սթրեթչինգի և կինեզիոթերապիայի սենյակով։',
      primaryCta: 'Անվճար փորձնական այց',
      secondaryCta: 'Զանգիր 033 30 11 11',
      trustRow: 'Մաշտոցի պող. 8 · 5K+ հետևորդ Instagram-ում · Կինեզիոթերապիա (Manuthera)',
      phoneHref: 'tel:+37433301111',
      imageAlt: 'The Gym Armenia մարզասրահի մութ աղյուսե և մոնոքրոմ ինտերիեր',
    },
    stats: {
      ariaLabel: 'Հիմնական ցուցանիշներ',
      daysValue: '7',
      daysLabel: 'օր շաբաթում',
      classesLabel: 'խմբային դաս շաբաթում',
      trainersLabel: 'մարզիչ',
      followersValue: '5K+',
      followersLabel: 'հետևորդ',
    },
    services: {
      heading: 'Ծառայություններ',
      intro: 'Ուժ, արդյունավետություն և վերականգնում՝ մեկ ժամանակակից տարածքում։',
      partnerNote: 'Գործընկեր՝ PUMA Yerevan',
      photoNote: 'Լուսանկարները օրինակելի են (placeholders)',
      items: [
        {
          id: 'gymFloor',
          number: '01',
          title: 'Մարզասրահ հերթապահ մարզիչներով',
          description: 'Ժամանակակից ուժային ու կարդիո սարքավորումներ և փորձառու մարզիչների հերթապահություն ամեն օր։',
          detailLine: 'Power. Performance.',
        },
        {
          id: 'kinesiotherapy',
          number: '02',
          title: 'Կինեզիոթերապիայի սենյակ',
          description: 'Ֆիննական Manuthera սարքավորում և անհատական վերականգնողական ծրագրեր։',
          detailLine: 'Heal naturally.',
        },
        {
          id: 'boxing',
          number: '03',
          title: 'Բռնցքամարտ',
          description: 'Արդյունավետ բռնցքամարտի պարապմունքներ Տաթևի և Ռաֆայելի հետ։',
        },
        {
          id: 'stretching',
          number: '04',
          title: 'Սթրեթչինգ',
          description: 'Ճկունության և շարժունակության բարելավում Էլվինայի հետ։',
        },
        {
          id: 'personalTraining',
          number: '05',
          title: 'Անհատական մարզում',
          description: 'Անհատական մարզումային ծրագիր՝ քո նպատակներին և ռիթմին համապատասխան։',
        },
        {
          id: 'giftCard',
          number: '06',
          title: 'Նվեր քարտ',
          description: '3, 6 կամ 12 ամսվա նվեր քարտ՝ առողջություն և ուժ նվիրելու համար։',
        },
      ],
      imageAlts: {
        gymFloor: 'Մութ մոնոքրոմ մարզասրահ՝ աղյուսե պատերով և ժամանակակից սարքավորումներով',
        kinesiotherapy: 'Հանգիստ կինեզիոթերապիայի սենյակ՝ Manuthera տիպի սեղանով',
        boxing: 'Բռնցքամարտի գոտի՝ սև պարկերով և մութ աղյուսե պատով',
        stretching: 'Մինիմալիստական սթրեթչինգի սրահ՝ սև գորգերով',
        personalTraining: 'Անհատական մարզումների գոտի՝ սև գանտելներով',
        giftCard: 'Պրեմիում սև նվեր քարտ՝ մութ քարի վրա',
      },
    },
    schedule: {
      heading: 'Գրաֆիկ',
      intro: 'Հերթապահ մարզիչների հերթափոխերը և խմբային պարապմունքները՝ ըստ շաբաթվա օրերի։',
      tabsLabel: 'Շաբաթվա օրեր',
      filterLabel: 'Ֆիլտրել ըստ տեսակի',
      filterAll: 'Բոլորը',
      timeColumn: 'Ժամ',
      classColumn: 'Ուղղություն',
      trainerColumn: 'Մարզիչ',
      emptyDay: 'Այս օրվա համար գրանցումներ չկան',
      emptyFiltered: 'Այս օրը ընտրված տեսակով գրանցումներ չկան',
      note: 'Գրաֆիկը կարող է փոփոխվել',
      days: {
        mon: { short: 'Երկ', full: 'Երկուշաբթի' },
        tue: { short: 'Երք', full: 'Երեքշաբթի' },
        wed: { short: 'Չոր', full: 'Չորեքշաբթի' },
        thu: { short: 'Հնգ', full: 'Հինգշաբթի' },
        fri: { short: 'Ուրբ', full: 'Ուրբաթ' },
        sat: { short: 'Շաբ', full: 'Շաբաթ' },
        sun: { short: 'Կիր', full: 'Կիրակի' },
      },
      entryTypes: {
        shift: 'Հերթապահ մարզիչ',
        class: 'Խմբային դասեր',
      },
      activities: {
        dutyTrainer: 'Մարզասրահի հերթապահություն',
        boxing: 'Boxing',
        stretching: 'Stretching',
      },
      trainers: {
        varduhi: 'Վարդուհի',
        elvina: 'Էլվինա',
        armen: 'Արմեն',
        hermine: 'Հերմինե',
        alisa: 'Ալիսա',
        narek: 'Նարեկ',
        tatev: 'Տաթև',
        rafael: 'Ռաֆայել',
      },
    },
    pricing: {
      heading: 'Անդամակցություն և փաթեթներ',
      intro: 'Ընտրիր քեզ հարմար տևողությունը և թող հայտ՝ մանրամասների ու գների համար։',
      membershipLabel: 'Աբոնեմենտ',
      bestValue: 'Տարեկան ընտրություն',
      giftCard: {
        kicker: 'Նվեր քարտ',
        demoTag: 'DEMO',
        headline: 'Նվեր քարտ՝ 3, 6 կամ 12 ամիս, նվիրիր առողջություն և ուժ',
        details: 'Պրեմիում աբոնեմենտ նվեր քարտեր՝ մտերիմների և գործընկերների համար։',
        cta: 'Հարցնել նվեր քարտի մասին',
      },
      packages: [
        {
          id: 'oneMonth',
          name: '1 ամիս',
          durationNote: 'Ճկուն մեկնարկ՝ 30 օրվա հասանելիություն',
          priceLabel: 'Գինը՝ ըստ հարցման',
          demoTag: 'DEMO',
          features: [
            'Մարզասրահի լիարժեք մուտք',
            'Հերթապահ մարզիչների աջակցություն',
            'Ժամանակակից ուժային և կարդիո սարքեր',
            'Հարմար է փորձնական մեկնարկի համար',
          ],
          cta: 'Անվճար փորձնական այց',
        },
        {
          id: 'sixMonths',
          name: '6 ամիս',
          durationNote: 'Կայուն ռիթմ՝ կես տարվա ծրագիր',
          priceLabel: 'Գինը՝ ըստ հարցման',
          demoTag: 'DEMO',
          features: [
            'Մարզասրահի լիարժեք մուտք',
            'Հերթապահ մարզիչների աջակցություն',
            'Բռնցքամարտի և սթրեթչինգի մասին խորհրդատվություն',
            'Անհատական մարզումների հնարավորություն',
          ],
          cta: 'Անվճար փորձնական այց',
        },
        {
          id: 'twelveMonths',
          name: '12 ամիս',
          durationNote: 'Ամբողջական տարվա անդամակցություն',
          priceLabel: 'Գինը՝ ըստ հարցման',
          demoTag: 'DEMO',
          features: [
            'Մարզասրահի լիարժեք մուտք ամբողջ տարին',
            'Հերթապահ մարզիչների աջակցություն ամեն օր',
            'Առաջնահերթ տեղեկատվություն խմբային դասերի մասին',
            'Կինեզիոթերապիայի խորհրդատվության ամրագրում',
          ],
          cta: 'Անվճար փորձնական այց',
        },
      ],
      comparison: {
        heading: 'Պայմանների համեմատություն',
        featureColumn: 'Պայման',
        rows: [
          {
            id: 'gymAccess',
            label: 'Մարզասրահի մուտք',
            oneMonth: '1 ամիս',
            sixMonths: '6 ամիս',
            twelveMonths: '12 ամիս',
          },
          {
            id: 'dutyTrainers',
            label: 'Հերթապահ մարզիչներ',
            oneMonth: 'Ներառված է',
            sixMonths: 'Ներառված է',
            twelveMonths: 'Ներառված է',
          },
          {
            id: 'freezeAndExtras',
            label: 'Սառեցում և խմբային դասեր',
            oneMonth: 'ճշտման ենթակա',
            sixMonths: 'ճշտման ենթակա',
            twelveMonths: 'ճշտման ենթակա',
          },
        ],
        summaryNote: 'Բոլոր փաթեթների վերջնական գներն ու ներառումները տրամադրվում են ընդունարանում կամ հեռախոսով։',
      },
      disclaimer: 'Սա դեմո տարբերակ է։ Բոլոր գները տրամադրվում են ըստ հարցման։',
    },
    faq: {
      heading: 'Հաճախ տրվող հարցեր',
      intro: 'Կարևոր մանրամասներ անդամակցության և այցելության մասին։',
      items: [
        {
          id: 'pricing',
          question: 'Ինչպե՞ս իմանալ աբոնեմենտների գները',
          answer: 'Բոլոր փաթեթների արժեքը՝ 1, 6 կամ 12 ամիս, տրամադրվում է ընդունարանում կամ 033 30 11 11 հեռախոսահամարով։',
          statusNote: 'Ճշտման ենթակա',
        },
        {
          id: 'kinesiotherapy',
          question: 'Ինչպե՞ս ամրագրել կինեզիոթերապիայի խորհրդատվություն',
          answer: 'Ընտրիր «Կինեզիոթերապիա» տարբերակը փորձնական այցի ձևում կամ զանգիր մեզ՝ մասնագետի հետ ժամ նշանակելու համար։',
          statusNote: 'Manuthera',
        },
        {
          id: 'classes',
          question: 'Բռնցքամարտն ու սթրեթչինգը ներառվա՞ծ են փաթեթում',
          answer: 'Խմբային դասերի մուտքի և լրացուցիչ պայմանների մանրամասները կհաստատվեն ադմինիստրացիայի կողմից։',
          statusNote: 'Ճշտման ենթակա',
        },
        {
          id: 'giftCards',
          question: 'Ի՞նչ տևողությամբ նվեր քարտեր կան',
          answer: 'Հասանելի են 3, 6 և 12 ամսվա նվեր քարտեր՝ մտերիմներին առողջություն և ուժ նվիրելու համար։',
          statusNote: 'Ճշտման ենթակա',
        },
      ],
    },
    trainers: {
      heading: 'Մարզիչներ',
      intro: 'Մեր հերթապահ և խմբային մարզիչները, որոնք կուղեկցեն քեզ ամեն մարզման ընթացքում։',
      tabsLabel: 'Մարզիչների խմբեր',
      gymFloorHeading: 'Մարզասրահ',
      classesHeading: 'Բռնցքամարտ և սթրեթչինգ',
      gymFloorRole: 'Մարզասրահի մարզիչ',
      boxingRole: 'Բռնցքամարտի մարզիչ',
      stretchingRole: 'Սթրեթչինգի մարզիչ',
    },
    kinesiotherapy: {
      kicker: 'Heal naturally.',
      heading: 'Կինեզիոթերապիա',
      body: 'Անհատական վերականգնողական ծրագրեր՝ ֆիննական ժամանակակից Manuthera սարքավորումներով։ Վերականգնիր շարժունակությունն ու զգա մարմնիդ հավասարակշռությունը մասնագետի վերահսկողությամբ։',
      equipmentNote: 'Ֆիննական Manuthera սարքավորում · Անհատական մոտեցում',
      cta: 'Ամրագրել խորհրդատվություն',
      imageAlt: 'Մութ մոնոքրոմ կինեզիոթերապիայի սենյակ՝ Manuthera սեղանով',
    },
    socialProof: {
      heading: 'Հյուրերի կարծիքներ և սոցցանցեր',
      testimonials: [
        {
          id: 't1',
          quote: 'Իրական հյուրի կարծիքի տեղապահ տեքստ՝ մարզասրահի մթնոլորտի և սարքավորումների մասին։',
          authorLabel: 'Անանուն հյուր',
          marker: 'placeholder',
        },
        {
          id: 't2',
          quote: 'Իրական հյուրի կարծիքի տեղապահ տեքստ՝ մարզիչների պրոֆեսիոնալիզմի և բռնցքամարտի դասերի մասին։',
          authorLabel: 'Անանուն հյուր',
          marker: 'placeholder',
        },
        {
          id: 't3',
          quote: 'Իրական հյուրի կարծիքի տեղապահ տեքստ՝ կինեզիոթերապիայի և վերականգնման արդյունքների մասին։',
          authorLabel: 'Անանուն հյուր',
          marker: 'placeholder',
        },
      ],
      instagramLabel: 'Instagram',
      instagramHeadline: '5K+ հետևորդ',
      instagramHandle: '@thegym_armenia',
      instagramCta: 'Բացել Instagram-ը',
      instagramUrl: 'https://www.instagram.com/thegym_armenia/',
    },
    trial: {
      heading: 'Անվճար փորձնական այց',
      intro: 'Լրացրու տվյալներդ՝ ընտրելով փաթեթի տևողությունն ու հետաքրքրող ուղղությունը։',
      benefits: [
        'Անվճար առաջին ծանոթացման այց',
        'Շրջայց ժամանակակից տարածքում',
        'Խորհրդատվություն մարզիչի կամ մասնագետի հետ',
      ],
      nameLabel: 'Անուն',
      namePlaceholder: 'Քո անունը',
      phoneLabel: 'Հեռախոսահամար',
      phonePlaceholder: '033 000 000',
      durationLabel: 'Փաթեթի տևողություն',
      durations: {
        oneMonth: '1 ամիս',
        sixMonths: '6 ամիս',
        twelveMonths: '12 ամիս',
      },
      interestLabel: 'Ինչո՞վ ես հետաքրքրված',
      interests: {
        gymFloor: 'Մարզասրահ',
        boxing: 'Բռնցքամարտ',
        stretching: 'Սթրեթչինգ',
        kinesiotherapy: 'Կինեզիոթերապիա',
        personalTraining: 'Անհատական մարզում',
        giftCard: 'Նվեր քարտ',
      },
      submitLabel: 'Ուղարկել հայտը',
      errorName: 'Խնդրում ենք գրել քո անունը։',
      errorPhone: 'Խնդրում ենք գրել հայկական հեռախոսահամար (օր.՝ 033 30 11 11 կամ +374 33 30 11 11)։',
      successTitle: 'Շնորհակալություն, հայտդ ընդունված է',
      successBody: 'Սա դեմո ձև է՝ տվյալները ոչ մի տեղ չեն ուղարկվում։ Իրական կայքում մենք կզանգենք քեզ՝ այցի ժամը հաստատելու համար։',
      resetLabel: 'Նոր հայտ լրացնել',
      demoNotice: 'Դեմո ձև՝ տվյալները սերվեր չեն ուղարկվում։',
    },
    contact: {
      heading: 'Կապ և հասցե',
      intro: 'Գտիր մեզ Երևանի կենտրոնում՝ Մաշտոցի պողոտա 8 հասցեում։',
      addressLabel: 'Հասցե',
      addressValue: 'Մաշտոցի պող. 8, Երևան',
      phoneLabel: 'Հեռախոս',
      phoneNumber: '033 30 11 11',
      phoneHref: 'tel:+37433301111',
      hoursLabel: 'Աշխատանքային ժամեր',
      hoursMonSat: 'Երկ–Շաբ՝ 07:00–24:00',
      hoursSun: 'Կիր՝ 10:00–22:00',
      hoursNote: '(ճշտման ենթակա)',
      mapTitle: 'The Gym Armenia քարտեզ — Մաշտոցի պող. 8 (մոտավոր)',
      mapApproxNote: 'Քարտեզի կետը՝ մոտավոր (Մաշտոց / Ամիրյան հատված)',
      getDirections: 'Կառուցել երթուղի',
      directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=40.177925,44.504515',
    },
    footer: {
      location: 'Մաշտոցի պող. 8, Երևան',
      socialLabel: 'Սոցիալական ցանցեր',
      instagram: 'Instagram',
      partnerNote: 'Partner: PUMA Yerevan',
      photoNote: 'Լուսանկարները օրինակելի են',
      demoNote: 'Demo version',
      copyright: '© The Gym Armenia',
    },
    mobileBar: {
      ariaLabel: 'Արագ գործողություններ',
      call: 'Զանգել',
      whatsapp: 'WhatsApp',
      map: 'Քարտեզ',
      callHref: 'tel:+37433301111',
      whatsappHref: 'https://wa.me/37433301111',
    },
  },
  ru: {
    meta: {
      title: 'The Gym Armenia | Премиум тренажёрный зал в Ереване',
      description: 'Premium experience. Modern space in Yerevan. 8 Mashtots Ave. Power. Performance. Heal naturally.',
    },
    brand: {
      ariaLabel: 'The Gym Armenia — главная',
    },
    nav: {
      services: 'Услуги',
      schedule: 'Расписание',
      pricing: 'Абонементы',
      trainers: 'Тренеры',
      contact: 'Контакты',
      join: 'Вступить',
      openMenu: 'Открыть меню',
      closeMenu: 'Закрыть меню',
      mainNavLabel: 'Основная навигация',
      languageLabel: 'Выбрать язык',
    },
    hero: {
      openNow: 'Сейчас открыто',
      closedNow: 'Сейчас закрыто',
      badge: 'Power. Performance. · Heal naturally.',
      headlinePrefix: 'Premium experience. Modern space in',
      headlineAccent: 'Yerevan.',
      subline:
        'Современный премиальный зал на проспекте Маштоца: дежурные тренеры, бокс, стретчинг и кабинет кинезиотерапии.',
      primaryCta: 'Бесплатный пробный визит',
      secondaryCta: 'Позвонить 033 30 11 11',
      trustRow: 'пр. Маштоца 8 · 5K+ подписчиков в Instagram · Кинезиотерапия (Manuthera)',
      phoneHref: 'tel:+37433301111',
      imageAlt: 'Тёмный монохромный интерьер The Gym Armenia с кирпичными стенами',
    },
    stats: {
      ariaLabel: 'Ключевые цифры',
      daysValue: '7',
      daysLabel: 'дней в неделю',
      classesLabel: 'занятий в неделю',
      trainersLabel: 'тренеров',
      followersValue: '5K+',
      followersLabel: 'подписчиков',
    },
    services: {
      heading: 'Услуги',
      intro: 'Сила, результат и восстановление в одном современном пространстве.',
      partnerNote: 'Партнёр: PUMA Yerevan',
      photoNote: 'Фотографии являются иллюстративными (placeholders)',
      items: [
        {
          id: 'gymFloor',
          number: '01',
          title: 'Тренажёрный зал с дежурными тренерами',
          description: 'Современное силовое и кардиооборудование и поддержка дежурных тренеров каждый день.',
          detailLine: 'Power. Performance.',
        },
        {
          id: 'kinesiotherapy',
          number: '02',
          title: 'Кабинет кинезиотерапии',
          description: 'Финское оборудование Manuthera и индивидуальные программы восстановления.',
          detailLine: 'Heal naturally.',
        },
        {
          id: 'boxing',
          number: '03',
          title: 'Бокс',
          description: 'Тренировки по боксу под руководством Татев и Рафаэля.',
        },
        {
          id: 'stretching',
          number: '04',
          title: 'Стретчинг',
          description: 'Развитие гибкости и мобильности с Эльвиной.',
        },
        {
          id: 'personalTraining',
          number: '05',
          title: 'Персональные тренировки',
          description: 'Индивидуальный план тренировок под твои цели и ритм.',
        },
        {
          id: 'giftCard',
          number: '06',
          title: 'Подарочная карта',
          description: 'Карта на 3, 6 или 12 месяцев — подарите здоровье и силу.',
        },
      ],
      imageAlts: {
        gymFloor: 'Тёмный монохромный зал с кирпичными стенами и современными тренажёрами',
        kinesiotherapy: 'Спокойный кабинет кинезиотерапии со столом в стиле Manuthera',
        boxing: 'Зона бокса с чёрными мешками на фоне тёмного кирпича',
        stretching: 'Минималистичный зал стретчинга с чёрными ковриками',
        personalTraining: 'Зона персональных тренировок с чёрными гантелями',
        giftCard: 'Премиальная чёрная подарочная карта на тёмном камне',
      },
    },
    schedule: {
      heading: 'Расписание',
      intro: 'Смены дежурных тренеров и расписание групповых занятий по дням недели.',
      tabsLabel: 'Дни недели',
      filterLabel: 'Фильтр по типу',
      filterAll: 'Все',
      timeColumn: 'Время',
      classColumn: 'Направление',
      trainerColumn: 'Тренер',
      emptyDay: 'На этот день записей нет',
      emptyFiltered: 'В этот день нет записей выбранного типа',
      note: 'Расписание может меняться',
      days: {
        mon: { short: 'Пн', full: 'Понедельник' },
        tue: { short: 'Вт', full: 'Вторник' },
        wed: { short: 'Ср', full: 'Среда' },
        thu: { short: 'Чт', full: 'Четверг' },
        fri: { short: 'Пт', full: 'Пятница' },
        sat: { short: 'Сб', full: 'Суббота' },
        sun: { short: 'Вс', full: 'Воскресенье' },
      },
      entryTypes: {
        shift: 'Дежурный тренер',
        class: 'Занятия',
      },
      activities: {
        dutyTrainer: 'Дежурство в зале',
        boxing: 'Boxing',
        stretching: 'Stretching',
      },
      trainers: {
        varduhi: 'Вардуи',
        elvina: 'Эльвина',
        armen: 'Армен',
        hermine: 'Эрмине',
        alisa: 'Алиса',
        narek: 'Нарек',
        tatev: 'Татев',
        rafael: 'Рафаэль',
      },
    },
    pricing: {
      heading: 'Абонементы',
      intro: 'Выбери подходящий срок членства и оставь заявку для уточнения стоимости.',
      membershipLabel: 'Абонемент',
      bestValue: 'Выбор на год',
      giftCard: {
        kicker: 'Подарочная карта',
        demoTag: 'DEMO',
        headline: 'Подарочная карта: 3, 6 или 12 месяцев — подарите здоровье и силу',
        details: 'Премиальные подарочные сертификаты для близких и коллег.',
        cta: 'Узнать о подарочной карте',
      },
      packages: [
        {
          id: 'oneMonth',
          name: '1 месяц',
          durationNote: 'Гибкий старт — 30 дней доступа',
          priceLabel: 'Цена по запросу',
          demoTag: 'DEMO',
          features: [
            'Полный доступ в тренажёрный зал',
            'Поддержка дежурных тренеров',
            'Современное силовое и кардиооборудование',
            'Удобно для первого знакомства с клубом',
          ],
          cta: 'Бесплатный пробный визит',
        },
        {
          id: 'sixMonths',
          name: '6 месяцев',
          durationNote: 'Устойчивый ритм — полугодовой план',
          priceLabel: 'Цена по запросу',
          demoTag: 'DEMO',
          features: [
            'Полный доступ в тренажёрный зал',
            'Поддержка дежурных тренеров',
            'Консультация по боксу и стретчингу',
            'Возможность персональных тренировок',
          ],
          cta: 'Бесплатный пробный визит',
        },
        {
          id: 'twelveMonths',
          name: '12 месяцев',
          durationNote: 'Полноценное годовое членство',
          priceLabel: 'Цена по запросу',
          demoTag: 'DEMO',
          features: [
            'Полный доступ в зал на весь год',
            'Ежедневная поддержка дежурных тренеров',
            'Приоритетная информация о занятиях',
            'Запись на консультацию по кинезиотерапии',
          ],
          cta: 'Бесплатный пробный визит',
        },
      ],
      comparison: {
        heading: 'Сравнение условий',
        featureColumn: 'Условие',
        rows: [
          {
            id: 'gymAccess',
            label: 'Доступ в зал',
            oneMonth: '1 месяц',
            sixMonths: '6 месяцев',
            twelveMonths: '12 месяцев',
          },
          {
            id: 'dutyTrainers',
            label: 'Дежурные тренеры',
            oneMonth: 'Включено',
            sixMonths: 'Включено',
            twelveMonths: 'Включено',
          },
          {
            id: 'freezeAndExtras',
            label: 'Заморозка и занятия',
            oneMonth: 'уточняется',
            sixMonths: 'уточняется',
            twelveMonths: 'уточняется',
          },
        ],
        summaryNote: 'Итоговая стоимость и точное наполнение пакетов предоставляются на ресепшене или по телефону.',
      },
      disclaimer: 'Это демо-версия. Все цены предоставляются по запросу.',
    },
    faq: {
      heading: 'Частые вопросы',
      intro: 'Основная информация о членстве и посещении клуба.',
      items: [
        {
          id: 'pricing',
          question: 'Как узнать стоимость абонементов?',
          answer: 'Стоимость пакетов на 1, 6 и 12 месяцев уточняется на ресепшене или по номеру 033 30 11 11.',
          statusNote: 'Уточняется',
        },
        {
          id: 'kinesiotherapy',
          question: 'Как записаться на кинезиотерапию?',
          answer: 'Выбери «Кинезиотерапия» в форме пробного визита или позвони нам для записи на консультацию.',
          statusNote: 'Manuthera',
        },
        {
          id: 'classes',
          question: 'Входят ли бокс и стретчинг в абонемент?',
          answer: 'Условия посещения групповых занятий подтверждаются администрацией клуба.',
          statusNote: 'Уточняется',
        },
        {
          id: 'giftCards',
          question: 'Какие сроки есть у подарочных карт?',
          answer: 'Доступны карты на 3, 6 и 12 месяцев.',
          statusNote: 'Уточняется',
        },
      ],
    },
    trainers: {
      heading: 'Тренеры',
      intro: 'Дежурные тренеры зала и инструкторы по боксу и стретчингу.',
      tabsLabel: 'Категории тренеров',
      gymFloorHeading: 'Тренажёрный зал',
      classesHeading: 'Бокс и стретчинг',
      gymFloorRole: 'Тренер зала',
      boxingRole: 'Тренер по боксу',
      stretchingRole: 'Тренер по стретчингу',
    },
    kinesiotherapy: {
      kicker: 'Heal naturally.',
      heading: 'Кинезиотерапия',
      body: 'Индивидуальные программы восстановления на современном финском оборудовании Manuthera. Верни лёгкость движения и естественный баланс под контролем специалиста.',
      equipmentNote: 'Финское оборудование Manuthera · Индивидуальный подход',
      cta: 'Записаться на консультацию',
      imageAlt: 'Тёмный монохромный кабинет кинезиотерапии со столом Manuthera',
    },
    socialProof: {
      heading: 'Отзывы и соцсети',
      testimonials: [
        {
          id: 't1',
          quote: 'Место для реального отзыва гостя об атмосфере зала и оборудовании.',
          authorLabel: 'Анонимный гость',
          marker: 'placeholder',
        },
        {
          id: 't2',
          quote: 'Место для реального отзыва гостя о тренерах и тренировках по боксу.',
          authorLabel: 'Анонимный гость',
          marker: 'placeholder',
        },
        {
          id: 't3',
          quote: 'Место для реального отзыва гостя о кинезиотерапии и восстановлении.',
          authorLabel: 'Анонимный гость',
          marker: 'placeholder',
        },
      ],
      instagramLabel: 'Instagram',
      instagramHeadline: '5K+ подписчиков',
      instagramHandle: '@thegym_armenia',
      instagramCta: 'Открыть Instagram',
      instagramUrl: 'https://www.instagram.com/thegym_armenia/',
    },
    trial: {
      heading: 'Бесплатный пробный визит',
      intro: 'Оставь контакты, выбрав срок абонемента и интересующее направление.',
      benefits: [
        'Бесплатный первый визит',
        'Экскурсия по современному залу',
        'Консультация с тренером или специалистом',
      ],
      nameLabel: 'Имя',
      namePlaceholder: 'Твоё имя',
      phoneLabel: 'Телефон',
      phonePlaceholder: '033 000 000',
      durationLabel: 'Срок абонемента',
      durations: {
        oneMonth: '1 месяц',
        sixMonths: '6 месяцев',
        twelveMonths: '12 месяцев',
      },
      interestLabel: 'Что интересует',
      interests: {
        gymFloor: 'Тренажёрный зал',
        boxing: 'Бокс',
        stretching: 'Стретчинг',
        kinesiotherapy: 'Кинезиотерапия',
        personalTraining: 'Персональные тренировки',
        giftCard: 'Подарочная карта',
      },
      submitLabel: 'Отправить заявку',
      errorName: 'Пожалуйста, укажи имя.',
      errorPhone: 'Укажи армянский номер телефона (например, 033 30 11 11 или +374 33 30 11 11).',
      successTitle: 'Спасибо, заявка принята',
      successBody: 'Это демо-форма — данные никуда не отправляются. В рабочей версии мы свяжемся с тобой для подтверждения времени.',
      resetLabel: 'Оставить новую заявку',
      demoNotice: 'Демо-форма — отправка без сервера.',
    },
    contact: {
      heading: 'Контакты',
      intro: 'Мы находимся в центре Еревана — на проспекте Маштоца 8.',
      addressLabel: 'Адрес',
      addressValue: 'пр. Маштоца 8, Ереван',
      phoneLabel: 'Телефон',
      phoneNumber: '033 30 11 11',
      phoneHref: 'tel:+37433301111',
      hoursLabel: 'Часы работы',
      hoursMonSat: 'Пн–Сб: 07:00–24:00',
      hoursSun: 'Вс: 10:00–22:00',
      hoursNote: '(уточняется)',
      mapTitle: 'Карта The Gym Armenia — пр. Маштоца 8 (приблизительно)',
      mapApproxNote: 'Точка на карте приблизительная (район Маштоца / Амиряна)',
      getDirections: 'Проложить маршрут',
      directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=40.177925,44.504515',
    },
    footer: {
      location: 'пр. Маштоца 8, Ереван',
      socialLabel: 'Социальные сети',
      instagram: 'Instagram',
      partnerNote: 'Partner: PUMA Yerevan',
      photoNote: 'Фотографии являются иллюстративными',
      demoNote: 'Demo version',
      copyright: '© The Gym Armenia',
    },
    mobileBar: {
      ariaLabel: 'Быстрые действия',
      call: 'Позвонить',
      whatsapp: 'WhatsApp',
      map: 'Карта',
      callHref: 'tel:+37433301111',
      whatsappHref: 'https://wa.me/37433301111',
    },
  },
  en: {
    meta: {
      title: 'The Gym Armenia | Premium gym in Yerevan',
      description: 'Premium experience. Modern space in Yerevan. 8 Mashtots Ave. Power. Performance. Heal naturally.',
    },
    brand: {
      ariaLabel: 'The Gym Armenia — home',
    },
    nav: {
      services: 'Services',
      schedule: 'Schedule',
      pricing: 'Membership',
      trainers: 'Trainers',
      contact: 'Contact',
      join: 'Join',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      mainNavLabel: 'Primary navigation',
      languageLabel: 'Select language',
    },
    hero: {
      openNow: 'Open now',
      closedNow: 'Closed now',
      badge: 'Power. Performance. · Heal naturally.',
      headlinePrefix: 'Premium experience. Modern space in',
      headlineAccent: 'Yerevan.',
      subline:
        'A modern monochrome fitness club on Mashtots Avenue with trainers on duty, boxing, stretching, and a kinesiotherapy recovery room.',
      primaryCta: 'Free trial visit',
      secondaryCta: 'Call 033 30 11 11',
      trustRow: '8 Mashtots Ave · 5K+ Instagram followers · Kinesiotherapy (Manuthera)',
      phoneHref: 'tel:+37433301111',
      imageAlt: 'Dark monochrome brick-wall interior of The Gym Armenia',
    },
    stats: {
      ariaLabel: 'Key figures',
      daysValue: '7',
      daysLabel: 'days a week',
      classesLabel: 'classes per week',
      trainersLabel: 'trainers',
      followersValue: '5K+',
      followersLabel: 'followers',
    },
    services: {
      heading: 'Services',
      intro: 'Power, performance, and natural recovery under one modern roof.',
      partnerNote: 'Partner: PUMA Yerevan',
      photoNote: 'Photos are illustrative (placeholders)',
      items: [
        {
          id: 'gymFloor',
          number: '01',
          title: 'Gym floor with trainers on duty',
          description: 'Modern strength and cardio equipment with experienced trainers on duty every day.',
          detailLine: 'Power. Performance.',
        },
        {
          id: 'kinesiotherapy',
          number: '02',
          title: 'Kinesiotherapy room',
          description: 'Finnish Manuthera equipment and individual recovery programs.',
          detailLine: 'Heal naturally.',
        },
        {
          id: 'boxing',
          number: '03',
          title: 'Boxing',
          description: 'High-energy boxing sessions led by Tatev and Rafael.',
        },
        {
          id: 'stretching',
          number: '04',
          title: 'Stretching',
          description: 'Mobility and flexibility classes with Elvina.',
        },
        {
          id: 'personalTraining',
          number: '05',
          title: 'Personal training',
          description: 'One-on-one coaching tailored to your goals and pace.',
        },
        {
          id: 'giftCard',
          number: '06',
          title: 'Gift Card',
          description: '3, 6 or 12 months — give health and strength.',
        },
      ],
      imageAlts: {
        gymFloor: 'Dark monochrome gym floor with brick walls and modern racks',
        kinesiotherapy: 'Calm monochrome kinesiotherapy room with Manuthera-style table',
        boxing: 'Moody boxing studio with matte-black heavy bags and brick wall',
        stretching: 'Minimalist stretching studio with black training mats',
        personalTraining: 'Personal training bay with matte-black dumbbells',
        giftCard: 'Minimalist matte-black gift card on dark stone',
      },
    },
    schedule: {
      heading: 'Schedule',
      intro: 'Daily gym floor trainer shifts alongside boxing and stretching classes.',
      tabsLabel: 'Days of the week',
      filterLabel: 'Filter by type',
      filterAll: 'All',
      timeColumn: 'Time',
      classColumn: 'Activity',
      trainerColumn: 'Trainer',
      emptyDay: 'No entries scheduled for this day',
      emptyFiltered: 'No entries of this type scheduled for this day',
      note: 'Schedule may change',
      days: {
        mon: { short: 'Mon', full: 'Monday' },
        tue: { short: 'Tue', full: 'Tuesday' },
        wed: { short: 'Wed', full: 'Wednesday' },
        thu: { short: 'Thu', full: 'Thursday' },
        fri: { short: 'Fri', full: 'Friday' },
        sat: { short: 'Sat', full: 'Saturday' },
        sun: { short: 'Sun', full: 'Sunday' },
      },
      entryTypes: {
        shift: 'Trainer on duty',
        class: 'Classes',
      },
      activities: {
        dutyTrainer: 'Gym floor shift',
        boxing: 'Boxing',
        stretching: 'Stretching',
      },
      trainers: {
        varduhi: 'Varduhi',
        elvina: 'Elvina',
        armen: 'Armen',
        hermine: 'Hermine',
        alisa: 'Alisa',
        narek: 'Narek',
        tatev: 'Tatev',
        rafael: 'Rafael',
      },
    },
    pricing: {
      heading: 'Membership',
      intro: 'Choose your preferred duration and leave a request for current rates.',
      membershipLabel: 'Membership',
      bestValue: 'Full year',
      giftCard: {
        kicker: 'Gift Card',
        demoTag: 'DEMO',
        headline: 'Gift Card: 3, 6 or 12 months, give health and strength',
        details: 'A thoughtful membership gift for friends, family, or colleagues.',
        cta: 'Ask about a Gift Card',
      },
      packages: [
        {
          id: 'oneMonth',
          name: '1 month',
          durationNote: 'Flexible start — 30 days of access',
          priceLabel: 'Price on request',
          demoTag: 'DEMO',
          features: [
            'Full gym floor access',
            'Support from trainers on duty',
            'Modern strength and cardio equipment',
            'Ideal for getting started',
          ],
          cta: 'Free trial visit',
        },
        {
          id: 'sixMonths',
          name: '6 months',
          durationNote: 'Consistent rhythm — half-year plan',
          priceLabel: 'Price on request',
          demoTag: 'DEMO',
          features: [
            'Full gym floor access',
            'Support from trainers on duty',
            'Guidance on boxing and stretching classes',
            'Personal training available',
          ],
          cta: 'Free trial visit',
        },
        {
          id: 'twelveMonths',
          name: '12 months',
          durationNote: 'Complete year-round membership',
          priceLabel: 'Price on request',
          demoTag: 'DEMO',
          features: [
            'Full gym floor access all year',
            'Daily support from trainers on duty',
            'Priority updates on class schedules',
            'Kinesiotherapy consultation booking',
          ],
          cta: 'Free trial visit',
        },
      ],
      comparison: {
        heading: 'Membership overview',
        featureColumn: 'Detail',
        rows: [
          {
            id: 'gymAccess',
            label: 'Gym floor access',
            oneMonth: '1 month',
            sixMonths: '6 months',
            twelveMonths: '12 months',
          },
          {
            id: 'dutyTrainers',
            label: 'Trainers on duty',
            oneMonth: 'Included',
            sixMonths: 'Included',
            twelveMonths: 'Included',
          },
          {
            id: 'freezeAndExtras',
            label: 'Freezing & group classes',
            oneMonth: 'to be confirmed',
            sixMonths: 'to be confirmed',
            twelveMonths: 'to be confirmed',
          },
        ],
        summaryNote: 'Final membership prices and inclusions are confirmed at reception or by phone.',
      },
      disclaimer: 'Demo version — all prices are provided on request.',
    },
    faq: {
      heading: 'FAQ',
      intro: 'Key details about memberships and visiting the club.',
      items: [
        {
          id: 'pricing',
          question: 'How can I check membership prices?',
          answer: 'Rates for 1, 6, and 12 month memberships are provided at reception or by calling 033 30 11 11.',
          statusNote: 'To be confirmed',
        },
        {
          id: 'kinesiotherapy',
          question: 'How do I book a kinesiotherapy consultation?',
          answer: 'Select "Kinesiotherapy" in the trial visit form or call us to schedule a session.',
          statusNote: 'Manuthera',
        },
        {
          id: 'classes',
          question: 'Are boxing and stretching included in memberships?',
          answer: 'Access rules for group classes are confirmed directly with the front desk.',
          statusNote: 'To be confirmed',
        },
        {
          id: 'giftCards',
          question: 'Which Gift Card durations are available?',
          answer: 'Gift Cards are available for 3, 6, or 12 months.',
          statusNote: 'To be confirmed',
        },
      ],
    },
    trainers: {
      heading: 'Trainers',
      intro: 'Meet our gym floor trainers and boxing and stretching coaches.',
      tabsLabel: 'Trainer groups',
      gymFloorHeading: 'Gym floor',
      classesHeading: 'Boxing & Stretching',
      gymFloorRole: 'Gym floor trainer',
      boxingRole: 'Boxing coach',
      stretchingRole: 'Stretching coach',
    },
    kinesiotherapy: {
      kicker: 'Heal naturally.',
      heading: 'Kinesiotherapy',
      body: 'Individual recovery programs with modern Finnish Manuthera equipment. Restore natural mobility, relieve tension, and rebuild balance under specialist guidance.',
      equipmentNote: 'Finnish Manuthera equipment · Individual recovery programs',
      cta: 'Book a consultation',
      imageAlt: 'Dark monochrome kinesiotherapy room with Manuthera table',
    },
    socialProof: {
      heading: 'Reviews & social',
      testimonials: [
        {
          id: 't1',
          quote: 'Placeholder text for a real guest review about the gym space and equipment.',
          authorLabel: 'Anonymous guest',
          marker: 'placeholder',
        },
        {
          id: 't2',
          quote: 'Placeholder text for a real guest review about the trainers and boxing classes.',
          authorLabel: 'Anonymous guest',
          marker: 'placeholder',
        },
        {
          id: 't3',
          quote: 'Placeholder text for a real guest review about kinesiotherapy recovery sessions.',
          authorLabel: 'Anonymous guest',
          marker: 'placeholder',
        },
      ],
      instagramLabel: 'Instagram',
      instagramHeadline: '5K+ followers',
      instagramHandle: '@thegym_armenia',
      instagramCta: 'Open Instagram',
      instagramUrl: 'https://www.instagram.com/thegym_armenia/',
    },
    trial: {
      heading: 'Free trial visit',
      intro: 'Leave your details with your preferred duration and area of interest.',
      benefits: [
        'Complimentary first visit',
        'Guided tour of the space',
        'Consultation with a trainer or specialist',
      ],
      nameLabel: 'Name',
      namePlaceholder: 'Your name',
      phoneLabel: 'Phone',
      phonePlaceholder: '033 000 000',
      durationLabel: 'Membership duration',
      durations: {
        oneMonth: '1 month',
        sixMonths: '6 months',
        twelveMonths: '12 months',
      },
      interestLabel: 'Area of interest',
      interests: {
        gymFloor: 'Gym floor',
        boxing: 'Boxing',
        stretching: 'Stretching',
        kinesiotherapy: 'Kinesiotherapy',
        personalTraining: 'Personal training',
        giftCard: 'Gift Card',
      },
      submitLabel: 'Send request',
      errorName: 'Please enter your name.',
      errorPhone: 'Please enter an Armenian phone number (e.g. 033 30 11 11 or +374 33 30 11 11).',
      successTitle: 'Thank you, request received',
      successBody: 'This is a demo form — no data is sent anywhere. On the live site, our team would call to confirm your visit.',
      resetLabel: 'Submit another request',
      demoNotice: 'Demo form — no server submission.',
    },
    contact: {
      heading: 'Contact',
      intro: 'Find us in central Yerevan at 8 Mashtots Avenue.',
      addressLabel: 'Address',
      addressValue: '8 Mashtots Ave, Yerevan',
      phoneLabel: 'Phone',
      phoneNumber: '033 30 11 11',
      phoneHref: 'tel:+37433301111',
      hoursLabel: 'Opening hours',
      hoursMonSat: 'Mon–Sat: 07:00–24:00',
      hoursSun: 'Sun: 10:00–22:00',
      hoursNote: '(to be confirmed)',
      mapTitle: 'The Gym Armenia map — 8 Mashtots Ave (approximate)',
      mapApproxNote: 'Map pin is approximate (Mashtots / Amiryan area)',
      getDirections: 'Get directions',
      directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=40.177925,44.504515',
    },
    footer: {
      location: '8 Mashtots Ave, Yerevan',
      socialLabel: 'Social media',
      instagram: 'Instagram',
      partnerNote: 'Partner: PUMA Yerevan',
      photoNote: 'Photos are illustrative',
      demoNote: 'Demo version',
      copyright: '© The Gym Armenia',
    },
    mobileBar: {
      ariaLabel: 'Quick actions',
      call: 'Call',
      whatsapp: 'WhatsApp',
      map: 'Map',
      callHref: 'tel:+37433301111',
      whatsappHref: 'https://wa.me/37433301111',
    },
  },
};
