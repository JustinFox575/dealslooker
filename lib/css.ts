import { currentPrice } from "./format";
import type { Copy, Deal } from "./types";
import { cssRegions, isCssRegion, regionalOrigin, type CssRegionId } from "./markets";
import { bySales, filterDeals } from "./queries";

export type { CssRegionId };
export { cssRegions, isCssRegion };

/**
 * CSS taxonomy sourced from PartnerBoost + Levanta Amazon browse names
 * already in the EU catalog (DE/FR/IT/ES). Add a category here and the hub,
 * /css/[slug], and /api/feeds/[region]/[slug] pick it up.
 *
 * Matching: keywords first (leaf names in 4 languages), then English site
 * buckets. Home is leftover only.
 */
export type CssCategory = {
  slug: string;
  name: Copy;
  blurb: Copy;
  googleProductCategory: string;
  catalog: string[];
  keywords: string[];
  group: string;
  kind: "leaf" | "department";
};

export const cssGroups: { id: string; name: Copy }[] = [
  { id: "electronics", name: { en: "Electronics", es: "Electrónica", de: "Elektronik", fr: "Électronique", it: "Elettronica" } },
  { id: "home", name: { en: "Home", es: "Hogar", de: "Haushalt", fr: "Maison", it: "Casa" } },
  { id: "kitchen", name: { en: "Kitchen", es: "Cocina", de: "Küche", fr: "Cuisine", it: "Cucina" } },
  { id: "baby", name: { en: "Baby", es: "Bebé", de: "Baby", fr: "Bébé", it: "Bimbo" } },
  { id: "beauty", name: { en: "Beauty & health", es: "Belleza y salud", de: "Beauty & Gesundheit", fr: "Beauté et santé", it: "Bellezza e salute" } },
  { id: "pets", name: { en: "Pets", es: "Mascotas", de: "Haustiere", fr: "Animaux", it: "Animali" } },
  { id: "outdoor", name: { en: "Garden, sport & auto", es: "Jardín, deporte y auto", de: "Garten, Sport & Auto", fr: "Jardin, sport et auto", it: "Giardino, sport e auto" } },
  { id: "more", name: { en: "More departments", es: "Más departamentos", de: "Weitere Abteilungen", fr: "Autres rayons", it: "Altri reparti" } },
];

function cssCat(
  slug: string,
  name: Copy,
  google: string,
  keywords: string[],
  extra: { catalog?: string[]; group: string; kind?: "leaf" | "department" },
): CssCategory {
  return {
    slug,
    name,
    blurb: {
      en: `${name.en} listed for EU comparison shopping.`,
      de: `${name.de} für den EU-Preisvergleich.`,
      es: `${name.es} para el comparador de la UE.`,
      fr: `${name.fr} pour le comparateur UE.`,
      it: `${name.it} per il comparatore UE.`,
    },
    googleProductCategory: google,
    catalog: extra.catalog ?? [],
    keywords,
    group: extra.group,
    kind: extra.kind ?? "leaf",
  };
}

export const cssCategories: CssCategory[] = [
  cssCat(
    "robot-vacuums",
    { en: "Robot vacuums", es: "Robots aspiradores", de: "Staubsaugroboter", fr: "Robots aspirateurs", it: "Aspirapolvere robot" },
    "619",
    ["staubsaugroboter", "robots aspirateurs", "aspirapolvere robot", "robots aspiradores", "robot vacuum", "saugroboter"],
    { group: "home" },
  ),
  cssCat(
    "stick-vacuums",
    { en: "Stick vacuums", es: "Aspiradoras escoba", de: "Stabstaubsauger", fr: "Aspirateurs balais", it: "Aspirapolvere verticale" },
    "619",
    [
      "stabstaubsauger",
      "elektrische kehrbesen",
      "aspirateurs balais",
      "aspirapolvere verticale",
      "aspiradoras verticales",
      "aspiradoras escoba",
      "scope elettriche",
      "stick vacuum",
      "aspirateurs traîneaux",
    ],
    { group: "home" },
  ),
  cssCat(
    "wet-dry-vacs",
    { en: "Wet/dry vacuums", es: "Aspiradoras de agua", de: "Nass-/Trockensauger", fr: "Aspirateurs eau et poussière", it: "Aspiratori solidi-liquidi" },
    "619",
    ["nass-/trockensauger", "nass/trockensauger", "aspirateurs eau et poussière", "aspiratori solidi-liquidi", "wet/dry", "wet dry vac"],
    { group: "home" },
  ),
  cssCat(
    "security-cameras",
    { en: "Security cameras", es: "Cámaras de seguridad", de: "Überwachungskameras", fr: "Caméras de surveillance", it: "Telecamere di sorveglianza" },
    "152",
    [
      "überwachungskamera",
      "videoüberwachung",
      "überwachungs-nvr",
      "nvr-sets",
      "dvr-videoüberwachung",
      "kit di sorveglianza",
      "caméras statiques",
      "caméras dômes",
      "caméras dome",
      "bullet camera",
      "dom camera",
      "cámaras bala",
      "cámaras en domo",
      "équipements vidéosurveillance",
      "sistemas seguridad para la maison",
      "sistemi di allarme",
    ],
    { group: "electronics" },
  ),
  cssCat(
    "video-doorbells",
    { en: "Video doorbells", es: "Timbres con vídeo", de: "Video-Türklingeln", fr: "Sonnettes vidéo", it: "Citofoni video" },
    "201",
    ["video-türklingel", "videotürklingel", "sonnettes vidéo", "timbres con vídeo", "citofoni"],
    { group: "electronics" },
  ),
  cssCat(
    "dash-cams",
    { en: "Dash cams", es: "Cámaras de salpicadero", de: "Autokameras", fr: "Caméras de bord", it: "Videocamere da cruscotto" },
    "852",
    [
      "autokamera",
      "dashcam",
      "dash cam",
      "videocamera da cruscotto",
      "caméra de bord",
      "caméras embarquées",
      "sistemas de cámara con soporte para salpicadero",
    ],
    { group: "outdoor" },
  ),
  cssCat(
    "thermal-cameras",
    { en: "Thermal cameras", es: "Cámaras térmicas", de: "Wärmebildkameras", fr: "Caméras thermiques", it: "Termocamere" },
    "152",
    ["termocamere", "termográficas", "imageurs thermiques", "wärmebild", "thermal camera"],
    { group: "electronics" },
  ),
  cssCat(
    "action-cameras",
    { en: "Action cameras & drones", es: "Cámaras de acción y drones", de: "Actioncams & Drohnen", fr: "Caméras d'action et drones", it: "Action cam e droni" },
    "152",
    ["action camera", "cámaras deportivas", "drohnen", "drones", "droni", "actioncam"],
    { group: "electronics" },
  ),
  cssCat(
    "headphones",
    { en: "Headphones", es: "Auriculares", de: "Kopfhörer", fr: "Écouteurs", it: "Cuffie" },
    "249",
    [
      "kopfhörer",
      "ohrhörer",
      "auriculares",
      "écouteurs",
      "cuffie",
      "casque audio",
      "casques bluetooth",
      "open-ear",
      "conduction osseuse",
      "conduzione ossea",
      "oído abierto",
      "noise-cancelling",
    ],
    { group: "electronics" },
  ),
  cssCat(
    "speakers",
    { en: "Speakers", es: "Altavoces", de: "Lautsprecher", fr: "Enceintes", it: "Casse" },
    "233",
    [
      "bluetooth-lautsprecher",
      "tragbare bluetooth",
      "enceintes portables",
      "casse portatili",
      "altavoces portátiles",
      "pc-lautsprecher",
      "enceintes pc",
      "equipos de altavoces",
      "home cinema",
      "heimkino",
    ],
    { group: "electronics" },
  ),
  cssCat(
    "projectors",
    { en: "Projectors", es: "Proyectores", de: "Beamer", fr: "Vidéoprojecteurs", it: "Proiettori" },
    "386",
    ["beamer", "vidéoprojecteurs", "videoprojecteurs", "proiettori", "proyectores", "écrans de projection"],
    { group: "electronics" },
  ),
  cssCat(
    "cameras",
    { en: "Cameras", es: "Cámaras", de: "Digitalkameras", fr: "Appareils photo", it: "Fotocamere" },
    "152",
    ["digitalkameras", "camcorder", "videorekorder", "lenti per cellulare", "lentes para móviles", "vorsatzlinsen"],
    { group: "electronics" },
  ),
  cssCat(
    "power-stations",
    { en: "Power stations", es: "Estaciones de energía", de: "Generatoren", fr: "Groupes électrogènes", it: "Generatori" },
    "127",
    [
      "generatoren",
      "generatori",
      "generadores",
      "groupes éléctrogènes",
      "groupes électrogènes",
      "tragbare kraftwerke",
      "generatori e alimentatori",
    ],
    { group: "electronics" },
  ),
  cssCat(
    "power-banks",
    { en: "Power banks", es: "Baterías externas", de: "Externe Akkus", fr: "Batteries externes", it: "Powerbank" },
    "276",
    ["externe akkus", "batteries externes", "cargadores portátiles", "caricabatterie portatile", "powerbank", "power bank"],
    { group: "electronics" },
  ),
  cssCat(
    "chargers",
    { en: "Chargers", es: "Cargadores", de: "Ladegeräte", fr: "Chargeurs", it: "Caricabatterie" },
    "276",
    [
      "ladegeräte",
      "ladegerät",
      "ladestationen",
      "chargeurs secteur",
      "chargeurs et adaptateurs",
      "cargadores de red",
      "cargadores y adaptadores",
      "caricabatterie da muro",
      "caricatori e adattatori",
      "caricatori e alimentatori",
      "induktionsladegerät",
      "cargadores por inducción",
    ],
    { group: "electronics" },
  ),
  cssCat(
    "usb-cables",
    { en: "USB cables & hubs", es: "Cables y hubs USB", de: "USB-Kabel & Hubs", fr: "Câbles et hubs USB", it: "Cavi e hub USB" },
    "259",
    [
      "usb-kabel",
      "câbles usb",
      "cables usb",
      "cavi usb",
      "usb-hubs",
      "usb hub",
      "hubs usb",
      "cables lightning",
      "cavi lightning",
      "hdmi",
      "displayport",
      "sujetacables",
      "attache-câbles",
      "dockingstationen",
      "docking station",
    ],
    { group: "electronics" },
  ),
  cssCat(
    "mini-pc",
    { en: "Mini PCs & tablets", es: "Mini PC y tablets", de: "Mini-PCs & Tablets", fr: "Mini PC et tablettes", it: "Mini PC e tablet" },
    "325",
    ["mini pc", "mini-pcs", "tablet pc"],
    { group: "electronics" },
  ),
  cssCat(
    "monitor-arms",
    { en: "Monitor arms", es: "Brazos de monitor", de: "Monitorarme", fr: "Bras de moniteur", it: "Bracci per monitor" },
    "305",
    ["monitorarm", "brazos de monitor", "monitor arm"],
    { group: "electronics" },
  ),
  cssCat(
    "tv-mounts",
    { en: "TV mounts", es: "Soportes para TV", de: "TV-Halterungen", fr: "Supports TV", it: "Supporti TV" },
    "305",
    ["wand- & deckenhalterungen", "soportes de pared y techo para tv", "soportes de pie para tv", "supports muraux"],
    { group: "electronics" },
  ),
  cssCat(
    "led-lighting",
    { en: "LED lighting", es: "Iluminación LED", de: "LED-Beleuchtung", fr: "Éclairage LED", it: "Illuminazione LED" },
    "594",
    [
      "led lampen",
      "lampadine a led",
      "ampoules led",
      "rubans à led",
      "tiras led",
      "led streifen",
      "nastri led",
      "strisce led",
      "wlan-lampen",
      "lampadine wi-fi",
      "bombillas wi-fi",
      "ampoules wi-fi",
      "beleuchtungsvorrichtungen",
      "deckenleuchten",
      "plafoniere",
      "plafonniers",
      "standleuchten",
      "lampadaires",
      "lámparas de pie",
      "catene luminose",
      "stimmungslichter",
      "iluminación de ambiente",
      "dauerlicht",
      "programmierbar",
      "programable",
      "programmabile",
      "interruttori luci",
      "reguladores de intensidad",
      "prises connectées",
    ],
    { group: "home" },
  ),
  cssCat(
    "flashlights",
    { en: "Flashlights", es: "Linternas", de: "Taschenlampen", fr: "Lampes de poche", it: "Torce" },
    "116",
    ["taschenlampen", "stirnlampen", "lampes frontales", "linternas frontales", "lanternes électriques", "elektrische laternen", "torce elettriche", "lampade da testa"],
    { group: "home" },
  ),
  cssCat(
    "3d-printing",
    { en: "3D printing", es: "Impresión 3D", de: "3D-Druck", fr: "Impression 3D", it: "Stampa 3D" },
    "345",
    [
      "filament-3d",
      "3d-druck",
      "filamenti per stampanti 3d",
      "materiales de impresión 3d",
      "matériaux d'impression 3d",
      "stampanti 3d",
      "impresoras 3d",
      "imprimantes 3d",
      "liquidi per stampanti 3d",
      "flüssige 3d",
    ],
    { group: "electronics" },
  ),
  cssCat(
    "smartwatches",
    { en: "Smartwatches", es: "Smartwatches", de: "Smartwatches", fr: "Montres connectées", it: "Smartwatch" },
    "201",
    ["smartwatch", "activity tracker", "tecnología para vestir", "tragbare technologie"],
    { group: "electronics" },
  ),
  cssCat(
    "routers",
    { en: "Routers & mesh", es: "Routers y mesh", de: "Router & Mesh", fr: "Routeurs et mesh", it: "Router e mesh" },
    "345",
    ["routers", "routeurs", "router", "wifi mesh", "sistemas wifi mesh", "sistemi di rete", "netzgebundene systeme", "switches et hubs"],
    { group: "electronics" },
  ),
  cssCat(
    "smoke-detectors",
    { en: "Smoke detectors", es: "Detectores de humo", de: "Rauchmelder", fr: "Détecteurs de fumée", it: "Rilevatori di fumo" },
    "201",
    ["rauchmelder", "détecteurs de fumée", "rilevatori di monossido", "smoke detector"],
    { group: "home" },
  ),
  cssCat(
    "air-purifiers",
    { en: "Air purifiers", es: "Purificadores de aire", de: "Luftreiniger", fr: "Purificateurs d'air", it: "Purificatori d'aria" },
    "206",
    ["luftreiniger", "purificateurs d'air", "depolveratori e purificatori", "deshumidificadores", "air purifier"],
    { group: "home" },
  ),
  cssCat(
    "water-filters",
    { en: "Water filters", es: "Filtros de agua", de: "Wasserfilter", fr: "Filtres à eau", it: "Filtri acqua" },
    "2873",
    [
      "wasserfilter",
      "wasseraufbereiter",
      "wasserhahnfilter",
      "filtri sottotop",
      "filtres sous éviers",
      "jarras con filtro",
      "filtros y descalcificadores",
      "cartuchos de filtrado",
    ],
    { group: "kitchen" },
  ),
  cssCat(
    "kitchen-knives",
    { en: "Kitchen knives", es: "Cuchillos de cocina", de: "Küchenmesser", fr: "Couteaux de cuisine", it: "Coltelli da cucina" },
    "668",
    ["kochmesser", "küchenmessersets", "santoku", "brotmesser", "filetiermesser", "usuba", "nakiri"],
    { group: "kitchen" },
  ),
  cssCat(
    "air-fryers",
    { en: "Air fryers & pans", es: "Freidoras y sartenes", de: "Heißluftfritteusen & Pfannen", fr: "Friteuses et poêles", it: "Friggitrici e padelle" },
    "730",
    [
      "heißluftfritteusen",
      "freidoras de aire",
      "friggitrici ad aria",
      "tiegelfritteusen",
      "brat- & universalpfannen",
      "crepe-pfannen",
      "air fryer",
    ],
    { group: "kitchen" },
  ),
  cssCat(
    "coffee-makers",
    { en: "Coffee & kettles", es: "Café y hervidores", de: "Kaffee & Wasserkocher", fr: "Café et bouilloires", it: "Caffè e bollitori" },
    "730",
    ["caffettiere", "cafetières", "hervidores eléctricos", "espresso", "mini-öfen", "micro-ondes"],
    { group: "kitchen" },
  ),
  cssCat(
    "hair-care",
    { en: "Hair dryers & shavers", es: "Secadores y afeitadoras", de: "Haartrockner & Rasierer", fr: "Sèche-cheveux et rasoirs", it: "Asciugacapelli e rasoi" },
    "486",
    [
      "haartrockner",
      "sèche-cheveux",
      "secadores de pelo",
      "asciugacapelli",
      "stylingbürsten",
      "rasoi a lamina",
      "rasoirs à grille",
      "afeitadoras eléctricas",
      "rasoi elettrici",
      "folienrasierer",
      "gesichtsroller",
      "gellack",
      "cuidado de uñas",
      "cura della pelle",
    ],
    { group: "beauty" },
  ),
  cssCat(
    "oral-care",
    { en: "Oral care", es: "Cuidado bucal", de: "Mundpflege", fr: "Soin dentaire", it: "Igiene orale" },
    "526",
    ["spazzolini", "cepillos de dientes", "testine di ricambio", "toothbrush", "zahnbürste"],
    { group: "beauty" },
  ),
  cssCat(
    "body-scales",
    { en: "Body scales", es: "Básculas corporales", de: "Körperwaagen", fr: "Balances corporelles", it: "Bilance corporee" },
    "500",
    ["körperanalysewaagen", "básculas digitales", "bilance", "body composition", "körperwaage"],
    { group: "beauty" },
  ),
  cssCat(
    "massage",
    { en: "Massagers", es: "Masajeadores", de: "Massagegeräte", fr: "Appareils de massage", it: "Massaggiatori" },
    "500",
    ["massagegeräte", "massaggiatori", "masajeadores", "fußmassage", "handmassage", "infrarottherapie"],
    { group: "beauty" },
  ),
  cssCat(
    "breast-pumps",
    { en: "Breast pumps", es: "Sacaleches", de: "Milchpumpen", fr: "Tire-laits", it: "Tiralatte" },
    "548",
    [
      "tiralatte",
      "tire-laits",
      "sacaleches",
      "brustpumpen",
      "flaschenwärmer",
      "calienta biberones",
      "scalda e raffredda biberon",
      "contenitori per latte materno",
      "creme per capezzoli",
      "dischetti assorbilatte",
    ],
    { group: "baby" },
  ),
  cssCat(
    "baby-carriers",
    { en: "Baby carriers", es: "Portabebés", de: "Babytragen", fr: "Porte-bébés", it: "Marsupi" },
    "548",
    [
      "porte-bébés",
      "porteadores para bebés",
      "neonati e bambini marsupi",
      "marsupi a fascia",
      "fulares portabebé",
      "echarpes de portage",
      "babytragen",
    ],
    { group: "baby" },
  ),
  cssCat(
    "baby-sleep",
    { en: "Baby sleep", es: "Sueño del bebé", de: "Babyschlaf", fr: "Sommeil bébé", it: "Sonno neonato" },
    "548",
    [
      "gigoteuses",
      "sacchi nanna",
      "couvertures d’emmaillotage",
      "couvertures d'emmaillotage",
      "mantas envolventes",
      "copertine avvolgenti",
      "einschlafhilfen",
      "ayuda para dormir",
      "barreras para puertas",
      "chaises hautes",
    ],
    { group: "baby" },
  ),
  cssCat(
    "pet-litter",
    { en: "Cat litter boxes", es: "Cajas de arena", de: "Katzentoiletten", fr: "Maisons de toilette", it: "Lettiera" },
    "2",
    [
      "katzentoiletten",
      "cajas de arena",
      "maisons de toilette",
      "contenitori per lettiere",
      "litières",
      "sabbia e lettiere",
      "bacs à litière",
      "árboles para gatos",
    ],
    { group: "pets" },
  ),
  cssCat(
    "pet-feeders",
    { en: "Pet feeders", es: "Comederos automáticos", de: "Futterautomaten", fr: "Distributeurs automatiques", it: "Distributori automatici" },
    "2",
    [
      "distributori automatici di cibo",
      "distributeurs automatiques de nourriture",
      "comederos automáticos",
      "fontanelle",
      "fontaines",
      "distributori d'acqua",
    ],
    { group: "pets" },
  ),
  cssCat(
    "lawn-robots",
    { en: "Robot lawn mowers", es: "Robots cortacésped", de: "Mähroboter", fr: "Tondeuses robot", it: "Tagliaerba robot" },
    "689",
    ["mähroboter", "tagliaerba robot", "tondeuses robot", "robots cortacéspedes"],
    { group: "outdoor" },
  ),
  cssCat(
    "solar",
    { en: "Solar panels", es: "Paneles solares", de: "Solarmodule", fr: "Panneaux solaires", it: "Pannelli solari" },
    "298",
    ["solarmodule", "panneaux solaires", "pannelli solari", "monocristalline", "netzwechselrichter", "inverter ibridi"],
    { group: "electronics" },
  ),
  cssCat(
    "obd-tools",
    { en: "OBD-II tools", es: "Diagnóstico OBD-II", de: "OBD-II", fr: "Outils OBD-II", it: "Strumenti OBD-II" },
    "887",
    ["obd-ii", "obd ii", "diagnostici per motore", "outils diagnostics", "sistemas de diagnóstico del motor"],
    { group: "outdoor" },
  ),
  cssCat(
    "jump-starters",
    { en: "Jump starters", es: "Arrancadores", de: "Starthilfegeräte", fr: "Boosters de batterie", it: "Avviatori di emergenza" },
    "887",
    ["starthilfegeräte", "arrancadores", "avviatori di emergenza", "jump starter", "notstrom"],
    { group: "outdoor" },
  ),
  cssCat(
    "pool-cleaners",
    { en: "Pool cleaners", es: "Limpiafondos", de: "Poolroboter", fr: "Robots de piscine", it: "Pulitori per piscine" },
    "689",
    ["limpiafondos", "pulitori automatici per piscine", "nettoyage automatique pour piscine", "poolroboter"],
    { group: "outdoor" },
  ),
  cssCat(
    "appliances",
    { en: "Appliances", es: "Electrodomésticos", de: "Haushaltsgeräte", fr: "Électroménager", it: "Elettrodomestici" },
    "604",
    ["wärmepumpentrockner", "lavatrici", "frigoríficos mini", "eiswürfelmaschinen", "máquinas para hacer hielo", "appliances"],
    { catalog: ["Appliances"], group: "home", kind: "department" },
  ),
  cssCat(
    "desks",
    { en: "Desks", es: "Escritorios", de: "Schreibtische", fr: "Bureaux", it: "Scrivanie" },
    "636",
    ["schreibtische", "escritorios", "bureaux", "computertische", "postes de travail informatiques"],
    { group: "home" },
  ),
  cssCat(
    "office-chairs",
    { en: "Office chairs", es: "Sillas de escritorio", de: "Bürostühle", fr: "Chaises de bureau", it: "Sedie da ufficio" },
    "636",
    ["bürostühle", "sillas de escritorio", "schreibtischstühle"],
    { group: "home" },
  ),
  cssCat(
    "rugs",
    { en: "Rugs", es: "Alfombras", de: "Teppiche", fr: "Tapis", it: "Tappeti" },
    "594",
    ["teppiche", "tapis de sol", "tappetini", "läufer"],
    { group: "home" },
  ),
  cssCat(
    "christmas",
    { en: "Christmas trees", es: "Árboles de Navidad", de: "Weihnachtsbäume", fr: "Sapins de Noël", it: "Alberi di Natale" },
    "594",
    ["árboles de navidad", "weihnachtsbaum", "calendarios de adviento", "christmas tree", "xmas"],
    { group: "home" },
  ),
  cssCat(
    "e-mobility",
    { en: "E-bikes & scooters", es: "Bicis y patinetes eléctricos", de: "E-Bikes & Scooter", fr: "Vélos et trottinettes", it: "E-bike e monopattini" },
    "1026",
    ["fat bike", "bici elettriche", "véhicules électriques", "vehículos eléctricos", "patinetes", "elektrische falträder", "elektromobilität"],
    { group: "outdoor" },
  ),
  cssCat(
    "fitness",
    { en: "Fitness", es: "Fitness", de: "Fitness", fr: "Fitness", it: "Fitness" },
    "990",
    [
      "fitnessbikes",
      "bicicletas estáticas",
      "tapis de course",
      "cintas de correr",
      "laufbänder",
      "máquinas de remo",
      "macchine per l’upper body",
      "reformer",
      "trampoline",
      "trampolini",
      "mancuernas",
      "rameurs",
      "rudergeräte",
      "vogatori",
      "steppers",
    ],
    { group: "outdoor" },
  ),
  cssCat(
    "camping",
    { en: "Camping", es: "Camping", de: "Camping", fr: "Camping", it: "Camping" },
    "1011",
    [
      "schlafsack",
      "deckenschlafsäcke",
      "sacchi a pelo",
      "sacos de dormir",
      "tende igloo",
      "tentes dôme",
      "carpas y cenadores",
      "camping-fans",
      "camping e outdoor",
    ],
    { group: "outdoor" },
  ),
  cssCat(
    "fishing",
    { en: "Fishing", es: "Pesca", de: "Angeln", fr: "Pêche", it: "Pesca" },
    "1011",
    ["pesca stivali", "cuissardes", "botas y vadeadores", "stivali da pesca"],
    { group: "outdoor" },
  ),
  cssCat(
    "phone-cases",
    { en: "Phone cases", es: "Fundas de móvil", de: "Handyhüllen", fr: "Coques de téléphone", it: "Cover per cellulare" },
    "264",
    ["handyhüllen", "displayschutz", "handy kfz halterungen", "phone case", "coques de"],
    { group: "electronics" },
  ),
  cssCat(
    "bike-racks",
    { en: "Bike racks", es: "Aparcabicicletas", de: "Fahrradständer", fr: "Râteliers à vélo", it: "Portabiciclette" },
    "1026",
    ["aparcabicicletas", "râteliers à vélo", "fahrradständer", "bike rack"],
    { group: "outdoor" },
  ),
  cssCat(
    "engraving",
    { en: "Engraving tools", es: "Herramientas de grabado", de: "Gravurwerkzeuge", fr: "Outils de gravure", it: "Strumenti per incisione" },
    "632",
    ["gravurwerkzeug", "outils de gravure", "herramientas de grabado", "strumenti per incisione"],
    { group: "outdoor" },
  ),
  cssCat(
    "furniture",
    { en: "Furniture", es: "Muebles", de: "Möbel", fr: "Meubles", it: "Mobili" },
    "436",
    [
      "betten",
      "camas",
      "sofas",
      "divani",
      "fauteuils",
      "sillones",
      "commode",
      "cómodas",
      "espejos",
      "miroirs",
      "estanterías",
      "bibliothèques",
      "librerías",
      "zapateros",
      "armarios para zapatos",
      "chaises",
      "buffets",
      "mesillas",
    ],
    { group: "home" },
  ),

  cssCat(
    "baby",
    { en: "Baby", es: "Bebé", de: "Baby", fr: "Bébé", it: "Bimbo" },
    "537",
    ["baby", "kinderwagen", "wickel", "puériculture", "prima infanzia", "chaises hautes", "trona"],
    { catalog: ["Baby"], group: "more", kind: "department" },
  ),
  cssCat(
    "beauty",
    { en: "Beauty", es: "Belleza", de: "Beauty", fr: "Beauté", it: "Bellezza" },
    "469",
    ["beauty", "kosmetik", "grundierung", "make-up"],
    { catalog: ["Beauty"], group: "more", kind: "department" },
  ),
  cssCat(
    "health",
    { en: "Health", es: "Salud", de: "Gesundheit", fr: "Santé", it: "Salute" },
    "491",
    ["gesundheit", "blutdruck", "hygiène et santé"],
    { catalog: ["Health"], group: "more", kind: "department" },
  ),
  cssCat(
    "pets",
    { en: "Pets", es: "Mascotas", de: "Haustiere", fr: "Animaux", it: "Animali" },
    "2",
    ["haustier", "tierbedarf", "animalerie", "prodotti per animali", "heimtierurindetektoren"],
    { catalog: ["Pets", "Pet Supplies"], group: "more", kind: "department" },
  ),
  cssCat(
    "auto",
    { en: "Auto", es: "Coche", de: "Auto", fr: "Auto", it: "Auto" },
    "888",
    ["automotive", "auto & moto", "auto e moto", "coche y moto", "kfz", "motorrad", "chargeurs pour automobile", "cargadores de coches"],
    { catalog: ["Automotive"], group: "more", kind: "department" },
  ),
  cssCat(
    "toys",
    { en: "Toys", es: "Juguetes", de: "Spielzeug", fr: "Jouets", it: "Giocattoli" },
    "1239",
    ["spielzeug", "jeux et jouets", "giochi e giocattoli", "juguetes"],
    { catalog: ["Toys"], group: "more", kind: "department" },
  ),
  cssCat(
    "sports",
    { en: "Sports", es: "Deporte", de: "Sport", fr: "Sport", it: "Sport" },
    "499",
    ["sport & freizeit", "sports et loisirs", "sport e tempo libero", "deportes y aire libre"],
    { catalog: ["Sports"], group: "more", kind: "department" },
  ),
  cssCat(
    "grocery",
    { en: "Grocery", es: "Alimentación", de: "Lebensmittel", fr: "Épicerie", it: "Alimentari" },
    "430",
    ["lebensmittel", "épicerie", "alimentari", "alimentación y bebidas"],
    { catalog: ["Grocery"], group: "more", kind: "department" },
  ),
  cssCat(
    "garden",
    { en: "Garden", es: "Jardín", de: "Garten", fr: "Jardin", it: "Giardino" },
    "689",
    ["garten", "pflanzenlampe", "wachtumsleuchte", "césped artificial", "serres tunnel"],
    { catalog: ["Garden"], group: "more", kind: "department" },
  ),
  cssCat(
    "tools",
    { en: "Tools", es: "Herramientas", de: "Werkzeug", fr: "Outillage", it: "Utensili" },
    "632",
    ["werkzeug", "werkstatt", "bricolage", "fai da te", "baumarkt"],
    { catalog: ["Tools", "Industrial"], group: "more", kind: "department" },
  ),
  cssCat(
    "kitchen",
    { en: "Kitchen", es: "Cocina", de: "Küche", fr: "Cuisine", it: "Cucina" },
    "638",
    ["küche", "cuisine et maison", "casa e cucina", "hogar y cocina", "cocina"],
    { catalog: ["Kitchen"], group: "more", kind: "department" },
  ),
  cssCat(
    "electronics",
    { en: "Electronics", es: "Electrónica", de: "Elektronik", fr: "Électronique", it: "Elettronica" },
    "222",
    [
      "elektronik",
      "high-tech",
      "elettronica",
      "electrónica",
      "informatique",
      "informática",
      "videobrillen",
      "televisores portátiles",
      "gaming-tastaturen",
      "sistemas integrados",
      "microfoni",
    ],
    { catalog: ["Electronics"], group: "more", kind: "department" },
  ),
  cssCat(
    "office",
    { en: "Office", es: "Oficina", de: "Büro", fr: "Bureau", it: "Ufficio" },
    "922",
    ["bürobedarf", "fournitures de bureau", "cancelleria", "oficina y papelería"],
    { catalog: ["Office"], group: "more", kind: "department" },
  ),
  cssCat(
    "crafts",
    { en: "Crafts", es: "Manualidades", de: "Basteln", fr: "Loisirs créatifs", it: "Hobby creativi" },
    "8",
    ["basteln", "loisirs créatifs", "manualidades", "arts, crafts"],
    { catalog: ["Crafts"], group: "more", kind: "department" },
  ),
  cssCat(
    "home",
    { en: "Home", es: "Hogar", de: "Haushalt", fr: "Maison", it: "Casa" },
    "536",
    ["haushalt", "küche, haushalt", "hogar", "handtücher", "asciugamani"],
    { catalog: ["Home", "Household"], group: "more", kind: "department" },
  ),
];

export function getCssCategory(slug: string | undefined): CssCategory | undefined {
  if (!slug) return undefined;
  return cssCategories.find((category) => category.slug === slug);
}

function haystack(deal: Deal): string {
  return [deal.category, deal.subcategory, deal.title.en, deal.title.de].filter(Boolean).join(" ").toLowerCase();
}

export function cssCategoryForDeal(deal: Deal): CssCategory {
  const text = haystack(deal);
  const catalog = (deal.category || "").toLowerCase();
  const byKeyword = cssCategories.find((category) => category.keywords.some((keyword) => text.includes(keyword)));
  if (byKeyword) return byKeyword;
  if (catalog && catalog !== "home" && catalog !== "household") {
    const byCatalog = cssCategories.find((category) => category.catalog.some((name) => name.toLowerCase() === catalog));
    if (byCatalog) return byCatalog;
  }
  return cssCategories[cssCategories.length - 1];
}

export function dealsForCssCategory(region: CssRegionId, slug: string): Deal[] {
  const category = getCssCategory(slug);
  if (!category) return [];
  return bySales(filterDeals({ region }).filter((deal) => cssCategoryForDeal(deal).slug === slug));
}

export function cssFeedDeals(region: CssRegionId, slug?: string): Deal[] {
  const list = slug ? dealsForCssCategory(region, slug) : bySales(filterDeals({ region }));
  return list.filter((deal) => deal.image && currentPrice(deal) > 0).slice(0, 1000);
}

export function cssCategoryCounts(region: CssRegionId): Record<string, number> {
  const counts: Record<string, number> = Object.fromEntries(cssCategories.map((category) => [category.slug, 0]));
  for (const deal of filterDeals({ region })) {
    counts[cssCategoryForDeal(deal).slug] += 1;
  }
  return counts;
}

export function cssHubGroups(counts: Record<string, number>): Array<{
  id: string;
  name: Copy;
  categories: CssCategory[];
}> {
  return cssGroups
    .map((group) => ({
      id: group.id,
      name: group.name,
      categories: cssCategories.filter((category) => {
        if (category.group !== group.id) return false;
        if (category.kind === "department") return true;
        return (counts[category.slug] || 0) > 0;
      }),
    }))
    .filter((group) => group.categories.length > 0);
}

export function cssFeedUrl(region: CssRegionId, host: string, slug?: string): string {
  const base = `${regionalOrigin(region, host)}/api/feeds/${region}`;
  return slug ? `${base}/${encodeURIComponent(slug)}` : base;
}

export function cssCategoryPath(slug: string): string {
  return `/css/${slug}`;
}
