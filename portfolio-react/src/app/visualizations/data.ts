import type { Project } from "../components/projects";

export type VisualizationSection = {
  id: string;
  title: { pl: string; en: string };
  description: { pl: string; en: string };
  projects: Project[];
};

export const VISUALIZATION_SECTIONS: VisualizationSection[] = [
  {
    "id": "tekstylia",
    "title": {
      "pl": "Tekstylia i aranżacje sypialni",
      "en": "Textiles and bedroom styling"
    },
    "description": {
      "pl": "Powtarzalna prezentacja wzoru na pościeli i w różnych aranżacjach wnętrza.",
      "en": "A consistent presentation of bedding patterns across product views and room settings."
    },
    "projects": [
      {
        "id": 100,
        "slug": "botaniczna",
        "title": "Pościel botaniczna",
        "titleEn": "Botanical bedding",
        "description": "Zielony wzór w jasnej sypialni, w dwóch ujęciach przestrzennych oraz na białym tle.",
        "descriptionEn": "A green botanical pattern in a bright bedroom, shown from two angles and on a white background.",
        "tags": [],
        "thumbnail": "/portfolio-media/visualizations/botanical-room.webp",
        "images": [
          "/portfolio-media/visualizations/botanical-room.webp",
          "/portfolio-media/visualizations/botanical-product.webp",
          "/portfolio-media/visualizations/botanical-angle.webp"
        ],
        "imageLabels": {
          "/portfolio-media/visualizations/botanical-room.webp": {
            "pl": "Aranżacja sypialni — widok na wprost",
            "en": "Bedroom styling — front view"
          },
          "/portfolio-media/visualizations/botanical-product.webp": {
            "pl": "Ujęcie katalogowe na białym tle",
            "en": "Catalog-style image on white"
          },
          "/portfolio-media/visualizations/botanical-angle.webp": {
            "pl": "Aranżacja sypialni — widok ukośny",
            "en": "Bedroom styling — angled view"
          }
        }
      },
      {
        "id": 101,
        "slug": "geometryczna",
        "title": "Pościel geometryczna",
        "titleEn": "Geometric bedding",
        "description": "Jeden wzór w dwóch nastrojach – jasnym wnętrzu i ciemnej aranżacji.",
        "descriptionEn": "One pattern in two moods, a bright interior and a darker setting.",
        "tags": [],
        "thumbnail": "/portfolio-media/visualizations/geometric-room.webp",
        "images": [
          "/portfolio-media/visualizations/geometric-room.webp",
          "/portfolio-media/visualizations/geometric-product.webp",
          "/portfolio-media/visualizations/geometric-dark.webp"
        ],
        "imageLabels": {
          "/portfolio-media/visualizations/geometric-room.webp": {
            "pl": "Jasna aranżacja",
            "en": "Bright bedroom styling"
          },
          "/portfolio-media/visualizations/geometric-product.webp": {
            "pl": "Ujęcie katalogowe na białym tle",
            "en": "Catalog-style image on white"
          },
          "/portfolio-media/visualizations/geometric-dark.webp": {
            "pl": "Ciemna aranżacja",
            "en": "Dark bedroom styling"
          }
        }
      },
      {
        "id": 102,
        "slug": "niebieska",
        "title": "Pościel z niebieskim ornamentem",
        "titleEn": "Blue patterned bedding",
        "description": "Kontrastowy ornament w katalogu i w dwóch stylizacjach sypialni.",
        "descriptionEn": "A contrasting ornament in a catalog view and two bedroom settings.",
        "tags": [],
        "thumbnail": "/portfolio-media/visualizations/blue-dark.webp",
        "images": [
          "/portfolio-media/visualizations/blue-dark.webp",
          "/portfolio-media/visualizations/blue-product.webp",
          "/portfolio-media/visualizations/blue-room.webp"
        ],
        "imageLabels": {
          "/portfolio-media/visualizations/blue-dark.webp": {
            "pl": "Ciemna aranżacja z niebieską pościelą",
            "en": "Dark bedroom with blue bedding"
          },
          "/portfolio-media/visualizations/blue-product.webp": {
            "pl": "Ujęcie katalogowe na białym tle",
            "en": "Catalog-style image on white"
          },
          "/portfolio-media/visualizations/blue-room.webp": {
            "pl": "Jasna aranżacja",
            "en": "Bright bedroom styling"
          }
        }
      }
    ]
  },
  {
    "id": "wnetrza",
    "title": {
      "pl": "Wnętrza i dekoracje",
      "en": "Interior and décor"
    },
    "description": {
      "pl": "Światło, kontekst wnętrza i detale produktu na wizualizacjach wspomaganych AI.",
      "en": "Lighting, interiors and product detail in AI-assisted visuals."
    },
    "projects": [
      {
        "id": 200,
        "slug": "lampa",
        "title": "Lampa ścienna – żyrafa",
        "titleEn": "Giraffe wall lamp",
        "description": "Zbliżenia kształtu i wykończenia oraz aranżacja pokazująca lampę w ciepłym świetle.",
        "descriptionEn": "Close-ups of the shape and finish, plus an interior setting with warm light.",
        "tags": [],
        "thumbnail": "/portfolio-media/visualizations/lamp-room.webp",
        "images": [
          "/portfolio-media/visualizations/lamp-room.webp",
          "/portfolio-media/visualizations/lamp-comparison.webp",
          "/portfolio-media/visualizations/lamp-detail.webp",
          "/portfolio-media/visualizations/lamp-product.webp"
        ],
        "imageLabels": {
          "/portfolio-media/visualizations/lamp-room.webp": {
            "pl": "Lampa w aranżacji salonu",
            "en": "Lamp in a living-room setting"
          },
          "/portfolio-media/visualizations/lamp-comparison.webp": {
            "pl": "Zestawienie lampy bez żarówki i ze światłem",
            "en": "Lamp comparison with and without light"
          },
          "/portfolio-media/visualizations/lamp-detail.webp": {
            "pl": "Detal głowy lampy",
            "en": "Detail of the lamp head"
          },
          "/portfolio-media/visualizations/lamp-product.webp": {
            "pl": "Ujęcie całej lampy na białym tle",
            "en": "Full lamp view on white"
          }
        }
      },
      {
        "id": 201,
        "slug": "swiecznik",
        "title": "Świecznik ażurowy",
        "titleEn": "Woven lantern",
        "description": "Zestawienie ujęcia katalogowego z wizualizacjami światła świecy w domu i przy stole.",
        "descriptionEn": "Catalog-style presentation alongside candlelit home and dining settings.",
        "tags": [],
        "thumbnail": "/portfolio-media/visualizations/lantern-window.webp",
        "images": [
          "/portfolio-media/visualizations/lantern-window.webp",
          "/portfolio-media/visualizations/lantern-product.webp",
          "/portfolio-media/visualizations/lantern-dining.webp",
          "/portfolio-media/visualizations/lantern-living.webp",
          "/portfolio-media/visualizations/lantern-gathering.webp"
        ],
        "imageLabels": {
          "/portfolio-media/visualizations/lantern-window.webp": {
            "pl": "Świecznik przy oknie",
            "en": "Lantern by a window"
          },
          "/portfolio-media/visualizations/lantern-product.webp": {
            "pl": "Ujęcie katalogowe z dwoma świecznikami",
            "en": "Catalog-style view with two lanterns"
          },
          "/portfolio-media/visualizations/lantern-dining.webp": {
            "pl": "Aranżacja przy stole",
            "en": "Dining-table setting"
          },
          "/portfolio-media/visualizations/lantern-living.webp": {
            "pl": "Świecznik w salonie",
            "en": "Lantern in a living room"
          },
          "/portfolio-media/visualizations/lantern-gathering.webp": {
            "pl": "Aranżacja podczas spotkania",
            "en": "Social gathering setting"
          }
        }
      },
      {
        "id": 202,
        "slug": "dzbanek",
        "title": "Zestaw do herbaty",
        "titleEn": "Tea-for-one set",
        "description": "Błyszcząca czarna ceramika pokazana jako zestaw, w detalach i podczas użytkowania.",
        "descriptionEn": "Glossy black ceramics shown as a set, in detail and in use.",
        "tags": [],
        "thumbnail": "/portfolio-media/visualizations/tea-lifestyle.webp",
        "images": [
          "/portfolio-media/visualizations/tea-lifestyle.webp",
          "/portfolio-media/visualizations/tea-assembled.webp",
          "/portfolio-media/visualizations/tea-components.webp"
        ],
        "imageLabels": {
          "/portfolio-media/visualizations/tea-lifestyle.webp": {
            "pl": "Zestaw podczas użytkowania",
            "en": "Tea set in use"
          },
          "/portfolio-media/visualizations/tea-assembled.webp": {
            "pl": "Złożony zestaw z filiżanką",
            "en": "Stacked set with cup"
          },
          "/portfolio-media/visualizations/tea-components.webp": {
            "pl": "Dzbanek i filiżanka w zestawieniu",
            "en": "Teapot and cup shown together"
          }
        }
      }
    ]
  },
  {
    "id": "ogrod",
    "title": {
      "pl": "Ogród i taras",
      "en": "Garden and terrace"
    },
    "description": {
      "pl": "Produkt w otoczeniu roślin i w sytuacjach użytkowych, z naciskiem na proporcje i funkcję.",
      "en": "Products among greenery and in use, with attention to proportion and function."
    },
    "projects": [
      {
        "id": 300,
        "slug": "fotel",
        "title": "Fotel wiszący",
        "titleEn": "Hanging chair",
        "description": "Wizualizacje fotela w zieleni oraz ujęcia z osobami pokazujące charakter użytkowy mebla.",
        "descriptionEn": "Garden views and lifestyle scenes showing how the hanging chair is used.",
        "tags": [],
        "thumbnail": "/portfolio-media/visualizations/chair-garden.webp",
        "images": [
          "/portfolio-media/visualizations/chair-garden.webp",
          "/portfolio-media/visualizations/chair-couple.webp",
          "/portfolio-media/visualizations/chair-family.webp"
        ],
        "imageLabels": {
          "/portfolio-media/visualizations/chair-garden.webp": {
            "pl": "Fotel w ogrodzie",
            "en": "Hanging chair in a garden"
          },
          "/portfolio-media/visualizations/chair-couple.webp": {
            "pl": "Aranżacja z dwiema dorosłymi osobami",
            "en": "Lifestyle scene with two adults"
          },
          "/portfolio-media/visualizations/chair-family.webp": {
            "pl": "Aranżacja rodzinna w ogrodzie",
            "en": "Family lifestyle scene in a garden"
          }
        }
      },
      {
        "id": 301,
        "slug": "stolik",
        "title": "Stolik ogrodowy z wkładem",
        "titleEn": "Garden table with insert",
        "description": "Widok katalogowy i dwie aranżacje eksponujące wkład na butelkę oraz ażurową formę stolika.",
        "descriptionEn": "A catalog view and two settings highlighting the bottle insert and open-weave construction.",
        "tags": [],
        "thumbnail": "/portfolio-media/visualizations/table-terrace.webp",
        "images": [
          "/portfolio-media/visualizations/table-terrace.webp",
          "/portfolio-media/visualizations/table-product.webp",
          "/portfolio-media/visualizations/table-lifestyle.webp"
        ],
        "imageLabels": {
          "/portfolio-media/visualizations/table-terrace.webp": {
            "pl": "Stolik w aranżacji tarasu",
            "en": "Table in a terrace setting"
          },
          "/portfolio-media/visualizations/table-product.webp": {
            "pl": "Ujęcie katalogowe stolika",
            "en": "Catalog-style table view"
          },
          "/portfolio-media/visualizations/table-lifestyle.webp": {
            "pl": "Stolik w aranżacji z osobami",
            "en": "Table in a lifestyle scene"
          }
        }
      }
    ]
  },
  {
    "id": "produkt",
    "title": {
      "pl": "Retusz i reklama produktowa",
      "en": "Product retouching and advertising"
    },
    "description": {
      "pl": "Prezentacja produktu w kontrolowanym kadrze, modyfikacja wizualna oraz sezonowa komunikacja reklamowa.",
      "en": "Controlled product views, visual modification and seasonal advertising."
    },
    "projects": [
      {
        "id": 400,
        "slug": "dozownik",
        "title": "Dozownik i uchwyt ścienny",
        "titleEn": "Soap dispenser and wall holder",
        "description": "Wizualizacja zestawu z czarną butelką Möller Spa i uchwytem, zestawiona z dwoma zdjęciami referencyjnymi PRIJA / GFL.",
        "descriptionEn": "A visual of a black Möller Spa bottle and wall holder alongside two PRIJA / GFL reference photographs.",
        "tags": [],
        "thumbnail": "/portfolio-media/visualizations/dispenser-result.webp",
        "images": [
          "/portfolio-media/visualizations/dispenser-result.webp",
          "/portfolio-media/visualizations/dispenser-reference-1.webp",
          "/portfolio-media/visualizations/dispenser-reference-2.webp"
        ],
        "imageLabels": {
          "/portfolio-media/visualizations/dispenser-result.webp": {
            "pl": "Wizualizacja Möller Spa: dozownik i uchwyt",
            "en": "Möller Spa visual: dispenser and holder"
          },
          "/portfolio-media/visualizations/dispenser-reference-1.webp": {
            "pl": "Zdjęcie referencyjne PRIJA / GFL – aranżacja łazienki",
            "en": "PRIJA / GFL reference photo – bathroom setting"
          },
          "/portfolio-media/visualizations/dispenser-reference-2.webp": {
            "pl": "Zdjęcie referencyjne PRIJA / GFL – detal uchwytu",
            "en": "PRIJA / GFL reference photo – holder detail"
          }
        }
      },
      {
        "id": 401,
        "slug": "odmrazacz",
        "title": "Glimmerstone – reklama zimowa",
        "titleEn": "Glimmerstone – winter advertising",
        "description": "Kompozycje reklamowe z lodem, śniegiem i produktami w bagażniku, uzupełnione pionową animacją padającego śniegu.",
        "descriptionEn": "Winter advertising scenes with ice, snow and products in a car trunk, alongside a portrait-format snowfall animation.",
        "tags": [],
        "thumbnail": "/portfolio-media/visualizations/winter-spray.webp",
        "images": [
          "/portfolio-media/visualizations/winter-spray.webp",
          "/portfolio-media/visualizations/winter-canister.webp",
          "/portfolio-media/visualizations/glimmerstone-winter-duo.webp"
        ],
        "imageLabels": {
          "/portfolio-media/visualizations/winter-spray.webp": {
            "pl": "Grafika reklamowa z butelką i kryształami lodu",
            "en": "Advertisement with spray bottle and ice crystals"
          },
          "/portfolio-media/visualizations/winter-canister.webp": {
            "pl": "Grafika reklamowa z kanistrem na tle oszronionej szyby",
            "en": "Canister advertisement with a frosted windscreen"
          },
          "/portfolio-media/visualizations/glimmerstone-winter-duo.webp": {
            "pl": "Odmrażacz i płyn do spryskiwaczy – aranżacja samochodowa",
            "en": "De-icer and washer fluid in a car setting"
          }
        },
        "video": "/portfolio-media/visualizations/glimmerstone-snow.mp4",
        "videoAspect": "portrait"
      },
      {
        "id": 402,
        "slug": "glimmerstone-basic",
        "title": "Glimmerstone – linia Basic",
        "titleEn": "Glimmerstone – Basic line",
        "description": "Aranżacje płynu do naczyń, szamponu i mydła z różnymi scenografiami, akcentami kolorystycznymi i widocznymi etykietami.",
        "descriptionEn": "Dishwashing liquid, shampoo and soap styled in different settings, with coordinated color accents and clear packaging labels.",
        "tags": [],
        "thumbnail": "/portfolio-media/visualizations/glimmerstone-lime.webp",
        "images": [
          "/portfolio-media/visualizations/glimmerstone-lime.webp",
          "/Glimmerstone1.png",
          "/Glimmerstone2.png"
        ],
        "imageLabels": {
          "/portfolio-media/visualizations/glimmerstone-lime.webp": {
            "pl": "Wizualizacja płynu do naczyń w cytrusowej aranżacji",
            "en": "Dishwashing liquid in a citrus-themed setting"
          },
          "/Glimmerstone1.png": {
            "pl": "Szampon Classic Clean – wizualizacja salonu",
            "en": "Classic Clean shampoo – salon visual"
          },
          "/Glimmerstone2.png": {
            "pl": "Mydło Fresh Mango – grafika reklamowa",
            "en": "Fresh Mango soap – advertising visual"
          }
        }
      }
    ]
  },
  {
    "id": "swieta",
    "title": {
      "pl": "Banery świąteczne i kampanie sezonowe",
      "en": "Christmas banners and seasonal campaigns"
    },
    "description": {
      "pl": "Grafiki sprzedażowe i prezentowe łączące wizualizacje produktów, typografię i komunikację cenową.",
      "en": "Seasonal sales and gift graphics combining product imagery, typography and price messaging."
    },
    "projects": [
      {
        "id": 500,
        "slug": "swiateczna-sprzedaz",
        "title": "Banery sezonowe – Glimmerstone i pościel",
        "titleEn": "Seasonal banners – Glimmerstone and bedding",
        "description": "Kwadratowe grafiki promocyjne z zimowymi motywami, wyróżnieniem cen oraz wyraźnym wezwaniem do działania.",
        "descriptionEn": "Square promotional graphics with winter motifs, highlighted prices and clear calls to action.",
        "tags": [],
        "thumbnail": "/portfolio-media/visualizations/holiday-deicer.webp",
        "images": [
          "/portfolio-media/visualizations/holiday-deicer.webp",
          "/portfolio-media/visualizations/holiday-bedding.webp"
        ],
        "imageLabels": {
          "/portfolio-media/visualizations/holiday-deicer.webp": {
            "pl": "Zimowy baner promocyjny Glimmerstone – odmrażacze",
            "en": "Glimmerstone winter promotional banner – de-icers"
          },
          "/portfolio-media/visualizations/holiday-bedding.webp": {
            "pl": "Świąteczny baner z wzorami pościeli",
            "en": "Christmas bedding promotional banner"
          }
        }
      },
      {
        "id": 501,
        "slug": "moller-christmas",
        "title": "Möller Spa – kampania prezentowa",
        "titleEn": "Möller Spa – gift campaign",
        "description": "Wizualizacja zestawu prezentowego oraz dwie wersje banera świątecznego, dopasowane do różnych proporcji ekranu.",
        "descriptionEn": "Gift-set imagery and two Christmas banner formats suited to different screen proportions.",
        "tags": [],
        "thumbnail": "/portfolio-media/visualizations/moller-gift.webp",
        "images": [
          "/portfolio-media/visualizations/moller-gift.webp",
          "/portfolio-media/visualizations/holiday-moller-mobile.webp",
          "/portfolio-media/visualizations/holiday-moller-wide.webp"
        ],
        "imageLabels": {
          "/portfolio-media/visualizations/moller-gift.webp": {
            "pl": "Zestaw prezentowy Möller Spa – zdjęcie produktowe",
            "en": "Möller Spa gift set – product image"
          },
          "/portfolio-media/visualizations/holiday-moller-mobile.webp": {
            "pl": "Baner prezentowy Möller Spa – wersja mobilna",
            "en": "Möller Spa gift banner – mobile format"
          },
          "/portfolio-media/visualizations/holiday-moller-wide.webp": {
            "pl": "Baner prezentowy Möller Spa – szeroki format",
            "en": "Möller Spa gift banner – wide format"
          }
        }
      }
    ]
  }
];
