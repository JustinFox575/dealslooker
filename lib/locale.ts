import type { Copy, Lang } from "./types";

export function phrase(lang: Lang, copy: Copy): string {
  return copy[lang] || copy.en;
}

export function t(copy: Copy, lang: Lang): string {
  return phrase(lang, copy);
}

export const regions = [
  { id: "us", code: "US", flag: "🇺🇸", name: { en: "United States", es: "Estados Unidos", de: "Vereinigte Staaten", fr: "États-Unis", it: "Stati Uniti", ja: "アメリカ合衆国" } },
  { id: "ca", code: "CA", flag: "🇨🇦", name: { en: "Canada", es: "Canadá", de: "Kanada", fr: "Canada", it: "Canada", ja: "カナダ" } },
  { id: "uk", code: "UK", flag: "🇬🇧", name: { en: "United Kingdom", es: "Reino Unido", de: "Vereinigtes Königreich", fr: "Royaume-Uni", it: "Regno Unito", ja: "イギリス" } },
  { id: "de", code: "DE", flag: "🇩🇪", name: { en: "Germany", es: "Alemania", de: "Deutschland", fr: "Allemagne", it: "Germania", ja: "ドイツ" } },
  { id: "fr", code: "FR", flag: "🇫🇷", name: { en: "France", es: "Francia", de: "Frankreich", fr: "France", it: "Francia", ja: "フランス" } },
  { id: "it", code: "IT", flag: "🇮🇹", name: { en: "Italy", es: "Italia", de: "Italien", fr: "Italie", it: "Italia", ja: "イタリア" } },
  { id: "es", code: "ES", flag: "🇪🇸", name: { en: "Spain", es: "España", de: "Spanien", fr: "Espagne", it: "Spagna", ja: "スペイン" } },
  { id: "au", code: "AU", flag: "🇦🇺", name: { en: "Australia", es: "Australia", de: "Australien", fr: "Australie", it: "Australia", ja: "オーストラリア" } },
  { id: "sa", code: "SA", flag: "🇸🇦", name: { en: "Saudi Arabia", es: "Arabia Saudita", de: "Saudi-Arabien", fr: "Arabie saoudite", it: "Arabia Saudita", ja: "サウジアラビア" } },
  { id: "sg", code: "SG", flag: "🇸🇬", name: { en: "Singapore", es: "Singapur", de: "Singapur", fr: "Singapour", it: "Singapore", ja: "シンガポール" } },
] as const;

export type RegionId = (typeof regions)[number]["id"];

export const languageOptions: { id: Lang; label: string }[] = [
  { id: "en", label: "English" },
  { id: "es", label: "Español" },
  { id: "de", label: "Deutsch" },
  { id: "fr", label: "Français" },
  { id: "it", label: "Italiano" },
  { id: "ja", label: "日本語" },
];

const regionIds = new Set<string>(regions.map((region) => region.id));

export function isRegionId(value: string | undefined): value is RegionId {
  return Boolean(value && regionIds.has(value));
}

export function readRegion(value: string | undefined): RegionId {
  return value && regionIds.has(value) ? (value as RegionId) : "us";
}

export function regionFromHost(host: string): RegionId | null {
  const name = host.split(":")[0].toLowerCase();
  if (name === "localhost" || name === "127.0.0.1" || name === "dealslooker.com" || name === "www.dealslooker.com") {
    return null;
  }
  const label = name.split(".")[0];
  return regionIds.has(label) ? (label as RegionId) : null;
}

export function regionUrl(region: RegionId, currentHref: string): URL {
  const url = new URL(currentHref);
  const host = url.hostname.toLowerCase();
  const local = host === "localhost" || host === "127.0.0.1" || host.endsWith(".localhost");
  url.hostname = local ? `${region}.localhost` : `${region}.dealslooker.com`;
  if (!local) {
    url.protocol = "https:";
    url.port = "";
  }
  return url;
}

export function getRegionById(id: RegionId) {
  return regions.find((region) => region.id === id) ?? regions[0];
}

export const dialogCopy = {
  title: {
    en: "Choose your region and language",
    es: "Elige tu región e idioma",
    de: "Region und Sprache wählen",
    fr: "Choisissez votre région et votre langue",
    it: "Scegli regione e lingua",
    ja: "地域と言語を選択",
  },
  subtitle: {
    en: "Deals, retailers and prices are region-specific.",
    es: "Las ofertas, las tiendas y los precios dependen de la región.",
    de: "Angebote, Shops und Preise gelten je nach Region.",
    fr: "Les offres, les enseignes et les prix dépendent de la région.",
    it: "Offerte, negozi e prezzi dipendono dalla regione.",
    ja: "お得情報、店舗、価格は地域によって異なります。",
  },
  language: { en: "Language", es: "Idioma", de: "Sprache", fr: "Langue", it: "Lingua", ja: "言語" },
  close: { en: "Close", es: "Cerrar", de: "Schließen", fr: "Fermer", it: "Chiudi", ja: "閉じる" },
  cancel: { en: "Cancel", es: "Cancelar", de: "Abbrechen", fr: "Annuler", it: "Annulla", ja: "キャンセル" },
  save: { en: "Save", es: "Guardar", de: "Speichern", fr: "Enregistrer", it: "Salva", ja: "保存" },
} satisfies Record<string, Copy>;

export const chrome = {
  search: {
    en: "Search the catalog",
    es: "Buscar en el catálogo",
    de: "Katalog durchsuchen",
    fr: "Rechercher dans le catalogue",
    it: "Cerca nel catalogo",
    ja: "カタログを検索",
  },
  ending: { en: "Ending soon", es: "Terminan pronto", de: "Endet bald", fr: "Bientôt fini", it: "In scadenza", ja: "まもなく終了" },
  login: { en: "Log in", es: "Iniciar sesión", de: "Anmelden", fr: "Connexion", it: "Accedi", ja: "ログイン" },
  signup: { en: "Sign up", es: "Crear cuenta", de: "Registrieren", fr: "Inscription", it: "Iscriviti", ja: "登録" },
  authCreate: { en: "Create your account", es: "Crea tu cuenta", de: "Konto erstellen", fr: "Créer votre compte", it: "Crea il tuo account", ja: "アカウントを作成" },
  authCreateBody: {
    en: "An account on Dealslooker, then back to the catalog.",
    es: "Una cuenta en Dealslooker, y de vuelta al catálogo.",
    de: "Ein Konto bei Dealslooker, dann zurück zum Katalog.",
    fr: "Un compte Dealslooker, puis retour au catalogue.",
    it: "Un account Dealslooker, poi di nuovo al catalogo.",
    ja: "Dealslooker のアカウントを作って、カタログに戻ります。",
  },
  authProof: {
    en: "Checked prices from this catalog, still on this week.",
    es: "Precios revisados de este catálogo, vigentes esta semana.",
    de: "Geprüfte Preise aus diesem Katalog, diese Woche noch aktuell.",
    fr: "Prix vérifiés de ce catalogue, encore valables cette semaine.",
    it: "Prezzi controllati da questo catalogo, ancora validi questa settimana.",
    ja: "このカタログで確認した価格。今週も掲載中。",
  },
  authAlert: {
    en: "Get a ping when a listed price moves",
    es: "Aviso cuando se mueva un precio de la lista",
    de: "Hinweis, wenn ein gelisteter Preis sich ändert",
    fr: "Un ping quand un prix listé bouge",
    it: "Un avviso quando un prezzo in elenco si muove",
    ja: "掲載価格が動いたら知らせる",
  },
  authCode: {
    en: "Open codes stored on the deal card",
    es: "Abrir códigos guardados en la ficha",
    de: "Codes öffnen, die auf der Karte stehen",
    fr: "Ouvrir les codes stockés sur la fiche",
    it: "Apri i codici salvati sulla scheda",
    ja: "カードに保存したコードを開く",
  },
  authSave: {
    en: "Search and save rows from this catalog",
    es: "Busca y guarda filas de este catálogo",
    de: "Zeilen aus diesem Katalog suchen und speichern",
    fr: "Chercher et enregistrer des lignes de ce catalogue",
    it: "Cerca e salva righe da questo catalogo",
    ja: "このカタログの行を検索して保存",
  },
  authDrop: {
    en: "See a drop against the list price we stored",
    es: "Ver un recorte frente al precio de lista que guardamos",
    de: "Einen Rückgang gegenüber dem gespeicherten Listenpreis sehen",
    fr: "Voir une baisse par rapport au prix affiché que nous avons stocké",
    it: "Vedi un calo rispetto al listino che abbiamo salvato",
    ja: "保存した定価に対する値下がりを見る",
  },
  authGoogle: { en: "Continue with Google", es: "Continuar con Google", de: "Weiter mit Google", fr: "Continuer avec Google", it: "Continua con Google", ja: "Google で続ける" },
  authApple: { en: "Continue with Apple", es: "Continuar con Apple", de: "Weiter mit Apple", fr: "Continuer avec Apple", it: "Continua con Apple", ja: "Apple で続ける" },
  authMore: { en: "More sign up options", es: "Más formas de registrarse", de: "Weitere Registrierungsoptionen", fr: "Plus d'options d'inscription", it: "Altre opzioni di registrazione", ja: "その他の登録方法" },
  authMoreLogin: { en: "More log in options", es: "Más formas de entrar", de: "Weitere Anmeldeoptionen", fr: "Plus d'options de connexion", it: "Altre opzioni di accesso", ja: "その他のログイン方法" },
  authHave: { en: "Already have an account?", es: "¿Ya tienes cuenta?", de: "Schon ein Konto?", fr: "Vous avez déjà un compte ?", it: "Hai già un account?", ja: "すでにアカウントがありますか？" },
  authNeed: { en: "Don't have an account?", es: "¿No tienes cuenta?", de: "Noch kein Konto?", fr: "Pas encore de compte ?", it: "Non hai un account?", ja: "アカウントがありませんか？" },
  authOauthNote: {
    en: "Google and Apple sign-in aren't connected yet. Use email and a password.",
    es: "Google y Apple aún no están conectados. Usa correo y una contraseña.",
    de: "Google- und Apple-Anmeldung sind noch nicht verbunden. Nutzen Sie E-Mail und Passwort.",
    fr: "La connexion Google et Apple n'est pas encore branchée. Utilisez e-mail et mot de passe.",
    it: "Accesso Google e Apple non ancora collegati. Usa email e password.",
    ja: "Google / Apple ログインはまだ未接続です。メールとパスワードを使ってください。",
  },
  authName: { en: "Your name", es: "Tu nombre", de: "Ihr Name", fr: "Votre nom", it: "Il tuo nome", ja: "お名前" },
  authEmail: { en: "Email", es: "Correo", de: "E-Mail", fr: "E-mail", it: "Email", ja: "メール" },
  authPassword: { en: "Password (8+ characters)", es: "Contraseña (8+ caracteres)", de: "Passwort (mind. 8 Zeichen)", fr: "Mot de passe (8+ caractères)", it: "Password (8+ caratteri)", ja: "パスワード（8文字以上）" },
  authFail: { en: "That sign-in did not work. Check the email and password.", es: "No se pudo entrar. Revisa el correo y la contraseña.", de: "Die Anmeldung hat nicht geklappt. E-Mail und Passwort prüfen.", fr: "La connexion a échoué. Vérifiez l'e-mail et le mot de passe.", it: "Accesso non riuscito. Controlla email e password.", ja: "ログインできませんでした。メールとパスワードを確認してください。" },
  authContinue: { en: "Continue", es: "Continuar", de: "Weiter", fr: "Continuer", it: "Continua", ja: "続ける" },
  authWelcome: { en: "Welcome back", es: "Hola de nuevo", de: "Willkommen zurück", fr: "Bon retour", it: "Bentornato", ja: "おかえりなさい" },
  authWelcomeBody: {
    en: "Sign in with the email you used to create the account.",
    es: "Entra con el correo que usaste al crear la cuenta.",
    de: "Melden Sie sich mit der E-Mail an, mit der Sie das Konto erstellt haben.",
    fr: "Connectez-vous avec l'e-mail utilisé pour créer le compte.",
    it: "Accedi con l'email usata per creare l'account.",
    ja: "アカウント作成時のメールでログインしてください。",
  },
  authSignedIn: { en: "You're already signed in.", es: "Ya has iniciado sesión.", de: "Sie sind bereits angemeldet.", fr: "Vous êtes déjà connecté.", it: "Hai già effettuato l'accesso.", ja: "すでにログインしています。" },
  authAccount: { en: "Go to account", es: "Ir a la cuenta", de: "Zum Konto", fr: "Aller au compte", it: "Vai all'account", ja: "アカウントへ" },
  authSignOut: { en: "Sign out", es: "Salir", de: "Abmelden", fr: "Se déconnecter", it: "Esci", ja: "ログアウト" },
  authClose: { en: "Close", es: "Cerrar", de: "Schließen", fr: "Fermer", it: "Chiudi", ja: "閉じる" },
  moreStores: { en: "More stores", es: "Más tiendas", de: "Mehr Shops", fr: "Plus de magasins", it: "Altri negozi", ja: "その他の店舗" },
  topBrands: { en: "Top brands", es: "Marcas", de: "Top-Marken", fr: "Grandes marques", it: "Marchi principali", ja: "人気ブランド" },
  over50: { en: "Over 50% off", es: "Más de 50% dto.", de: "Über 50 % Rabatt", fr: "Plus de 50 %", it: "Oltre il 50%", ja: "50%以上オフ" },
  about: { en: "About", es: "Acerca de", de: "Über uns", fr: "À propos", it: "Informazioni", ja: "概要" },
  shopNow: { en: "Shop now", es: "Ver ahora", de: "Jetzt ansehen", fr: "Voir", it: "Vedi ora", ja: "今すぐ見る" },
  viewAll: { en: "View all", es: "Ver todo", de: "Alle ansehen", fr: "Tout voir", it: "Vedi tutto", ja: "すべて見る" },
  topPicks: { en: "Top picks", es: "Selección principal", de: "Top-Auswahl", fr: "Sélection", it: "Scelte top", ja: "おすすめ" },
  tech: { en: "Tech deals", es: "Ofertas tech", de: "Technik-Angebote", fr: "Offres tech", it: "Offerte tech", ja: "テック特価" },
  kitchen: { en: "Kitchen picks", es: "Cocina", de: "Küche", fr: "Cuisine", it: "Cucina", ja: "キッチン" },
  giveaway: { en: "Weekly giveaway", es: "Sorteo semanal", de: "Wochenverlosung", fr: "Tirage de la semaine", it: "Estrazione settimanale", ja: "今週の抽選" },
  join: { en: "Join giveaway", es: "Entrar", de: "Mitmachen", fr: "Participer", it: "Partecipa", ja: "参加する" },
  amazon: { en: "Amazon promo codes", es: "Códigos de Amazon", de: "Amazon-Codes", fr: "Codes Amazon", it: "Codici Amazon", ja: "Amazonプロモコード" },
  commSearch: {
    en: "Search posts or stores",
    es: "Buscar publicaciones o tiendas",
    de: "Beiträge oder Shops suchen",
    fr: "Rechercher des posts ou des magasins",
    it: "Cerca post o negozi",
    ja: "投稿や店舗を検索",
  },
  commHot: { en: "Hot", es: "Popular", de: "Beliebt", fr: "Populaire", it: "Popolari", ja: "人気" },
  commNew: { en: "New", es: "Nuevo", de: "Neu", fr: "Récent", it: "Nuovi", ja: "新着" },
  commTags: { en: "Tags", es: "Etiquetas", de: "Tags", fr: "Tags", it: "Tag", ja: "タグ" },
  commAllPosts: { en: "All posts", es: "Todas", de: "Alle Beiträge", fr: "Tous les posts", it: "Tutti i post", ja: "すべての投稿" },
  commEveryPost: { en: "Every post", es: "Cada publicación", de: "Jeder Beitrag", fr: "Chaque post", it: "Ogni post", ja: "全投稿" },
  commPicks: { en: "Community Picks", es: "Selección", de: "Community-Tipps", fr: "Sélection", it: "Scelte", ja: "コミュニティ選" },
  commPicksHint: { en: "Open now", es: "Abierto", de: "Jetzt offen", fr: "Ouvert", it: "Aperto ora", ja: "公開中" },
  commStores: { en: "Stores", es: "Tiendas", de: "Shops", fr: "Magasins", it: "Negozi", ja: "店舗" },
  commCategories: { en: "Categories", es: "Categorías", de: "Kategorien", fr: "Catégories", it: "Categorie", ja: "カテゴリ" },
  commLastPost: { en: "Last post", es: "Última publicación", de: "Letzter Beitrag", fr: "Dernier post", it: "Ultimo post", ja: "最新の投稿" },
  commFeatured: { en: "Featured", es: "Destacado", de: "Empfohlen", fr: "À la une", it: "In evidenza", ja: "注目" },
  commPost: { en: "Post", es: "Publicar", de: "Posten", fr: "Publier", it: "Pubblica", ja: "投稿" },
  commWelcomeTitle: {
    en: "Welcome to the Dealslooker Community!",
    es: "Bienvenida a la comunidad de Dealslooker",
    de: "Willkommen in der Dealslooker-Community",
    fr: "Bienvenue dans la communauté Dealslooker",
    it: "Benvenuti nella community Dealslooker",
    ja: "Dealslookerコミュニティへようこそ",
  },
  commWelcomeBody: {
    en: "This is the space to share finds from this catalog, ask about a price, and mark codes that still work.",
    es: "Aquí se comparten hallazgos de este catálogo, se pregunta por un precio y se marcan códigos que aún funcionan.",
    de: "Hier teilt ihr Funde aus diesem Katalog, fragt nach Preisen und markiert Codes, die noch gelten.",
    fr: "Ici on partage des trouvailles de ce catalogue, on pose une question de prix, et on signale les codes encore valables.",
    it: "Qui si condividono ritrovi di questo catalogo, si chiede un prezzo e si segnalano i codici ancora validi.",
    ja: "このカタログの見つけもの、価格の質問、まだ使えるコードを共有する場所です。",
  },
  commWelcomeSign: {
    en: "— The Dealslooker desk",
    es: "— El escritorio de Dealslooker",
    de: "— Das Dealslooker-Team",
    fr: "— L’équipe Dealslooker",
    it: "— La redazione Dealslooker",
    ja: "— Dealslooker編集部",
  },
  commEdited: { en: "edited", es: "editado", de: "bearbeitet", fr: "modifié", it: "modificato", ja: "編集済み" },
  shoppingGuides: {
    en: "Shopping Guides",
    es: "Guías de compra",
    de: "Einkaufsführer",
    fr: "Guides d'achat",
    it: "Guide allo shopping",
    ja: "ショッピングガイド",
  },
  latestGuides: { en: "Latest Guides", es: "Guías recientes", de: "Neue Guides", fr: "Derniers guides", it: "Guide recenti", ja: "最新ガイド" },
  featured: { en: "Featured", es: "Destacado", de: "Empfohlen", fr: "À la une", it: "In evidenza", ja: "注目" },
  guideElectronics: { en: "Electronics", es: "Electrónica", de: "Elektronik", fr: "Électronique", it: "Elettronica", ja: "家電" },
  guideHome: { en: "Home", es: "Hogar", de: "Zuhause", fr: "Maison", it: "Casa", ja: "ホーム" },
  guideKitchen: { en: "Kitchen", es: "Cocina", de: "Küche", fr: "Cuisine", it: "Cucina", ja: "キッチン" },
  guideBeauty: { en: "Beauty & Personal Care", es: "Belleza y cuidado", de: "Beauty", fr: "Beauté", it: "Bellezza", ja: "ビューティー" },
  guideSports: { en: "Sports & Outdoors", es: "Deporte", de: "Sport", fr: "Sport", it: "Sport", ja: "スポーツ" },
  guideTips: { en: "Shopping Tips", es: "Consejos", de: "Tipps", fr: "Conseils", it: "Consigli", ja: "買い物のコツ" },
  guideStores: { en: "In Store Deals", es: "Ofertas en tienda", de: "Im Markt", fr: "En magasin", it: "In negozio", ja: "店舗のお得" },
  guideCalendar: { en: "Calendar", es: "Calendario", de: "Kalender", fr: "Calendrier", it: "Calendario", ja: "カレンダー" },
  guideCalendarBlurb: {
    en: "Rows in this catalog that end this week.",
    es: "Filas de este catálogo que terminan esta semana.",
    de: "Zeilen in diesem Katalog, die diese Woche enden.",
    fr: "Lignes de ce catalogue qui se terminent cette semaine.",
    it: "Righe di questo catalogo che scadono questa settimana.",
    ja: "今週終了するこのカタログの行。",
  },
  heroTitle: {
    en: "Today's best prices.",
    es: "Los mejores precios de hoy.",
    de: "Die besten Preise von heute.",
    fr: "Les meilleurs prix du jour.",
    it: "I migliori prezzi di oggi.",
    ja: "今日のお得な価格。",
  },
  heroBody: {
    en: "Checked deals, still on this week.",
    es: "Ofertas revisadas, vigentes esta semana.",
    de: "Geprüfte Angebote, diese Woche noch gültig.",
    fr: "Offres vérifiées, encore valables cette semaine.",
    it: "Offerte controllate, ancora valide questa settimana.",
    ja: "確認済みのお得情報。今週も継続中。",
  },
  xmasKicker: { en: "🎄 Holiday week", es: "🎄 Semana festiva", de: "🎄 Festwoche", fr: "🎄 Semaine de fêtes", it: "🎄 Settimana di festa", ja: "🎄 ホリデーウィーク" },
  xmasTitle: {
    en: "Christmas deals.",
    es: "Ofertas de Navidad.",
    de: "Weihnachtsangebote.",
    fr: "Offres de Noël.",
    it: "Offerte di Natale.",
    ja: "クリスマス特価。",
  },
  xmasBody: {
    en: "Lights, gifts, and checked prices for the week.",
    es: "Luces, regalos y precios revisados de la semana.",
    de: "Lichter, Geschenke und geprüfte Preise für die Woche.",
    fr: "Lumières, cadeaux et prix vérifiés pour la semaine.",
    it: "Luci, regali e prezzi controllati della settimana.",
    ja: "ライト、ギフト、今週確認した価格。",
  },
  today: {
    en: "Today's Top Deals",
    es: "Las mejores ofertas de hoy",
    de: "Die Top-Angebote von heute",
    fr: "Les meilleures offres du jour",
    it: "Le migliori offerte di oggi",
    ja: "今日のトップ特価",
  },
  promoCodes: {
    en: "Promo Codes",
    es: "Códigos promo",
    de: "Aktionscodes",
    fr: "Codes promo",
    it: "Codici promo",
    ja: "プロモコード",
  },
  youMayLike: {
    en: "You May Like",
    es: "También te puede gustar",
    de: "Das könnte dir gefallen",
    fr: "Vous aimerez aussi",
    it: "Potrebbe piacerti",
    ja: "おすすめ",
  },
  collections: { en: "Collections", es: "Colecciones", de: "Kollektionen", fr: "Collections", it: "Collezioni", ja: "コレクション" },
  shortlists: { en: "Shortlists", es: "Listas cortas", de: "Kurzlisten", fr: "Sélections", it: "Liste brevi", ja: "ショートリスト" },
} satisfies Record<string, Copy>;

export const footerCopy = {
  deals: { en: "Deals", es: "Ofertas", de: "Angebote", fr: "Bons plans", it: "Offerte", ja: "お得情報" },
  stores: { en: "Stores", es: "Tiendas", de: "Shops", fr: "Magasins", it: "Negozi", ja: "ストア" },
  topBrands: { en: "Top Brands", es: "Marcas destacadas", de: "Top-Marken", fr: "Grandes marques", it: "Marchi top", ja: "人気ブランド" },
  company: { en: "Company", es: "Empresa", de: "Unternehmen", fr: "Entreprise", it: "Azienda", ja: "会社情報" },
  trending: { en: "Today's Top Trending", es: "Tendencias de hoy", de: "Heute im Trend", fr: "Tendances du jour", it: "Tendenze di oggi", ja: "今日のトレンド" },
  amazonCodes: { en: "Amazon Promo Codes", es: "Códigos promocionales de Amazon", de: "Amazon-Aktionscodes", fr: "Codes promo Amazon", it: "Codici promo Amazon", ja: "Amazonプロモコード" },
  byCategory: { en: "Best Deals by Category", es: "Mejores ofertas por categoría", de: "Beste Angebote nach Kategorie", fr: "Meilleures offres par catégorie", it: "Migliori offerte per categoria", ja: "カテゴリ別のお得情報" },
  allCollections: { en: "See All Collections", es: "Ver todas las colecciones", de: "Alle Kollektionen", fr: "Voir toutes les collections", it: "Vedi tutte le collezioni", ja: "すべてのコレクション" },
  guides: { en: "Shopping Guides", es: "Guías de compra", de: "Einkaufsführer", fr: "Guides d'achat", it: "Guide allo shopping", ja: "ショッピングガイド" },
  aboutUs: { en: "About Us", es: "Sobre nosotros", de: "Über uns", fr: "À propos", it: "Chi siamo", ja: "私たちについて" },
  faq: { en: "FAQ", es: "FAQ", de: "FAQ", fr: "FAQ", it: "FAQ", ja: "よくある質問" },
  where: { en: "Where Dealslooker Works", es: "Dónde funciona Dealslooker", de: "Wo Dealslooker funktioniert", fr: "Où Dealslooker fonctionne", it: "Dove funziona Dealslooker", ja: "Dealslookerが使える場所" },
  contactUs: { en: "Contact Us", es: "Contáctanos", de: "Kontakt", fr: "Nous contacter", it: "Contattaci", ja: "お問い合わせ" },
  allBrands: { en: "See All Brands", es: "Ver todas las marcas", de: "Alle Marken", fr: "Voir toutes les marques", it: "Vedi tutti i marchi", ja: "すべてのブランド" },
  copyright: {
    en: "© 2026 Dealslooker. All rights reserved.",
    es: "© 2026 Dealslooker. Todos los derechos reservados.",
    de: "© 2026 Dealslooker. Alle Rechte vorbehalten.",
    fr: "© 2026 Dealslooker. Tous droits réservés.",
    it: "© 2026 Dealslooker. Tutti i diritti riservati.",
    ja: "© 2026 Dealslooker. All rights reserved.",
  },
  privacyPolicy: { en: "Privacy Policy", es: "Política de privacidad", de: "Datenschutz", fr: "Politique de confidentialité", it: "Privacy", ja: "プライバシーポリシー" },
  affiliate: { en: "Affiliate Disclosure", es: "Divulgación de afiliados", de: "Affiliate-Hinweis", fr: "Divulgation d'affiliation", it: "Informativa affiliazione", ja: "アフィリエイトの表示" },
  css: {
    en: "Comparison shopping",
    es: "Comparador de precios",
    de: "Preisvergleich (CSS)",
    fr: "Comparateur de prix",
    it: "Comparatore prezzi",
    ja: "価格比較（CSS）",
  },
  backTop: { en: "Back to top", es: "Volver arriba", de: "Nach oben", fr: "Haut de page", it: "Torna su", ja: "ページ上部へ" },
  amazonNotice: {
    en: "Certain content that appears on this site comes from Amazon. This content is provided 'as is' and is subject to change or removal at any time. Dealslooker may earn commissions on qualifying purchases.",
    es: "Parte del contenido de este sitio proviene de Amazon. Se ofrece «tal cual» y puede cambiar o desaparecer en cualquier momento. Dealslooker puede recibir comisiones por compras que cumplan los requisitos.",
    de: "Einige Inhalte auf dieser Website stammen von Amazon. Sie werden „wie besehen“ bereitgestellt und können sich jederzeit ändern oder entfallen. Dealslooker kann für qualifizierte Käufe Provisionen erhalten.",
    fr: "Certains contenus de ce site proviennent d'Amazon. Ils sont fournis « en l'état » et peuvent changer ou être retirés à tout moment. Dealslooker peut percevoir des commissions sur les achats éligibles.",
    it: "Parte dei contenuti di questo sito proviene da Amazon. Sono forniti «così come sono» e possono cambiare o essere rimossi in qualsiasi momento. Dealslooker può ricevere commissioni sugli acquisti idonei.",
    ja: "本サイトの一部コンテンツはAmazonによるものです。現状有姿で提供され、予告なく変更または削除されることがあります。対象となる購入について、Dealslookerが紹介料を受け取ることがあります。",
  },
  amazonLink: {
    en: "Read our full affiliate disclosure here",
    es: "Lee aquí la divulgación completa de afiliados",
    de: "Vollständigen Affiliate-Hinweis hier lesen",
    fr: "Lire la divulgation d'affiliation complète",
    it: "Leggi qui l'informativa completa sull'affiliazione",
    ja: "アフィリエイトの表示はこちら",
  },
} satisfies Record<string, Copy>;

export const cssCopy = {
  vat: {
    en: "incl. VAT",
    es: "IVA incl.",
    de: "inkl. MwSt.",
    fr: "TVA incluse",
    it: "IVA incl.",
    ja: "税込",
  },
  shipping: {
    en: "Shipping shown at the store",
    es: "Gastos de envío en la tienda",
    de: "Versandkosten siehe Shop",
    fr: "Frais de port sur la boutique",
    it: "Spedizione nel negozio",
    ja: "送料は店舗ページで確認",
  },
  priceMayChange: {
    en: "The price may have risen since we last updated it. The seller's price at purchase applies. Prices here are not updated in real time.",
    es: "El precio puede haber subido desde la última actualización. Rige el precio del vendedor en el momento de la compra. Los precios de aquí no se actualizan en tiempo real.",
    de: "Der Preis kann seit der letzten Aktualisierung gestiegen sein. Es gilt der Preis im Shop zum Kaufzeitpunkt. Die hier gezeigten Preise werden nicht in Echtzeit aktualisiert.",
    fr: "Le prix peut avoir augmenté depuis la dernière mise à jour. Le prix du vendeur au moment de l'achat s'applique. Les prix ici ne sont pas mis à jour en temps réel.",
    it: "Il prezzo può essere salito dall'ultimo aggiornamento. Vale il prezzo del venditore al momento dell'acquisto. I prezzi qui non sono aggiornati in tempo reale.",
    ja: "表示価格は最終更新以降に上がっている可能性があります。購入時は店舗の価格が適用されます。ここでの価格はリアルタイム更新ではありません。",
  },
  updated: {
    en: "Catalog price from",
    es: "Precio del catálogo del",
    de: "Katalogpreis vom",
    fr: "Prix catalogue du",
    it: "Prezzo catalogo del",
    ja: "カタログ価格の日付",
  },
  cardNote: {
    en: "incl. VAT · shipping at store · price may have changed",
    es: "IVA incl. · envío en la tienda · el precio puede haber cambiado",
    de: "inkl. MwSt. · Versand siehe Shop · Preis kann sich geändert haben",
    fr: "TVA incluse · port sur la boutique · le prix peut avoir changé",
    it: "IVA incl. · spedizione nel negozio · il prezzo può essere cambiato",
    ja: "税込 · 送料は店舗で確認 · 価格は変動する場合あり",
  },
} satisfies Record<string, Copy>;

export const filterCopy = {
  promo: { en: "Codes & coupons", es: "Códigos y cupones", de: "Codes & Coupons", fr: "Codes et coupons", it: "Codici e coupon", ja: "コードとクーポン" },
  low: { en: "Verified Low Price", es: "Precio bajo verificado", de: "Geprüfter Tiefpreis", fr: "Prix bas vérifié", it: "Prezzo basso verificato", ja: "確認済みの安値" },
  categories: { en: "Categories", es: "Categorías", de: "Kategorien", fr: "Catégories", it: "Categorie", ja: "カテゴリ" },
  discount: { en: "Discount", es: "Descuento", de: "Rabatt", fr: "Remise", it: "Sconto", ja: "割引" },
  price: { en: "Price Range", es: "Rango de precio", de: "Preis", fr: "Prix", it: "Prezzo", ja: "価格帯" },
  sort: { en: "Sort", es: "Orden", de: "Sortierung", fr: "Tri", it: "Ordina", ja: "並び替え" },
  filters: { en: "Filters", es: "Filtros", de: "Filter", fr: "Filtres", it: "Filtri", ja: "フィルター" },
  minDiscount: { en: "Minimum Discount", es: "Descuento mínimo", de: "Mindestrabatt", fr: "Remise minimale", it: "Sconto minimo", ja: "最低割引" },
  reset: { en: "Reset", es: "Restablecer", de: "Zurücksetzen", fr: "Réinitialiser", it: "Reimposta", ja: "リセット" },
  allCategories: { en: "All categories", es: "Todas las categorías", de: "Alle Kategorien", fr: "Toutes les catégories", it: "Tutte le categorie", ja: "すべてのカテゴリ" },
  minPrice: { en: "Minimum price", es: "Precio mínimo", de: "Mindestpreis", fr: "Prix minimum", it: "Prezzo minimo", ja: "最低価格" },
  maxPrice: { en: "Maximum price", es: "Precio máximo", de: "Höchstpreis", fr: "Prix maximum", it: "Prezzo massimo", ja: "最高価格" },
  featured: { en: "Featured", es: "Destacadas", de: "Auswahl", fr: "À la une", it: "In evidenza", ja: "おすすめ" },
  sortSales: { en: "Best selling", es: "Más vendidas", de: "Meistverkauft", fr: "Meilleures ventes", it: "Più vendute", ja: "売れ筋順" },
  sortDiscount: { en: "Highest discount", es: "Mayor descuento", de: "Höchster Rabatt", fr: "Plus grosse remise", it: "Sconto più alto", ja: "割引率が高い順" },
  priceAsc: { en: "Price: Low to High", es: "Precio: menor a mayor", de: "Preis: aufsteigend", fr: "Prix : croissant", it: "Prezzo: crescente", ja: "価格が安い順" },
  priceDesc: { en: "Price: High to Low", es: "Precio: mayor a menor", de: "Preis: absteigend", fr: "Prix : décroissant", it: "Prezzo: decrescente", ja: "価格が高い順" },
  ending: { en: "Ending soon", es: "Terminan pronto", de: "Endet bald", fr: "Bientôt fini", it: "In scadenza", ja: "まもなく終了" },
  popular: { en: "Most saved", es: "Más guardadas", de: "Meist gespeichert", fr: "Les plus enregistrées", it: "Più salvate", ja: "保存が多い順" },
} satisfies Record<string, Copy>;

export const ui = {
  tagline: {
    en: "Checked prices and codes, listed in one place.",
    es: "Precios revisados y códigos, en una sola lista.",
  },
  sample: {
    en: "Prices, codes, and short lists in one catalog.",
    es: "Precios, códigos y listas cortas en un solo catálogo.",
    de: "Preise, Codes und kurze Listen in einem Katalog.",
    fr: "Prix, codes et listes courtes dans un seul catalogue.",
    it: "Prezzi, codici e liste brevi in un solo catalogo.",
    ja: "価格、コード、短いリストを一つのカタログに。",
  },
  top: { en: "Top", es: "Top" },
  hot: { en: "Hot", es: "Popular" },
  promos: { en: "Promo codes", es: "Códigos" },
  brands: { en: "Brands", es: "Marcas" },
  collections: { en: "Collections", es: "Colecciones" },
  guides: { en: "Guides", es: "Guías" },
  community: { en: "Community", es: "Comunidad" },
  nameBrands: { en: "Name brands", es: "Marcas conocidas" },
  categories: { en: "Categories", es: "Categorías" },
  reveal: { en: "Reveal code", es: "Ver código" },
  promoBadge: { en: "Promo Code", es: "Código promo" },
  couponBadge: { en: "Coupon", es: "Cupón", de: "Gutschein", fr: "Coupon", it: "Coupon", ja: "クーポン" },
  amazonCoupon: { en: "Amazon coupon", es: "Cupón de Amazon", de: "Amazon-Coupon", fr: "Coupon Amazon", it: "Coupon Amazon", ja: "Amazonクーポン" },
  priceDrop: { en: "Price Drop", es: "Bajada de precio" },
  shop: { en: "View at store", es: "Ver en la tienda" },
  was: { en: "Was", es: "Antes" },
  off: { en: "off", es: "dto." },
  ends: { en: "Ends", es: "Termina" },
  low: { en: "90-day low", es: "Mínimo de 90 días" },
  sold: { en: "bought lately", es: "compras recientes" },
  about: { en: "About", es: "Nosotros" },
  faq: { en: "FAQ", es: "Preguntas" },
  privacy: { en: "Privacy", es: "Privacidad" },
  contact: { en: "Contact", es: "Contacto" },
  account: { en: "Account", es: "Cuenta" },
  login: { en: "Sign in", es: "Entrar" },
  app: { en: "App", es: "App" },
  giveaway: { en: "Giveaway", es: "Sorteo" },
  coverage: { en: "Where it works", es: "Dónde funciona" },
  search: { en: "Search deals", es: "Buscar ofertas" },
  empty: {
    en: "Nothing in this list yet.",
    es: "Todavía no hay nada en esta lista.",
  },
  report: { en: "Report this price", es: "Avisar de este precio" },
  history: { en: "Recent prices", es: "Precios recientes" },
  similar: { en: "Similar", es: "Parecidos" },
  likes: { en: "saves", es: "guardados" },
} as const;
