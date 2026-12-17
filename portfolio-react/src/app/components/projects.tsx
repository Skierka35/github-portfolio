export type ProjectTag = "branding" | "uiux" | "other";
export type FilterTag = "all" | ProjectTag;

export type Project = {
  id: number;
  slug: string;

  title: string;
  titleEn?: string;

  description: string;
  descriptionEn?: string;

  scope?: string[];
  scopeEn?: string[];

  thumbnail?: string;
  format?: { pl: string; en: string };

  tags: ProjectTag[];
  images: string[];
  imageLabels?: Record<string, { pl: string; en: string }>;

  video?: string;
  videoAspect?: "portrait" | "landscape";
  link?: string;

  featured?: boolean;
  caseStudy?: boolean;
};

export const TAGS: FilterTag[] = [
  "all",
  "branding",
  "uiux",
  "other",
];

export const TAG_LABELS: Record<
  FilterTag,
  {
    pl: string;
    en: string;
  }
> = {
  all: {
    pl: "Wszystko",
    en: "All",
  },
  branding: {
    pl: "Branding / marketing",
    en: "Branding / marketing",
  },
  uiux: {
    pl: "UI/UX",
    en: "UI/UX",
  },
  other: {
    pl: "Pozostałe",
    en: "Other",
  },
};

export const PROJECTS: Project[] = [
  {
    id: 14,
    slug: "donetto",
    title: "Donetto | Beef House & Bistro",
    description:
      "Identyfikacja i materiały reklamowe dla lokalnego bistro z krótką kartą burgerów ze 100% wołowiny. Projekt obejmuje znak z bykiem, plakat menu i zdjęcie produktowe.",
    descriptionEn:
      "Visual identity and advertising materials for a neighborhood bistro with a short menu of 100% beef burgers. The project includes a bull logo, a menu poster and product photography.",
    format: { pl: "Identyfikacja, menu i reklama", en: "Identity, menu and advertising" },
    scope: ["Logotyp", "Projekt plakatu menu", "Zdjęcie produktowe"],
    scopeEn: ["Logo", "Menu poster design", "Product photography"],
    thumbnail: "/portfolio-media/donetto/donetto-burger.webp",
    images: [
      "/portfolio-media/donetto/donetto-burger.webp",
      "/portfolio-media/donetto/donetto-menu.webp",
      "/portfolio-media/donetto/donetto-logo.webp",
    ],
    imageLabels: {
      "/portfolio-media/donetto/donetto-burger.webp": { pl: "Burger Donetto z frytkami i sosem", en: "Donetto burger with fries and sauce" },
      "/portfolio-media/donetto/donetto-menu.webp": { pl: "Plakat menu Donetto", en: "Donetto menu poster" },
      "/portfolio-media/donetto/donetto-logo.webp": { pl: "Logotyp Donetto z bykiem", en: "Donetto bull logo" },
    },
    tags: ["branding"],
    caseStudy: true,
  },
  
{
  id: 13,
  slug: "struvoria",
  title: "Struvoria | FLUX",
  titleEn: "Struvoria | FLUX",

  description:
    "Autorski projekt materiałów reklamowych dla fikcyjnej marki Struvoria, obejmujący broszurę produktową oraz post promocyjny na Instagram. Projekt powstał pierwotnie jako zadanie rekrutacyjne, a następnie został zaadaptowany do portfolio poprzez opracowanie nowego brandingu i wizualizacji produktów. Celem było stworzenie spójnej, nowoczesnej komunikacji wizualnej dla branży budowlanej. Przedstawione parametry produktów mają charakter poglądowy.\n\nBroszura przenosi uwagę od zastosowania membrany na dachu do porównania dwóch membran i taśmy. Na grafice do Instagrama duży kontrast między zdjęciem dachu a czerwonym polem porządkuje komunikat: najpierw nazwa produktu i obietnica ochrony, potem trzy najważniejsze właściwości.",

  descriptionEn:
    "An original advertising design concept for the fictional brand Struvoria, featuring a product brochure and an Instagram promotional post. Originally created as a recruitment assignment, the project was later adapted for portfolio presentation with new branding and product visualizations. The goal was to develop cohesive, modern visual communication for the construction industry. Product specifications are illustrative only.\n\nThe brochure leads readers from seeing how the membrane is used on a roof to comparing two roofing membranes and tape. In the Instagram ad, the contrast between the roof photo and the red panel sets the reading order: product name and protection claim first, then three key features.",

  scope: [
    "Projekt broszury produktowej",
    "Projekt posta reklamowego na Instagram",
    "Koncepcja fikcyjnej marki Struvoria",
    "Kompozycja i hierarchia informacji",
    "Dobór kolorystyki i typografii",
    "Opracowanie materiałów promocyjnych",
  ],

  scopeEn: [
    "Product brochure design",
    "Instagram advertising post design",
    "Fictional brand concept for Struvoria",
    "Layout and visual hierarchy",
    "Color palette and typography selection",
    "Promotional materials design",
  ],

  thumbnail: "/FluxStruvoria.png",
  images: [
    "/FluxStruvoria.png",
    "/StruvoriaBroszurka.png",
  ],

  format: { pl: "Broszura i reklama społecznościowa", en: "Brochure and social ad" },
  tags: ["branding"],
  caseStudy: true,
},

  
  {
    id: 12,
    slug: "GoalBallChampion",
    title: "GoalBallChampion",
    titleEn: "GoalBallChampion",

    description:
      "Projekt powstał pierwotnie jako zadanie rekrutacyjne. W wersji portfolio identyfikacja wizualna została zastąpiona fikcyjną marką.",

    descriptionEn:
      "Social Media Sports Campaign – Concept Project",

    scope: [
      "Koncepcja identyfikacji wizualnej",
      "Projekt materiału reklamowego",
      "Dobór kolorystyki i typografii",
      "Przygotowanie kompozycji promocyjnej",
    ],

    scopeEn: [
      "Visual identity concept",
      "Advertising material design",
      "Color palette and typography selection",
      "Promotional composition",
    ],

    thumbnail: "/LegendaBoiska.png",
    images: ["/LegendaBoiska.png"],
    tags: ["branding"],
    caseStudy: false,
  },
  
  {
    id: 11,
    slug: "powercharge",
    format: { pl: "Reklama produktowa", en: "Product advertising" },
    title: "PowerCharge",
    titleEn: "PowerCharge",

    description:
      "Koncepcja identyfikacji wizualnej dla marki związanej z ładowaniem pojazdów elektrycznych. W reklamie ładowarki AC i DC mają osobne nagłówki i ikony. Dzięki temu odbiorca może szybko odróżnić urządzenia do użytku domowego i firmowego od rozwiązań dla tras i przestrzeni publicznych.",

    descriptionEn:
      "A visual identity concept for a brand focused on electric vehicle charging solutions. The ad uses separate headings and icons for AC and DC charging, so readers can quickly identify which solution suits home and business use or public routes.",

    scope: [
      "Koncepcja identyfikacji wizualnej",
      "Projekt materiału reklamowego",
      "Dobór kolorystyki i typografii",
      "Przygotowanie kompozycji promocyjnej",
    ],

    scopeEn: [
      "Visual identity concept",
      "Advertising material design",
      "Color palette and typography selection",
      "Promotional composition",
    ],

    thumbnail: "/PowerchargeElectroSoutions.png",
    images: ["/PowerchargeElectroSoutions.png"],
    tags: ["branding"],
    caseStudy: false,
  },

  {
    id: 10,
    slug: "nexfuel",
    format: { pl: "Animacja reklamowa", en: "Advertising animation" },
    title: "NexFuel",
    titleEn: "NexFuel",

    description:
      "Projekt materiałów promocyjnych i identyfikacji wizualnej dla marki związanej z nowoczesnymi rozwiązaniami energetycznymi.",

    descriptionEn:
      "A promotional design and visual identity project for a brand focused on modern energy solutions.",

    scope: [
      "Identyfikacja wizualna",
      "Materiały promocyjne",
      "Projekt ikon",
      "Animacja reklamowa",
    ],

    scopeEn: [
      "Visual identity",
      "Promotional materials",
      "Icon design",
      "Advertising animation",
    ],

    thumbnail: "/NexFuel.png",
    images: ["/NexFuel.png"],
    video: "/NexFuelVideo.mp4",
    tags: ["branding"],
    caseStudy: false,
  },

  {
    id: 9,
    slug: "mollerspa",
    format: { pl: "Opakowania i wizualizacje", en: "Packaging and mockups" },
    title: "MollerSpa",
    titleEn: "MollerSpa",

    description:
      "Projekt wizualny marki kosmetyków i zapachów premium. Obejmuje opakowania, wizualizację zestawu prezentowego i świąteczną kampanię z banerem w formacie szerokim oraz mobilnym.",

    descriptionEn:
      "Visual design for a premium cosmetics and fragrance brand. It includes packaging, a gift set visual and a Christmas campaign with wide and mobile banners.",

    scope: [
      "Koncepcja marki",
      "Projekt opakowań",
      "Wizualizacje produktów",
      "Dobór kolorystyki",
      "Materiały kampanii sezonowej",
    ],

    scopeEn: [
      "Brand concept",
      "Packaging design",
      "Product visualizations",
      "Color palette selection",
      "Seasonal campaign materials",
    ],

    images: [
      "/Mollerspa-1.png",
      "/Mollerspa-2.png",
      "/Mollerspa-3.png",
      "/portfolio-media/visualizations/moller-gift.webp",
      "/portfolio-media/visualizations/holiday-moller-mobile.webp",
      "/portfolio-media/visualizations/holiday-moller-wide.webp",
    ],

    imageLabels: {
      "/portfolio-media/visualizations/moller-gift.webp": { pl: "Zestaw prezentowy Möller Spa – zdjęcie produktowe", en: "Möller Spa gift set – product image" },
      "/portfolio-media/visualizations/holiday-moller-mobile.webp": { pl: "Baner prezentowy Möller Spa – wersja mobilna", en: "Möller Spa gift banner – mobile format" },
      "/portfolio-media/visualizations/holiday-moller-wide.webp": { pl: "Baner prezentowy Möller Spa – szeroki format", en: "Möller Spa gift banner – wide format" },
    },

    tags: ["branding"],
    caseStudy: false,
  },

  {
    id: 8,
    slug: "glimmerstone",
    format: { pl: "Wizualizacje i reklama produktowa", en: "Product visuals and advertising" },
    title: "Glimmerstone",
    titleEn: "Glimmerstone",

    description:
      "Projekt wizualny marki obejmującej linię Basic oraz zimowe produkty samochodowe. Galeria łączy wizualizacje opakowań, aranżacje produktowe, grafiki do social mediów i sezonowy baner sprzedażowy.",

    descriptionEn:
      "Visual design for the Basic range and winter car care products. The gallery combines packaging visuals, product settings, social media graphics and a seasonal sales banner.",

    scope: [
      "Koncepcja identyfikacji wizualnej",
      "Projekt opakowań",
      "Wizualizacje produktów",
      "Materiały promocyjne",
    ],

    scopeEn: [
      "Visual identity concept",
      "Packaging design",
      "Product visualizations",
      "Promotional materials",
    ],

    images: [
      "/Glimmerstone1.png",
      "/Glimmerstone2.png",
      "/Glimmerstone3.png",
      "/portfolio-media/visualizations/glimmerstone-lime.webp",
      "/portfolio-media/visualizations/glimmerstone-winter-duo.webp",
      "/portfolio-media/visualizations/holiday-deicer.webp",
      "/portfolio-media/visualizations/winter-spray.webp",
      "/portfolio-media/visualizations/winter-canister.webp",
    ],

    imageLabels: {
      "/Glimmerstone1.png": { pl: "Szampon Classic Clean – wizualizacja salonu", en: "Classic Clean shampoo – salon visual" },
      "/Glimmerstone2.png": { pl: "Mydło Fresh Mango – grafika reklamowa", en: "Fresh Mango soap – advertising visual" },
      "/Glimmerstone3.png": { pl: "Zimowy post reklamowy z produktami samochodowymi", en: "Winter social post with car care products" },
      "/portfolio-media/visualizations/glimmerstone-lime.webp": { pl: "Wizualizacja płynu do naczyń w cytrusowej aranżacji", en: "Dishwashing liquid in a citrus-themed setting" },
      "/portfolio-media/visualizations/glimmerstone-winter-duo.webp": { pl: "Odmrażacz i płyn do spryskiwaczy – aranżacja samochodowa", en: "De-icer and washer fluid in a car setting" },
      "/portfolio-media/visualizations/holiday-deicer.webp": { pl: "Zimowy baner promocyjny Glimmerstone – odmrażacze", en: "Glimmerstone winter promotional banner – de-icers" },
      "/portfolio-media/visualizations/winter-spray.webp": { pl: "Odmrażacz z kryształami lodu", en: "De-icer with ice crystals" },
      "/portfolio-media/visualizations/winter-canister.webp": { pl: "Kanister na tle oszronionej szyby", en: "Canister against a frosted windscreen" },
    },

    tags: ["branding"],
    caseStudy: false,
  },

  {
    id: 7,
    slug: "nexfuel-invitation",
    title: "Zaproszenie NexFuel",
    titleEn: "NexFuel Invitation",

    description:
      "Projekt zaproszenia na targi przygotowany dla klientów marki NexFuel.",

    descriptionEn:
      "A trade fair invitation designed for NexFuel customers.",

    scope: [
      "Projekt zaproszenia",
      "Układ treści",
      "Dopasowanie do identyfikacji marki",
      "Przygotowanie materiału promocyjnego",
    ],

    scopeEn: [
      "Invitation design",
      "Content layout",
      "Brand identity consistency",
      "Promotional material preparation",
    ],

    images: ["/ZaproszenieNexFuel.png"],

    tags: ["branding"],
    caseStudy: false,
  },

  {
    id: 6,
    slug: "taotao",
    title: "TaoTaoTea",
    titleEn: "TaoTaoTea",

    description:
      "Koncepcja identyfikacji wizualnej marki herbat.",

    descriptionEn:
      "A visual identity concept for a tea brand.",

    scope: [
      "Koncepcja marki",
      "Projekt opakowań",
      "Dobór kolorystyki",
      "Materiały promocyjne",
    ],

    scopeEn: [
      "Brand concept",
      "Packaging design",
      "Color palette selection",
      "Promotional materials",
    ],

    images: [
      "/mockup1.png",
      "/mockup2.png",
      "/mockup3.png",
    ],

    link: "https://portfolio-preview-skierka.netlify.app/projects/taotao",
    tags: ["branding"],
    caseStudy: true,
  },

  {
    id: 5,
    slug: "fluo",
    format: { pl: "Etykiety i spot reklamowy", en: "Labels and video ad" },
    title: "Napoje Fluo",
    titleEn: "Fluo Drinks",

    description:
      "Projekt Fluo obejmuje etykiety, planszę prezentacyjną i grafikę reklamową. Krótki spot promujący nowy smak powstał w Canvie.",

    descriptionEn:
      "The Fluo project includes labels, presentation artwork and a lifestyle ad. A short Canva video promotes a new flavor.",

    scope: [
      "Projekt etykiety",
      "Animacja reklamowa",
      "Kompozycja materiału promocyjnego",
      "Dobór kolorystyki",
    ],

    scopeEn: [
      "Label design",
      "Advertising animation",
      "Promotional composition",
      "Color palette selection",
    ],

    thumbnail: "/FluoMark.png",
    video: "/FluoMP4.mp4",

    tags: ["branding"],

    images: [
      "/FluoMark.png",
      "/FluoDrink.png",
      "/refreshing-cytrus.png",
      "/juicy-peaches.png",
    ],
    imageLabels: {
      "/FluoMark.png": { pl: "Plansza prezentacyjna trzech smaków", en: "Presentation artwork for all three flavors" },
      "/FluoDrink.png": { pl: "Grafika reklamowa Fluo na plaży", en: "Fluo lifestyle ad at the beach" },
      "/refreshing-cytrus.png": { pl: "Puszka cytrusowa", en: "Citrus can" },
      "/juicy-peaches.png": { pl: "Puszka brzoskwiniowa", en: "Peach can" },
    },

    caseStudy: true,
  },

  {
    id: 4,
    slug: "scarymovienight",
    title: "Scary Movie Night",
    titleEn: "Scary Movie Night",

    description:
      "Krótka reklama wydarzenia kulturalnego. Dynamiczna animacja została wykonana w Canvie.",

    descriptionEn:
      "A short advertisement for a cultural event. The dynamic animation was created in Canva.",

    scope: [
      "Koncepcja reklamy",
      "Animacja",
      "Dobór typografii",
      "Kompozycja wizualna",
    ],

    scopeEn: [
      "Advertising concept",
      "Animation",
      "Typography selection",
      "Visual composition",
    ],

    video: "/ScaryMovieNight.mp4",
    tags: ["branding"],
    images: [],
    caseStudy: false,
  },

  {
    id: 3,
    slug: "districtheatingnetwork",
    format: { pl: "Ilustracja izometryczna", en: "Isometric illustration" },
    title: "Sieć Ciepłownicza",
    titleEn: "District Heating Network",

    description:
      "Seria slajdów przygotowanych w Figmie, wyjaśniających działanie sieci ciepłowniczej za pomocą ilustracji izometrycznych.",

    descriptionEn:
      "A set of Figma slides explaining how a district heating network works using isometric illustrations.",

    scope: [
      "Ilustracje izometryczne",
      "Projekt slajdów",
      "Wizualizacja procesu",
      "Układ informacji",
    ],

    scopeEn: [
      "Isometric illustrations",
      "Slide design",
      "Process visualization",
      "Information layout",
    ],

    images: ["/ciepłownictwo.JPG"],
    tags: ["branding", "other"],
    caseStudy: false,
  },

  {
    id: 2,
    slug: "paws-and-claws",
    title: "Paws&Claws",
    titleEn: "Paws&Claws",

    description:
      "Projekt UX/UI w Figmie przedstawiający przyjazny interfejs strony usługowej dla właścicieli zwierząt.",

    descriptionEn:
      "A UX/UI project created in Figma, presenting a friendly service website interface for pet owners.",

    scope: [
      "Projekt interfejsu",
      "Makiety strony",
      "Hierarchia informacji",
      "Projekt komponentów",
    ],

    scopeEn: [
      "Interface design",
      "Website wireframes",
      "Information hierarchy",
      "Component design",
    ],

    images: ["/paws&claws.png","/UI.png"],
    tags: ["uiux"],
    caseStudy: false,
  },

  {
    id: 1,
    slug: "cozy-bedroom",
    title: "Cozy Bedroom",
    titleEn: "Cozy Bedroom",

    description:
      "Izometryczny render wykonany w Blenderze, przedstawiający przytulną scenę wnętrza 3D.",

    descriptionEn:
      "An isometric Blender render presenting a cozy 3D interior scene.",

    scope: [
      "Modelowanie 3D",
      "Materiały i tekstury",
      "Oświetlenie sceny",
      "Renderowanie",
    ],

    scopeEn: [
      "3D modeling",
      "Materials and textures",
      "Scene lighting",
      "Rendering",
    ],

    images: ["/RenderResult.png"],
    tags: ["other"],
    caseStudy: false,
  },
];
