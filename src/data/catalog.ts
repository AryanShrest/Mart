export type ProductRating = {
  source: string;
  score: number;
};

export type ProductImageCredit = {
  artist: string;
  license: string;
  licenseUrl?: string;
  source: string;
  modifications?: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  image: string;
  category: string;
  subcategory?: string;
  ratings: ProductRating[];
  imageCredit?: ProductImageCredit;
};

export const categories = [
  "Whisky",
  "Vodka",
  "Beer",
  "Wine",
  "Gin",
  "Rum",
  "Liqueur",
  "Tequila",
  "Brandy",
  "Japanese Liquor",
  "Mixers",
  "Beverages",
  "Tobacco",
  "Glass",
  "Snacks",
  "Offers",
];

export const categorySubcategories: Record<string, readonly string[]> = {
  Whisky: ["Regular Whisky", "Premium Whisky", "Single Malt Whisky", "Bourbon Whisky"],
  Vodka: ["Imported Vodka", "Domestic Vodka"],
  Beer: ["Imported Beer", "Domestic Beer", "Non-Alcoholic Beer"],
  Wine: ["Red Wine", "White Wine", "Rosé Wine", "Sparkling Wine", "Champagne"],
  Gin: ["Imported Gin", "Domestic Gin"],
  Rum: ["Imported Rum", "Domestic Rum"],
  Liqueur: ["Soju", "Ready To Drink"],
  Brandy: ["VS Cognac", "VSOP Cognac", "XO Cognac", "Regular Brandy"],
  "Japanese Liquor": ["Sake", "Shochu", "Umeshu"],
  Mixers: ["Syrup", "Ice Cube", "Bar Accessories"],
  Tobacco: ["Cigarette", "Heated Tobacco", "Hookah Flavour"],
  Glass: ["Beer Glass", "Whisky Glass", "Wine Glass", "Shot Glass"],
};

export function subcategorySlug(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export const products: Product[] = [
  {
    id: "guidalberto-2024",
    slug: "sassicaia-guidalberto-2024",
    name: "Sassicaia’s Tenuta San Guido ‘Guidalberto’ 2024",
    description: "A structured Tuscan red with dark berries, cocoa and firm tannins, leading to a long, polished finish. A composed choice for hearty dinners and special occasions.",
    price: 67.99,
    compareAtPrice: 109.99,
    image: "https://res.cloudinary.com/dnkgn54ss/image/upload/v1796056197/mart/products/sassicaia-guidalberto-2024.png",
    category: "Wine",
    subcategory: "Red Wine",
    ratings: [
      { source: "Falstaff", score: 95 },
      { source: "James Suckling", score: 95 },
    ],
  },
  {
    id: "le-difese-2024",
    slug: "sassicaia-le-difese-2024",
    name: "Sassicaia’s Tenuta San Guido Le Difese 2024",
    description: "A polished Tuscan red blend with ripe black fruit, herbal notes and smooth tannins. Approachable now and versatile with roasted meats, pasta and aged cheeses.",
    price: 36.99,
    compareAtPrice: 59.99,
    image: "https://res.cloudinary.com/dnkgn54ss/image/upload/v1796056201/mart/products/sassicaia-le-difese-2024.png",
    category: "Wine",
    subcategory: "Red Wine",
    ratings: [
      { source: "James Suckling", score: 92 },
      { source: "Decanter", score: 92 },
      { source: "Kerin O’Keefe", score: 93 },
    ],
  },
  {
    id: "louro-godello",
    slug: "rafael-palacios-godello-louro",
    name: "Rafael Palacios Godello Louro do Bolo, Valdeorras",
    description: "An expressive Spanish white with bright acidity, stone fruit and a clean mineral finish. A versatile partner for seafood, salads and light poultry dishes.",
    price: 31.99,
    compareAtPrice: 39.99,
    image: "https://res.cloudinary.com/dnkgn54ss/image/upload/v1796056203/mart/products/rafael-palacios-godello-louro.png",
    category: "Wine",
    subcategory: "White Wine",
    ratings: [{ source: "Robert Parker", score: 93 }],
  },
  {
    id: "fombrauge-2019",
    slug: "chateau-fombrauge-2019",
    name: "Chateau Fombrauge Saint Emilion Grand Cru 2019",
    description: "A Saint-Émilion Grand Cru red with dark berries, sweet spice and refined tannins. Balanced and elegant, with a lingering finish that suits classic red-meat pairings.",
    price: 38.99,
    compareAtPrice: 59.99,
    image: "https://res.cloudinary.com/dnkgn54ss/image/upload/v1796056204/mart/products/chateau-fombrauge-2019.png",
    category: "Wine",
    subcategory: "Red Wine",
    ratings: [
      { source: "Vinous", score: 94 },
      { source: "Wine Spectator", score: 93 },
    ],
  },
  {
    id: "saintayme-2021",
    slug: "chateau-saintayme-2021",
    name: "Chateau Saintayme St Grand Cru 2021",
    description: "A Saint-Émilion Grand Cru red showing plum, cedar and rounded tannins. Smooth on the palate with a composed, persistent finish for relaxed dinners and celebrations.",
    price: 24.99,
    compareAtPrice: 34.99,
    image: "https://res.cloudinary.com/dnkgn54ss/image/upload/v1796056206/mart/products/chateau-saintayme-2021.png",
    category: "Wine",
    subcategory: "Red Wine",
    ratings: [{ source: "Vinous", score: 92 }],
  },
  {
    id: "medinet-rose",
    slug: "medinet-rose-1-litre",
    name: "Medinet Rosé Wine 1 Litre",
    description: "A French rosé with a fresh, fruity profile, best served chilled.",
    price: 18.99,
    compareAtPrice: 22.99,
    image: "https://res.cloudinary.com/dnkgn54ss/image/upload/v1796056208/mart/products/medinet-rose-1-litre.webp",
    category: "Wine",
    subcategory: "Rosé Wine",
    ratings: [],
    imageCredit: {
      artist: "Designovum",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0",
      source: "https://commons.wikimedia.org/wiki/File:Ros%C3%A9_wine_Ros%C3%A9wein.jpg",
      modifications: "Cropped, background removed, resized and optimized",
    },
  },
  {
    id: "frank-family-sparkling",
    slug: "frank-family-vineyards-sparkling-wine",
    name: "Frank Family Vineyards Sparkling Wine",
    description: "A California sparkling wine with fine bubbles and a celebratory character.",
    price: 54.99,
    compareAtPrice: 69.99,
    image: "https://res.cloudinary.com/dnkgn54ss/image/upload/v1796056210/mart/products/frank-family-vineyards-sparkling-wine.webp",
    category: "Wine",
    subcategory: "Sparkling Wine",
    ratings: [],
    imageCredit: {
      artist: "Daryn Nakhuda",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0",
      source: "https://commons.wikimedia.org/wiki/File:California_sparkling_wine_and_Riedel_flutes.jpg",
      modifications: "Cropped, background removed, resized and optimized",
    },
  },
  {
    id: "whyte-mackay-special-red",
    slug: "whyte-mackay-special-red",
    name: "Whyte & Mackay Special Red Blended Scotch Whisky",
    description: "A smooth blended Scotch whisky with a rounded, approachable character.",
    price: 24.99,
    compareAtPrice: 29.99,
    image: "https://res.cloudinary.com/dnkgn54ss/image/upload/v1796056212/mart/products/whyte-mackay-special-red.webp",
    category: "Whisky",
    subcategory: "Regular Whisky",
    ratings: [],
    imageCredit: {
      artist: "Shaksocwiki",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      source: "https://commons.wikimedia.org/wiki/File:70cl_Bot_White.jpg",
      modifications: "Background removed, resized and optimized",
    },
  },
  {
    id: "smirnoff-no-21",
    slug: "smirnoff-no-21-vodka",
    name: "Smirnoff No. 21 Vodka",
    description: "A classic triple-distilled vodka for neat pours and mixed drinks.",
    price: 18.99,
    compareAtPrice: 22.99,
    image: "https://res.cloudinary.com/dnkgn54ss/image/upload/v1796056214/mart/products/smirnoff-no-21-vodka.webp",
    category: "Vodka",
    subcategory: "Imported Vodka",
    ratings: [],
    imageCredit: {
      artist: "Alex P. Kok",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      source: "https://commons.wikimedia.org/wiki/File:Smirnoff_Vodka_bottle_front.jpg",
      modifications: "Background removed, resized and optimized",
    },
  },
  {
    id: "brau-schneider-helles",
    slug: "brau-schneider-helles",
    name: "Brau Schneider Helles Lager",
    description: "A bright German lager with gentle malt sweetness and a clean finish.",
    price: 6.49,
    compareAtPrice: 7.99,
    image: "https://res.cloudinary.com/dnkgn54ss/image/upload/v1796056215/mart/products/brau-schneider-helles.webp",
    category: "Beer",
    subcategory: "Imported Beer",
    ratings: [],
    imageCredit: {
      artist: "János Korom",
      license: "CC BY-SA 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0",
      source: "https://commons.wikimedia.org/wiki/File:16_Brau_Schneider_(50726248926).jpg",
      modifications: "Background removed, resized and optimized",
    },
  },
  {
    id: "gordons-london-dry",
    slug: "gordons-london-dry-gin",
    name: "Gordon's London Dry Gin",
    description: "A juniper-led dry gin with citrus notes, made for classic cocktails.",
    price: 19.99,
    compareAtPrice: 24.99,
    image: "https://res.cloudinary.com/dnkgn54ss/image/upload/v1796056217/mart/products/gordons-london-dry-gin.webp",
    category: "Gin",
    subcategory: "Imported Gin",
    ratings: [],
    imageCredit: {
      artist: "AxelHH",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0",
      source: "https://commons.wikimedia.org/wiki/File:Gordons_London_Dry_Gin_im_Regal.jpg",
      modifications: "Background removed, resized and optimized",
    },
  },
  {
    id: "ron-botran-anejo-8",
    slug: "ron-botran-anejo-8-year-rum",
    name: "Ron Botrán Añejo 8 Year Rum",
    description: "An aged Guatemalan rum with caramel, vanilla and warm oak notes.",
    price: 39.99,
    compareAtPrice: 49.99,
    image: "https://res.cloudinary.com/dnkgn54ss/image/upload/v1796056219/mart/products/ron-botran-anejo-8-year-rum.webp",
    category: "Rum",
    subcategory: "Imported Rum",
    ratings: [],
    imageCredit: {
      artist: "Jorge Barrios",
      license: "Public domain",
      source: "https://commons.wikimedia.org/wiki/File:Botella_de_Ron.jpg",
      modifications: "Background removed, resized and optimized",
    },
  },
  {
    id: "chum-churum-soju",
    slug: "chum-churum-soju",
    name: "Chum Churum Soju",
    description: "A clean, refreshing Korean soju with a light rice sweetness.",
    price: 14.99,
    compareAtPrice: 17.99,
    image: "https://res.cloudinary.com/dnkgn54ss/image/upload/v1796056220/mart/products/chum-churum-soju.webp",
    category: "Liqueur",
    subcategory: "Soju",
    ratings: [],
    imageCredit: {
      artist: "gteddy",
      license: "CC0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source: "https://commons.wikimedia.org/wiki/File:Bottle_soju.jpg",
      modifications: "Background removed, resized and optimized",
    },
  },
  {
    id: "sierra-reposado",
    slug: "sierra-reposado-tequila",
    name: "Sierra Reposado Tequila",
    description: "A rested agave tequila with soft oak, warm spice and a mellow finish.",
    price: 54.99,
    compareAtPrice: 64.99,
    image: "https://res.cloudinary.com/dnkgn54ss/image/upload/v1796056222/mart/products/sierra-reposado-tequila.webp",
    category: "Tequila",
    ratings: [],
    imageCredit: {
      artist: "Ralf Roletschek",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
      source: "https://commons.wikimedia.org/wiki/File:15-09-26-RalfR-WLC-0100.jpg",
      modifications: "Background removed, resized and optimized",
    },
  },
  {
    id: "boulard-calvados",
    slug: "boulard-calvados-pays-dauge",
    name: "Boulard Calvados Pays d'Auge",
    description: "A French apple brandy with baked apple, caramel and subtle spice.",
    price: 49.99,
    compareAtPrice: 59.99,
    image: "https://res.cloudinary.com/dnkgn54ss/image/upload/v1796056224/mart/products/boulard-calvados-pays-dauge.webp",
    category: "Brandy",
    subcategory: "Regular Brandy",
    ratings: [],
    imageCredit: {
      artist: "Miika Silfverberg",
      license: "CC BY-SA 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0",
      source: "https://commons.wikimedia.org/wiki/File:Bottle_of_Boulard_calvados.jpg",
      modifications: "Background removed, resized and optimized",
    },
  },
  {
    id: "yoshinoya-sake",
    slug: "yoshinoya-junmai-sake",
    name: "Yoshinoya Junmai Sake",
    description: "A traditional Japanese sake with a clean rice profile, best served chilled.",
    price: 16.99,
    compareAtPrice: 19.99,
    image: "https://res.cloudinary.com/dnkgn54ss/image/upload/v1796056225/mart/products/yoshinoya-junmai-sake.webp",
    category: "Japanese Liquor",
    subcategory: "Sake",
    ratings: [],
    imageCredit: {
      artist: "毒島みるく",
      license: "CC0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source: "https://commons.wikimedia.org/wiki/File:Sake_of_Yoshinoya.jpg",
      modifications: "Background removed, resized and optimized",
    },
  },
  {
    id: "schweppes-tonic",
    slug: "schweppes-indian-tonic-water",
    name: "Schweppes Indian Tonic Water",
    description: "A crisp, bittersweet tonic mixer for gin, vodka and long drinks.",
    price: 4.49,
    compareAtPrice: 5.49,
    image: "https://res.cloudinary.com/dnkgn54ss/image/upload/v1796056227/mart/products/schweppes-indian-tonic-water.webp",
    category: "Mixers",
    ratings: [],
    imageCredit: {
      artist: "Reedy",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
      source: "https://commons.wikimedia.org/wiki/File:Schweppes_Indian_Tonic_Water_(front).jpg",
      modifications: "Background removed, resized and optimized",
    },
  },
  {
    id: "coca-cola-can",
    slug: "coca-cola-can-330ml",
    name: "Coca-Cola Original Taste 330ml",
    description: "A chilled classic cola with a sparkling, refreshing finish.",
    price: 2.49,
    compareAtPrice: 2.99,
    image: "https://res.cloudinary.com/dnkgn54ss/image/upload/v1796056229/mart/products/coca-cola-can-330ml.webp",
    category: "Beverages",
    ratings: [],
    imageCredit: {
      artist: "robin_24",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0",
      source: "https://commons.wikimedia.org/wiki/File:Holidays_are_coming_(5159553250).jpg",
      modifications: "Background removed, resized and optimized",
    },
  },
  {
    id: "marlboro-menthol",
    slug: "marlboro-menthol-cigarettes",
    name: "Marlboro Menthol Cigarettes",
    description: "A menthol cigarette pack with a smooth, cool tobacco profile.",
    price: 12.99,
    compareAtPrice: 14.99,
    image: "https://res.cloudinary.com/dnkgn54ss/image/upload/v1796056231/mart/products/marlboro-menthol-cigarettes.webp",
    category: "Tobacco",
    subcategory: "Cigarette",
    ratings: [],
    imageCredit: {
      artist: "Pittigrilli",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0",
      source: "https://commons.wikimedia.org/wiki/File:Marlboro_Menthol_cigarette_pack_(2023)_from_US_duty-free_shop_without_any_warning_signs_(perspective_view).jpg",
      modifications: "Background removed, resized and optimized",
    },
  },
  {
    id: "cobalt-tumbler",
    slug: "cobalt-arch-tumbler",
    name: "Cobalt Blue Arch Tumbler",
    description: "A bold cobalt glass tumbler with a classic patterned profile.",
    price: 18.99,
    compareAtPrice: 24.99,
    image: "https://res.cloudinary.com/dnkgn54ss/image/upload/v1796056233/mart/products/cobalt-arch-tumbler.webp",
    category: "Glass",
    ratings: [],
    imageCredit: {
      artist: "James St. John",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0",
      source: "https://commons.wikimedia.org/wiki/File:Heisey_glass_(1417_Arch_tumbler;_Cobalt)_(1933-1939).jpg",
      modifications: "Background removed, resized and optimized",
    },
  },
  {
    id: "ballreichs-marcelled-chips",
    slug: "ballreichs-marcelled-potato-chips",
    name: "Ballreich's Marcelled Potato Chips",
    description: "Crunchy, lightly salted potato chips in a classic family-size bag.",
    price: 3.99,
    compareAtPrice: 4.99,
    image: "https://res.cloudinary.com/dnkgn54ss/image/upload/v1796056234/mart/products/ballreichs-marcelled-potato-chips.webp",
    category: "Snacks",
    ratings: [],
    imageCredit: {
      artist: "Mbrickn",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
      source: "https://commons.wikimedia.org/wiki/File:Ballreich%27s.jpg",
      modifications: "Background removed, resized and optimized",
    },
  },
  {
    id: "celebration-gift-basket",
    slug: "celebration-gift-basket",
    name: "Mart Celebration Gift Basket",
    description: "A ready-to-gift basket filled with sweet and savory treats for sharing.",
    price: 59.99,
    compareAtPrice: 79.99,
    image: "https://res.cloudinary.com/dnkgn54ss/image/upload/v1796056236/mart/products/celebration-gift-basket.webp",
    category: "Offers",
    ratings: [],
    imageCredit: {
      artist: "Geschenkkorb-Laden",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0",
      source: "https://commons.wikimedia.org/wiki/File:Geschenkkorb-herbert.jpg",
      modifications: "Background removed, resized and optimized",
    },
  },
];

const productImageDescriptions: Record<string, string> = {
  "guidalberto-2024": "Sassicaia Guidalberto 2024 red wine in a dark glass bottle with a cream label and burgundy capsule.",
  "le-difese-2024": "Sassicaia Le Difese 2024 red wine in a dark glass bottle with a cream and maroon label.",
  "louro-godello": "Rafael Palacios Godello Louro white wine in a slender bottle with a pale yellow label.",
  "fombrauge-2019": "Chateau Fombrauge 2019 red wine in a dark glass bottle with a cream label.",
  "saintayme-2021": "Chateau Saintayme 2021 red wine in a dark glass bottle with a classic cream label.",
  "medinet-rose": "Medinet rosé wine in a clear bottle with a pink label.",
  "frank-family-sparkling": "California sparkling wine served in a clear wine glass.",
  "whyte-mackay-special-red": "Whyte & Mackay Scotch whisky in a clear bottle with a red and gold label.",
  "smirnoff-no-21": "Smirnoff No. 21 vodka in a clear bottle with a silver and red label.",
  "brau-schneider-helles": "Brau Schneider Helles lager in a green glass bottle with a cream label.",
  "gordons-london-dry": "Gordon's London Dry Gin in a clear square bottle with a yellow cap and red-and-yellow label.",
  "ron-botran-anejo-8": "Ron Botrán Añejo rum in a clear bottle with a warm tan label.",
  "chum-churum-soju": "Chum Churum soju in a clear green-tinted bottle with a green label.",
  "sierra-reposado": "Sierra Reposado tequila in a clear bottle with a cream and brown label.",
  "boulard-calvados": "Boulard Calvados in an amber glass bottle with a cream label.",
  "yoshinoya-sake": "Yoshinoya Junmai sake in a slender bottle with a pale Japanese label.",
  "schweppes-tonic": "Schweppes Indian Tonic Water in a clear glass bottle with yellow labels and a gold cap.",
  "coca-cola-can": "Coca-Cola Original Taste in a red aluminum can with white lettering.",
  "marlboro-menthol": "Marlboro Menthol cigarettes in a red and white cigarette pack.",
  "cobalt-tumbler": "Cobalt blue glass tumbler with an embossed arch pattern.",
  "ballreichs-marcelled-chips": "Ballreich's Marcelled potato chips in a yellow family-size bag.",
  "celebration-gift-basket": "Mart celebration gift basket filled with assorted sweet and savory treats.",
};

export function productImageDescription(product: Product) {
  return productImageDescriptions[product.id] ?? product.name;
}

export const trendingProducts = [
  products[17],
  products[7],
  products[10],
  products[13],
  products[8],
  products[5],
  products[11],
  products[9],
  products[12],
  products[16],
];

export const popularDrinks = [
  products[7],
  products[10],
  products[11],
  products[8],
  products[9],
  products[13],
  products[17],
  products[16],
];

export const heroSlides = [
  {
    title: "Founding Fathers Approved",
    description: "Classic Whisky for Moments Worth Celebrating",
    cta: "SHOP THE COLLECTION",
    href: "/products?category=whisky",
    image: "/images/hero-founders.jpg",
    imagePosition: "center",
  },
  {
    title: "A Toast Worth Remembering",
    description: "Discover Wine for Every Celebration",
    cta: "SHOW NOW",
    href: "/products?category=wine",
    image: "/images/hero-toast.jpg",
    imagePosition: "center",
  },
  {
    title: "Raise Your Glass",
    description: "Beer, Spirits and Mixers for Every Occasion",
    cta: "SHOP NOW",
    href: "/products",
    image: "/images/hero-raise.jpg",
    imagePosition: "center",
  },
];

export function formatPrice(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);
}
