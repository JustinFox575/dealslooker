import type { Copy } from "./types";

export type StorySection = {
  heading: Copy;
  paragraphs: Copy[];
  items?: Copy[];
};

export type StoryPage = {
  title: Copy;
  metaTitle?: Copy;
  description: Copy;
  lead: Copy;
  sections: StorySection[];
  links?: { href: string; label: Copy }[];
};

const link = (href: string, label: Copy) => ({ href, label });

export const aboutPage: StoryPage = {
  title: { en: "About Dealslooker", es: "Sobre Dealslooker" },
  metaTitle: { en: "About", es: "Nosotros" },
  description: {
    en: "Dealslooker lists the current price, any promo code, and the store, so you can check a deal before you leave the page.",
    es: "Dealslooker muestra el precio actual, el código si lo hay y la tienda, para que revises la oferta antes de salir.",
  },
  lead: {
    en: "Dealslooker is a deal list for anyone who wants the price, the code, and the catch before they click away.",
    es: "Dealslooker es una lista de ofertas para quien quiere ver el precio, el código y la letra pequeña antes de irse.",
  },
  sections: [
    {
      heading: { en: "What you see on a deal", es: "Qué ves en una oferta" },
      paragraphs: [
        {
          en: "Each card shows the price now, the price it was, and the store that sells it. Open the card for the recent price history. If a code is attached, you can reveal it on that page.",
          es: "Cada ficha muestra el precio de ahora, el precio anterior y la tienda. Ábrela para ver el historial reciente. Si hay un código, se revela en esa misma página.",
        },
      ],
    },
    {
      heading: { en: "Where the shop link goes", es: "A dónde va el enlace de la tienda" },
      paragraphs: [
        {
          en: "A shop link leaves Dealslooker and opens the store. Some links go through Levanta or PartnerBoost, which may pay a commission. The store page is where you confirm the price, because an offer can change after we list it.",
          es: "El enlace sale de Dealslooker y abre la tienda. Algunos enlaces pasan por Levanta o PartnerBoost y pueden generar una comisión. En la tienda confirmas el precio, porque la oferta puede cambiar después de publicarla.",
        },
      ],
    },
    {
      heading: { en: "About the prices on the site", es: "Sobre los precios del sitio" },
      paragraphs: [
        {
          en: "The rows you see today are a starter catalog. Sample codes such as LOOKER10 and LOOKER15 belong to those rows. They are not live codes from Amazon, Walmart, or any other store. They show how a listing is written until a live price feed takes their place.",
          es: "Las filas de hoy son un catálogo inicial. Códigos de ejemplo como LOOKER10 y LOOKER15 pertenecen a esas filas. No son códigos vigentes de Amazon, Walmart ni de ninguna otra tienda. Sirven para mostrar cómo se escribe una ficha hasta que entre una lista de precios en vivo.",
        },
      ],
    },
    {
      heading: { en: "Language and region", es: "Idioma y región" },
      paragraphs: [
        {
          en: "The region control in the header switches the catalog. United States, Canada, UK, Germany, France, Italy, and Spain load PartnerBoost and Levanta offers for that Amazon marketplace. Australia, Saudi Arabia, and Singapore stay empty until those feeds exist. Language can change independently.",
          es: "El control de región de la cabecera cambia el catálogo. Estados Unidos, Canadá, Reino Unido, Alemania, Francia, Italia y España cargan ofertas de PartnerBoost y Levanta de ese Amazon. Australia, Arabia Saudita y Singapur quedan vacíos hasta que haya feed. El idioma se puede cambiar aparte.",
        },
      ],
    },
  ],
  links: [
    link("/top", { en: "Today's top deals", es: "Las mejores de hoy" }),
    link("/promo-codes", { en: "Promo codes", es: "Códigos" }),
    link("/faq", { en: "Questions", es: "Preguntas" }),
  ],
};

export const contactPage: StoryPage = {
  title: { en: "Contact Dealslooker", es: "Contacto" },
  metaTitle: { en: "Contact", es: "Contacto" },
  description: {
    en: "Email contact@dealslooker.com about a broken page, a code that does not match, or a partnership. Report a wrong price from the deal page.",
    es: "Escribe a contact@dealslooker.com si una página falla, un código no coincide o quieres una colaboración. Un precio mal puesto se avisa desde la ficha.",
  },
  lead: {
    en: "A short note is enough. Tell us what you saw, and on which page.",
    es: "Basta una nota corta. Cuéntanos qué viste y en qué página.",
  },
  sections: [
    {
      heading: { en: "Email", es: "Correo" },
      paragraphs: [
        {
          en: "Write to contact@dealslooker.com. Include the product name and the page address. If you are writing about a partnership or the press, say so in the first line so it does not sit with price notes.",
          es: "Escribe a contact@dealslooker.com. Incluye el nombre del producto y la dirección de la página. Si escribes por una colaboración o por prensa, dilo en la primera línea para que no se mezcle con los avisos de precio.",
        },
      ],
    },
    {
      heading: { en: "A price that looks wrong", es: "Un precio que no cuadra" },
      paragraphs: [
        {
          en: "Open the deal and use Report this price. That note stays with the item, which is faster than a general email. Tell us the price you see at the store and the date you checked.",
          es: "Abre la oferta y usa Avisar de este precio. La nota queda junto al producto, y llega antes que un correo general. Dinos el precio que ves en la tienda y el día en que lo miraste.",
        },
      ],
    },
    {
      heading: { en: "What we can and cannot do", es: "Qué podemos hacer" },
      paragraphs: [
        {
          en: "We can fix a page, correct a listing, and answer how the site works. We do not take orders and we cannot change a price on Amazon, Walmart, Target, or any other store. The purchase happens there.",
          es: "Podemos arreglar una página, corregir una ficha y explicar cómo funciona el sitio. No tomamos pedidos y no podemos cambiar un precio en Amazon, Walmart, Target ni en otra tienda. La compra se hace allí.",
        },
      ],
    },
  ],
  links: [
    link("mailto:contact@dealslooker.com", { en: "contact@dealslooker.com", es: "contact@dealslooker.com" }),
    link("/top", { en: "Browse deals", es: "Ver ofertas" }),
    link("/faq", { en: "Common questions", es: "Preguntas frecuentes" }),
  ],
};

export const privacyPage: StoryPage = {
  title: { en: "Privacy at Dealslooker", es: "Privacidad" },
  metaTitle: { en: "Privacy", es: "Privacidad" },
  description: {
    en: "Dealslooker stores a language cookie, a region cookie, and a signed-in session if you create an account. We do not ask for a card number or sell a profile.",
    es: "Dealslooker guarda una cookie de idioma, una de región y, si creas cuenta, una sesión. No pedimos tarjeta ni vendemos un perfil.",
  },
  lead: {
    en: "This page is short on purpose. The site stores very little, and you can clear it yourself.",
    es: "Esta página es corta a propósito. El sitio guarda muy poco, y puedes borrarlo tú.",
  },
  sections: [
    {
      heading: { en: "Cookies on this site", es: "Cookies de este sitio" },
      paragraphs: [
        {
          en: "First-party cookies, set only after you use the control that creates them.",
          es: "Cookies de este sitio, solo después de usar el control que las crea.",
        },
      ],
      items: [
        {
          en: "dl_lang remembers the language you picked.",
          es: "dl_lang recuerda el idioma que elegiste.",
        },
        {
          en: "dl_region remembers the region flag in the header.",
          es: "dl_region recuerda la bandera de región de la cabecera.",
        },
        {
          en: "A signed-in session cookie is set by Dealslooker after you create an account. The account (name, email, password hash) is stored on our server, not at Amazon or another shop.",
          es: "Tras crear una cuenta, Dealslooker guarda una cookie de sesión. La cuenta (nombre, correo, hash de la contraseña) está en nuestro servidor, no en Amazon ni en otra tienda.",
        },
      ],
    },
    {
      heading: { en: "What we do not collect", es: "Qué no pedimos" },
      paragraphs: [
        {
          en: "We do not ask for a card number, and we do not sell a profile of you. A shop link opens the store's own search. From that moment the store's privacy policy applies, not this one.",
          es: "No pedimos el número de tarjeta y no vendemos un perfil tuyo. El enlace de compra abre la búsqueda de la tienda. A partir de ahí rige la privacidad de esa tienda, no esta.",
        },
      ],
    },
    {
      heading: { en: "How to clear it", es: "Cómo borrarlo" },
      paragraphs: [
        {
          en: "Sign out on the account page to end the session. Delete dl_lang and dl_region in your browser to reset the language and the flag. The next visit with a clean browser starts in English, with the United States flag.",
          es: "Sal de la cuenta para terminar la sesión. Borra dl_lang y dl_region en el navegador para reiniciar el idioma y la bandera. La siguiente visita con el navegador limpio empieza en inglés, con la bandera de Estados Unidos.",
        },
      ],
    },
  ],
  links: [
    link("/login", { en: "Sign in", es: "Entrar" }),
    link("/account", { en: "Account", es: "Cuenta" }),
  ],
};

export const appPage: StoryPage = {
  title: { en: "Dealslooker on your phone", es: "Dealslooker en el móvil" },
  metaTitle: { en: "App", es: "App" },
  description: {
    en: "Use Dealslooker in the phone browser today. Search deals, reveal a code, and open the store. A separate app will be listed here when it is ready.",
    es: "Usa Dealslooker en el navegador del móvil. Busca ofertas, revela un código y abre la tienda. Una app aparte se anunciará aquí cuando esté lista.",
  },
  lead: {
    en: "There is no app to install yet. The site is the catalog, and it is meant to be used on a phone.",
    es: "Todavía no hay una app que instalar. El sitio es el catálogo, y está pensado para usarse en el móvil.",
  },
  sections: [
    {
      heading: { en: "What works today", es: "Qué funciona hoy" },
      paragraphs: [
        {
          en: "Search, open a deal, reveal a code, and jump to the store. The homepage mosaic, the shortlists, and the store pages are the same ones you see on a larger screen. Add the site to your home screen if you want it one tap away.",
          es: "Busca, abre una oferta, revela un código y salta a la tienda. El mosaico de la portada, las listas cortas y las páginas de tienda son los mismos que en una pantalla grande. Si quieres, añade el sitio a la pantalla de inicio.",
        },
      ],
    },
    {
      heading: { en: "What an app would add", es: "Qué añadiría una app" },
      paragraphs: [
        {
          en: "A saved list that follows you, and a tap when a price drops. We will put the download on this page when those two things work. Until then, this page will not send you to an empty store listing.",
          es: "Una lista guardada que te siga, y un aviso cuando baje un precio. Pondremos la descarga en esta página cuando esas dos cosas funcionen. Hasta entonces, esta página no te manda a una ficha vacía de la tienda de apps.",
        },
      ],
    },
  ],
  links: [
    link("/", { en: "Back to today's deals", es: "Volver a las ofertas de hoy" }),
    link("/best", { en: "Shortlists", es: "Listas cortas" }),
  ],
};

export const giveawayPage: StoryPage = {
  title: { en: "Weekly giveaway", es: "Sorteo semanal" },
  metaTitle: { en: "Giveaway", es: "Sorteo" },
  description: {
    en: "The Dealslooker weekly giveaway spotlights one catalog item on the homepage. There is no open drawing until this page says so.",
    es: "El sorteo semanal de Dealslooker destaca un producto del catálogo en la portada. No hay un sorteo abierto hasta que esta página lo diga.",
  },
  lead: {
    en: "The green card on the homepage is this week's spotlight. It is a featured deal, not a prize in the mail.",
    es: "La tarjeta verde de la portada es el destacado de esta semana. Es una oferta en portada, no un premio que te llega por correo.",
  },
  sections: [
    {
      heading: { en: "This week's feature", es: "El destacado de esta semana" },
      paragraphs: [
        {
          en: "The current spotlight is the Lumenfold clamp lamp. You can read the listed price and the recent history on its deal page. The homepage button joins that feature. It does not enter you in a drawing.",
          es: "El destacado actual es la lámpara de pinza Lumenfold. En su ficha ves el precio publicado y el historial reciente. El botón de la portada abre ese destacado. No te inscribe en un sorteo.",
        },
      ],
    },
    {
      heading: { en: "When a drawing is actually open", es: "Cuando haya un sorteo de verdad" },
      paragraphs: [
        {
          en: "This page will say so in the first paragraph: the prize, the close date, one entry per person, and that no purchase is required. We will name the winner here after it closes. None of that is open right now.",
          es: "Esta página lo dirá en el primer párrafo: el premio, la fecha de cierre, una participación por persona y que no hace falta comprar. Publicaremos el nombre de quien gane cuando cierre. Ahora mismo nada de eso está abierto.",
        },
      ],
    },
  ],
  links: [
    link("/dp/DL1002LAMP", { en: "See the Lumenfold lamp", es: "Ver la lámpara Lumenfold" }),
    link("/", { en: "Homepage spotlight", es: "Destacado de la portada" }),
  ],
};

export const coverageIntro = {
  title: { en: "Where Dealslooker works", es: "Dónde funciona Dealslooker" },
  metaTitle: { en: "Where it works", es: "Dónde funciona" },
  description: {
    en: "Browse Dealslooker from any country. Each region uses its own PartnerBoost and Levanta catalog, local currency, and Amazon shop links.",
    es: "Entra en Dealslooker desde cualquier país. Cada región usa su propio catálogo de PartnerBoost y Levanta, moneda local y enlaces de Amazon.",
  },
  lead: {
    en: "You can read the site from anywhere. Pick a region in the header to load that marketplace's catalog instead of copying the US list.",
    es: "Puedes leer el sitio desde cualquier lugar. Elige una región en la cabecera para cargar el catálogo de ese marketplace, no una copia de Estados Unidos.",
  },
};

export const shortlistIntro = {
  title: { en: "Deal shortlists", es: "Listas cortas de ofertas" },
  metaTitle: { en: "Shortlists", es: "Listas cortas" },
  description: {
    en: "Dealslooker shortlists are small edited sets: kitchen, home, and under $20. Five deals, lowest current price first.",
    es: "Las listas cortas de Dealslooker son selecciones pequeñas: cocina, hogar y menos de $20. Cinco ofertas, primero el precio más bajo.",
  },
  lead: {
    en: "A shortlist is a handful of deals we would actually open, not every row in the aisle. Five items, lowest current price first.",
    es: "Una lista corta es un puñado de ofertas que sí abriríamos, no todas las filas del pasillo. Cinco productos, primero el precio actual más bajo.",
  },
};

export const faqItems: { q: Copy; a: Copy }[] = [
  {
    q: { en: "What is Dealslooker?", es: "¿Qué es Dealslooker?" },
    a: {
      en: "A catalog of deals. Each listing shows the current price, the earlier price, the store, and a promo code when the row has one. You confirm the offer on the store's own site.",
      es: "Un catálogo de ofertas. Cada ficha muestra el precio actual, el precio anterior, la tienda y un código cuando la fila lo tiene. La oferta se confirma en el sitio de la tienda.",
    },
  },
  {
    q: { en: "Are LOOKER10 and LOOKER15 real store codes?", es: "¿LOOKER10 y LOOKER15 son códigos de tienda?" },
    a: {
      en: "No. They only match rows in this starter catalog. They will not work at Amazon, Walmart, Target, Best Buy, eBay, or Wayfair.",
      es: "No. Solo coinciden con filas de este catálogo inicial. No funcionan en Amazon, Walmart, Target, Best Buy, eBay ni Wayfair.",
    },
  },
  {
    q: { en: "Where does the shop link go?", es: "¿A dónde va el enlace de la tienda?" },
    a: {
      en: "It opens a public search on that store for the product name. There is no affiliate tag on the link. The store page is the one that can take an order.",
      es: "Abre una búsqueda pública en esa tienda con el nombre del producto. El enlace no lleva etiqueta de afiliado. La página de la tienda es la que puede tomar el pedido.",
    },
  },
  {
    q: { en: "What does 90-day low mean?", es: "¿Qué significa mínimo de 90 días?" },
    a: {
      en: "The listed price is the lowest figure in that deal's recent history on Dealslooker. It describes our list, not a promise that every store on the internet is higher.",
      es: "El precio publicado es la cifra más baja del historial reciente de esa oferta en Dealslooker. Describe nuestra lista, no promete que todas las tiendas de internet estén más caras.",
    },
  },
  {
    q: { en: "Do I need an account?", es: "¿Hace falta una cuenta?" },
    a: {
      en: "No. Search, deals, codes, and guides are open. Sign in only if you want a display name stored in a cookie on this browser.",
      es: "No. La búsqueda, las ofertas, los códigos y las guías están abiertos. Entra solo si quieres un nombre visible guardado en una cookie de este navegador.",
    },
  },
  {
    q: { en: "How do I change the language?", es: "¿Cómo cambio el idioma?" },
    a: {
      en: "Open the region control in the header. Pick a country to load that catalog, then pick English, Español, Deutsch, Français, Italiano, or 日本語.",
      es: "Abre el control de región en la cabecera. Elige un país para cargar ese catálogo y luego English, Español, Deutsch, Français, Italiano o 日本語.",
    },
  },
  {
    q: { en: "A price looks wrong. What should I do?", es: "Un precio no cuadra. ¿Qué hago?" },
    a: {
      en: "Open the deal and use Report this price. Include the price you see at the store. For anything that is not tied to one item, email contact@dealslooker.com.",
      es: "Abre la oferta y usa Avisar de este precio. Incluye el precio que ves en la tienda. Si no va ligado a un producto, escribe a contact@dealslooker.com.",
    },
  },
  {
    q: { en: "Is Dealslooker free?", es: "¿Dealslooker es gratis?" },
    a: {
      en: "Yes. Reading the catalog, revealing a sample code, and opening a store search do not require a fee on this site.",
      es: "Sí. Leer el catálogo, revelar un código de ejemplo y abrir la búsqueda de una tienda no tiene coste en este sitio.",
    },
  },
  {
    q: {
      en: "What is CSS on the German and EU sites?",
      es: "¿Qué es CSS en las sedes de Alemania y la UE?",
      de: "Was ist CSS auf den DE- und EU-Seiten?",
    },
    a: {
      en: "CSS means Comparison Shopping Services. The public page is /css. Product feeds are ready. Google CSS ads are not live yet.",
      es: "CSS significa Comparison Shopping Services. La página pública es /css. Los feeds ya están. Los anuncios CSS de Google aún no están activos.",
      de: "CSS heißt Comparison Shopping Services. Die öffentliche Seite ist /css. Produktfeeds sind da. Google-CSS-Anzeigen sind noch nicht live.",
    },
  },
];

export const affiliatePage: StoryPage = {
  title: { en: "Affiliate disclosure", es: "Divulgación de afiliados" },
  metaTitle: { en: "Affiliate Disclosure", es: "Afiliados" },
  description: {
    en: "How Dealslooker shop links work, including Amazon content that can change, and when a commission may apply.",
    es: "Cómo funcionan los enlaces de Dealslooker, incluido el contenido de Amazon que puede cambiar, y cuándo puede haber una comisión.",
  },
  lead: {
    en: "Some pages mention Amazon and other stores. A shop link leaves Dealslooker. This page is the full note behind the line in the footer.",
    es: "Algunas páginas mencionan Amazon y otras tiendas. El enlace de compra sale de Dealslooker. Esta página es la nota completa del pie.",
  },
  sections: [
    {
      heading: { en: "Amazon content", es: "Contenido de Amazon" },
      paragraphs: [
        {
          en: "Certain content that appears on this site comes from Amazon. Titles, prices, and availability are provided as is and can change or disappear at any time. Confirm the offer on Amazon before you buy.",
          es: "Parte del contenido de este sitio proviene de Amazon. Títulos, precios y disponibilidad se ofrecen tal cual y pueden cambiar o desaparecer. Confirma la oferta en Amazon antes de comprar.",
        },
      ],
    },
    {
      heading: { en: "Commissions", es: "Comisiones" },
      paragraphs: [
        {
          en: "Shop links may go through Levanta or PartnerBoost. Dealslooker may earn a commission on qualifying purchases. The price you pay is the store's price. Confirm it on the store page before you buy.",
          es: "Los enlaces de compra pueden pasar por Levanta o PartnerBoost. Dealslooker puede ganar una comisión en compras que cumplan los requisitos. El precio que pagas es el de la tienda. Confírmalo allí antes de comprar.",
        },
      ],
    },
    {
      heading: { en: "Other stores", es: "Otras tiendas" },
      paragraphs: [
        {
          en: "Walmart, Target, Best Buy, and the other store names in the footer work the same way: the link is for you to check the live price. The purchase happens on that store, not on Dealslooker.",
          es: "Walmart, Target, Best Buy y el resto de tiendas del pie funcionan igual: el enlace es para que revises el precio real. La compra se hace en esa tienda, no en Dealslooker.",
        },
      ],
    },
  ],
  links: [
    link("/privacy", { en: "Privacy Policy", es: "Política de privacidad" }),
    link("/contact", { en: "Contact", es: "Contacto" }),
    link("/css", { en: "Comparison shopping (CSS)", es: "Comparador (CSS)", de: "Preisvergleich (CSS)" }),
  ],
};
