/** Map Amazon / PB / Levanta text onto the English site aisles used by /categories. */

const RULES = [
  ["Electronics", [
    "elektronik", "electronics", "high-tech", "elettronica", "electrónica", "informatique", "informática",
    "kopfhörer", "ohrhörer", "auriculares", "écouteurs", "cuffie", "headphone", "earbuds",
    "überwachungskamera", "caméras", "bullet camera", "dom camera", "cámaras bala", "nvr", "dashcam", "autokamera",
    "generatoren", "generatori", "generadores", "groupes éléctrogènes", "groupes électrogènes", "power station",
    "usb", "mini pc", "smartwatch", "beamer", "vidéoprojecteur", "proiettori", "proyectores",
    "3d-druck", "filament", "stampanti 3d", "impresoras 3d", "router", "ladegerät", "chargeur", "cargador",
    "charger", "camera", "keyboard", "mouse", "laptop", "tablet pc", "monitorarm",
  ]],
  ["Kitchen", [
    "kitchen", "küche", "cuisine", "cucina", "cocina", "kochmesser", "santoku", "pfanne", "fritteuse",
    "heißluft", "air fryer", "cafetière", "caffettiere", "wasserfilter", "cook", "skillet", "kettle",
  ]],
  ["Baby", [
    "baby", "bébé", "bebé", "puériculture", "prima infanzia", "tiralatte", "tire-laits", "sacaleches",
    "brustpumpe", "porte-bébé", "marsupi", "porteadores", "kinderwagen", "wickel", "gigoteuse",
  ]],
  ["Beauty", [
    "beauty", "beauté", "bellezza", "belleza", "haartrockner", "sèche-cheveux", "secadores", "asciugacapelli",
    "rasoir", "rasoi", "afeitadora", "gellack", "kosmetik", "serum", "fragrance", "stylingbürste",
  ]],
  ["Health", [
    "health", "gesundheit", "santé", "salute", "salud", "körperanalyse", "massage", "infrarot", "wellness", "vitamin",
  ]],
  ["Pets", [
    "pet", "haustier", "animalerie", "mascota", "katzentoilette", "cajas de arena", "litière", "lettiere",
    "pawhut", "comederos",
  ]],
  ["Automotive", [
    "automotive", "auto & moto", "auto e moto", "coche y moto", "obd-ii", "obd ii", "starthilfe",
    "arrancadores", "avviatori", "kfz", "motorrad",
  ]],
  ["Garden", [
    "garden", "garten", "jardin", "giardino", "jardín", "mähroboter", "tagliaerba", "tondeuses robot",
    "cortacésped", "piscine", "limpiafondos", "poolroboter",
  ]],
  ["Sports", [
    "sports", "fitness", "trampoline", "laufband", "tapis de course", "cintas de correr", "camping",
    "schlafsack", "pesca", "patinete", "e-bike", "bici elettriche",
  ]],
  ["Toys", [
    "toys", "spielzeug", "jouets", "giocattoli", "juguetes", "lego", "baustein",
  ]],
  ["Office", [
    "office", "bürobedarf", "cancelleria", "oficina y papelería", "fournitures de bureau",
  ]],
  ["Tools", [
    "tools", "werkzeug", "bricolage", "fai da te", "baumarkt", "gravur", "industrial",
  ]],
  ["Appliances", [
    "appliances", "wärmepumpentrockner", "lavatrici", "électroménager", "electrodomésticos",
  ]],
  ["Grocery", [
    "grocery", "lebensmittel", "épicerie", "alimentari", "alimentación", "pantry",
  ]],
  ["Home", [
    "home", "haushalt", "hogar", "maison", "casa", "teppich", "staubsaug", "möbel", "furniture",
    "schreibtisch", "escritorio", "bureaux", "led lamp", "rauchmelder", "handtuch",
  ]],
];

export function siteCategoryFromText(...parts) {
  const text = parts.filter(Boolean).join(" ").toLowerCase();
  if (!text) return "Home";
  for (const [site, keys] of RULES) {
    if (keys.some((key) => text.includes(key))) return site;
  }
  return "Home";
}

export function householdFrom(category, ...parts) {
  const text = [category, ...parts].filter(Boolean).join(" ").toLowerCase();
  if (category === "Grocery" || /lebensmittel|épicerie|grocery|pantry|alimentari/.test(text)) return "pantry";
  if (category === "Health" || /gesundheit|wellness|vitamin|santé|salute/.test(text)) return "wellness";
  if (/staubsaug|vacuum|aspirador|aspirapolvere|aspirateur|clean|reinig|detergent/.test(text)) return "cleaning";
  return undefined;
}
