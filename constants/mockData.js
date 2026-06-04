export const defaultCustomerLocation = { latitude: -29.3158, longitude: 27.4869 };

const catalogAssets = {
  pnpStorefront: require("../assets/catalog/pnp-storefront.jpg"),
  pnpLogo: require("../assets/catalog/pnp-logo.png"),
  pnpCatalogueGreatDeals: require("../assets/catalog/pnp-catalogue-great-deals.jpg"),
  pnpCatalogueFoodPage: require("../assets/catalog/pnp-catalogue-food-page.jpg"),
  pnpCatalogueSeriousValue: require("../assets/catalog/pnp-catalogue-serious-value.jpg"),
  pnpCatalogueFreshEveryday: require("../assets/catalog/pnp-catalogue-fresh-everyday.jpg"),
  pnpGroceryFlyer1: require("../assets/catalog/pnp-grocery-flyer-1.jpg"),
  pnpGroceryFlyer2: require("../assets/catalog/pnp-grocery-flyer-2.jpg"),
  pnpLiquorLogo: require("../assets/catalog/pnp-liquor-logo.png"),
  pnpLiquorCastleLite: require("../assets/catalog/pnp-liquor-castle-lite.jpg"),
  pnpLiquorHeineken: require("../assets/catalog/pnp-liquor-heineken.jpg"),
  pnpLiquorKwv: require("../assets/catalog/pnp-liquor-kwv.jpg"),
  pnpLiquorFlyer: require("../assets/catalog/pnp-liquor-flyer.jpg"),
  shopriteLogo: require("../assets/catalog/shoprite-logo.png"),
  shopriteGroceryFlyer1: require("../assets/catalog/shoprite-grocery-flyer-1.jpg"),
  shopriteGroceryFlyer2: require("../assets/catalog/shoprite-grocery-flyer-2.jpg"),
  shopriteWhiteStarMaizeMeal: require("../assets/catalog/shoprite-white-star-maize-meal-10kg.jpg"),
  shopriteTasticRice: require("../assets/catalog/shoprite-tastic-rice-2kg.png"),
  shopriteLiquorLogo: require("../assets/catalog/shoprite-liquor-logo.png"),
  shopriteLiquorFlyer: require("../assets/catalog/shoprite-liquor-flyer.jpg"),
  sefalanaShopperLogo: require("../assets/catalog/sefalana-shopper-logo.png"),
  sefalanaCatalogueFoodHousehold: require("../assets/catalog/sefalana-catalogue-food-household.jpg"),
  sefalanaCloverCustard: require("../assets/catalog/sefalana-clover-custard.jpg"),
  sefalanaBlissIceCream: require("../assets/catalog/sefalana-bliss-ice-cream.jpg"),
  sefalanaWinterSpecials: require("../assets/catalog/sefalana-winter-specials.jpg"),
  sefalanaCatalogueGrid: require("../assets/catalog/sefalana-catalogue-grid.jpg"),
  sefalanaLiquorFlyer: require("../assets/catalog/sefalana-liquor-flyer.jpg"),
  liquorBugBlue: require("../assets/catalog/liquor-bug-blue.jpg"),
  liquorHennessy: require("../assets/catalog/liquor-hennessy.jpg"),
  liquorGordonsGin: require("../assets/catalog/liquor-gordons-gin.jpg"),
  clicksTropicalLotion: require("../assets/catalog/clicks-tropical-lotion.jpg"),
  clicksRooibosLotion: require("../assets/catalog/clicks-rooibos-body-lotion.jpg"),
  clicksVitalFolicB12: require("../assets/catalog/clicks-vital-folic-b12.jpg"),
  clicksFolicAcid: require("../assets/catalog/clicks-folic-acid.jpg"),
  clicksPrenatal: require("../assets/catalog/clicks-prenatal-trimester.jpg"),
  clicksStressSupport: require("../assets/catalog/clicks-stress-support.jpg"),
  clicksVitaminC: require("../assets/catalog/clicks-vitamin-c.jpg"),
  clicksEucerinPromo: require("../assets/catalog/clicks-eucerin-promo.jpg"),
  clicksPortiaPromo: require("../assets/catalog/clicks-portia-promo.jpg"),
  clicksDryprotectPromo: require("../assets/catalog/clicks-dryprotect-promo.jpg"),
  clicksMidmonthSavings: require("../assets/catalog/clicks-midmonth-savings.jpg"),
  clicksDovePromo: require("../assets/catalog/clicks-dove-promo.jpg"),
  clicksApplianceDeals: require("../assets/catalog/clicks-appliance-deals.jpg"),
  clicksCashbackPromo: require("../assets/catalog/clicks-cashback-promo.jpg")
};

export const kmBetween = (a, b) => {
  const toRad = (value) => (value * Math.PI) / 180;
  const earthKm = 6371;
  const dLat = toRad(b.latitude - a.latitude);
  const dLon = toRad(b.longitude - a.longitude);
  const lat1 = toRad(a.latitude);
  const lat2 = toRad(b.latitude);
  const h =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return earthKm * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
};

export const nearestBranchFor = (branches, location = defaultCustomerLocation) => {
  const nearest = branches
    .map((branch) => ({ ...branch, distanceKm: kmBetween(location, branch) }))
    .sort((a, b) => a.distanceKm - b.distanceKm)[0];

  return {
    ...nearest,
    distanceLabel: `${nearest.distanceKm.toFixed(1)} km`
  };
};

export const categories = [
  { id: "cat-all", name: "All", icon: "apps" },
  { id: "cat-grocery", name: "Groceries", icon: "basket" },
  { id: "cat-produce", name: "Fresh Produce", icon: "leaf" },
  { id: "cat-bakery", name: "Bakery", icon: "cafe" },
  { id: "cat-meat", name: "Meat", icon: "restaurant" },
  { id: "cat-liquor", name: "Liquor", icon: "wine" },
  { id: "cat-pharmacy", name: "Pharmacy", icon: "medical" },
  { id: "cat-beauty", name: "Health & Beauty", icon: "sparkles" },
  { id: "cat-household", name: "Household", icon: "home" }
];

export const banners = [
  {
    id: "banner-1",
    title: "Nearest branch delivery",
    subtitle: "Mabenkeleng picks the closest branch around Maseru for faster fulfilment.",
    gradient: ["#0B4FB3", "#123B7A"]
  },
  {
    id: "banner-2",
    title: "Winter pantry week",
    subtitle: "Maize meal, tea, soup, medicine, blankets and essentials.",
    gradient: ["#0D8E6F", "#1C6E58"]
  }
];

export const savingsTools = [
  { id: "search", title: "Search & compare", subtitle: "Find deals by item, brand, category, or store.", icon: "search", href: "/search" },
  { id: "catalogues", title: "Catalogues", subtitle: "Browse every catalogue by date and store.", icon: "newspaper", href: "/savings?section=catalogues" },
  { id: "saved", title: "Saved deals", subtitle: "Heart products and collect them here.", icon: "heart", href: "/savings?section=saved" },
  { id: "list", title: "Shopping list", subtitle: "Cart items become your smart shopping list.", icon: "list", href: "/cart" },
  { id: "stores", title: "Nearby stores", subtitle: "See branch info, maps, distance, and hours.", icon: "location", href: "/store" },
  { id: "coupons", title: "Coupons", subtitle: "Apply coupon savings before checkout.", icon: "ticket", href: "/savings?section=coupons" },
  { id: "notifications", title: "Notifications", subtitle: "Deal alerts and expiry reminders.", icon: "notifications", href: "/savings?section=alerts" },
  { id: "trending", title: "Trending", subtitle: "Popular offers sorted to the top.", icon: "flame", href: "/savings?section=trending" }
];

export const coupons = [
  { id: "coupon-1", code: "CLICKSSOAP20", title: "Soap saver", description: "Save LSL 20 on health and beauty deals over LSL 100.", discount: 20 },
  { id: "coupon-2", code: "FLYER50", title: "Flyer basket bonus", description: "Save LSL 50 when your shopping list reaches LSL 500.", discount: 50 },
  { id: "coupon-3", code: "NEARBY15", title: "Nearby store delivery", description: "Save LSL 15 when ordering from the nearest branch.", discount: 15 }
];

const rawStores = [
  {
    id: "store-1",
    name: "Shoprite Lesotho",
    category: "Groceries",
    rating: 4.7,
    deliveryFee: 22,
    deliveryTime: "20-35 min",
    isOpen: true,
    coverImage: catalogAssets.shopriteGroceryFlyer1,
    logo: catalogAssets.shopriteLogo,
    accent: "#0B4FB3",
    sections: [
      {
        id: "shop",
        name: "Shop",
        accent: "#E21B2D",
        productDepartment: "shop",
        catalogTitle: "Shoprite catalogues",
        catalogImages: [
          { title: "Exclusive Deals", image: catalogAssets.shopriteGroceryFlyer1 },
          { title: "Low-price groceries", image: catalogAssets.shopriteGroceryFlyer2 }
        ]
      },
      {
        id: "liquor",
        name: "Liquor",
        accent: "#111827",
        productDepartment: "liquor",
        catalogTitle: "Shoprite liquor catalogues",
        catalogImages: [
          { title: "Lesotho favourites", image: catalogAssets.shopriteLiquorFlyer }
        ]
      }
    ],
    branches: [
      { name: "Shoprite Maseru Mall", address: "Maseru Mall, Koffi Annan Road", latitude: -29.33595, longitude: 27.486 },
      { name: "Shoprite LNDC Centre", address: "LNDC Centre, Kingsway, Maseru", latitude: -29.31378, longitude: 27.47948 }
    ]
  },
  {
    id: "store-2",
    name: "Pick n Pay Lesotho",
    category: "Groceries",
    rating: 4.6,
    deliveryFee: 18,
    deliveryTime: "25-40 min",
    isOpen: true,
    coverImage: catalogAssets.pnpStorefront,
    logo: catalogAssets.pnpLogo,
    accent: "#0D8E6F",
    sections: [
      {
        id: "shop",
        name: "Shop",
        accent: "#004B8D",
        productDepartment: "shop",
        catalogTitle: "Pick n Pay catalogues",
        catalogImages: [
          { title: "Great Deals", image: catalogAssets.pnpCatalogueGreatDeals },
          { title: "Food page", image: catalogAssets.pnpCatalogueFoodPage },
          { title: "Serious Value", image: catalogAssets.pnpCatalogueSeriousValue },
          { title: "Fresh Every Day", image: catalogAssets.pnpCatalogueFreshEveryday }
        ]
      },
      {
        id: "liquor",
        name: "Liquor",
        accent: "#003359",
        productDepartment: "liquor",
        catalogTitle: "Pick n Pay liquor catalogues",
        catalogImages: [
          { title: "Winter wine", image: catalogAssets.pnpLiquorFlyer }
        ]
      }
    ],
    branches: [
      { name: "Pick n Pay Maseru", address: "Maseru, Lesotho", latitude: -29.3167, longitude: 27.4833 },
      { name: "Pick n Pay Masianokeng", address: "Masianokeng, Maseru District", latitude: -29.3954, longitude: 27.4936 }
    ]
  },
  {
    id: "store-3",
    name: "Clicks Maseru",
    category: "Pharmacy",
    rating: 4.8,
    deliveryFee: 15,
    deliveryTime: "15-25 min",
    isOpen: true,
    coverImage: catalogAssets.clicksMidmonthSavings,
    logo: "https://clicks.co.za/_ui/desktop/theme-blue/clicks/image/logo.png",
    accent: "#D8B35E",
    sections: [
      {
        id: "shop",
        name: "Shop",
        accent: "#0072CE",
        productDepartment: "shop",
        catalogTitle: "Clicks catalogues",
        catalogImages: [
          { title: "Eucerin promo", image: catalogAssets.clicksEucerinPromo },
          { title: "Portia M", image: catalogAssets.clicksPortiaPromo },
          { title: "DryProtect", image: catalogAssets.clicksDryprotectPromo },
          { title: "Mid-month savings", image: catalogAssets.clicksMidmonthSavings },
          { title: "Dove deals", image: catalogAssets.clicksDovePromo },
          { title: "Appliance deals", image: catalogAssets.clicksApplianceDeals },
          { title: "Cashback promo", image: catalogAssets.clicksCashbackPromo }
        ]
      }
    ],
    branches: [
      { name: "Clicks Maseru Mall", address: "Shop 64, Maseru Mall", latitude: -29.33586, longitude: 27.48197 }
    ]
  },
  {
    id: "store-4",
    name: "Woolworths Pioneer Mall",
    category: "Groceries",
    rating: 4.5,
    deliveryFee: 24,
    deliveryTime: "25-45 min",
    isOpen: true,
    coverImage: "https://assets.woolworthsstatic.co.za/Fresh-Full-Cream-Ayrshire-Milk-2-L-20026875.jpg?V=Vewa&o=eyJidWNrZXQiOiJ3dy1vbmxpbmUtaW1hZ2UtcmVzaXplIiwia2V5IjoiaW1hZ2VzL2VsYXN0aWNlcmEvcHJvZHVjdHMvaGVyby8yMDIzLTA5LTI3LzIwMDI2ODc1X2hlcm8uanBnIn0&",
    logo: "https://www.woolworths.co.za/images/static/favicon-32x32.png?v=kPgdonaQxO",
    accent: "#111827",
    branches: [
      { name: "Woolworths Pioneer Mall", address: "Pioneer Mall, Maseru", latitude: -29.3153, longitude: 27.4866 }
    ]
  },
  {
    id: "store-5",
    name: "Sefalana Cash & Carry",
    category: "Wholesale",
    rating: 4.4,
    deliveryFee: 28,
    deliveryTime: "30-50 min",
    isOpen: true,
    coverImage: catalogAssets.sefalanaShopperLogo,
    logo: catalogAssets.sefalanaShopperLogo,
    accent: "#C9963E",
    sections: [
      {
        id: "shop",
        name: "Shop",
        accent: "#F9B000",
        productDepartment: "shop",
        catalogTitle: "Sefalana catalogues",
        catalogImages: [
          { title: "Food and household", image: catalogAssets.sefalanaCatalogueFoodHousehold },
          { title: "Winter specials", image: catalogAssets.sefalanaWinterSpecials },
          { title: "Catalogue grid", image: catalogAssets.sefalanaCatalogueGrid }
        ]
      },
      {
        id: "liquor",
        name: "Liquor",
        accent: "#003F7D",
        productDepartment: "liquor",
        catalogTitle: "Sefalana liquor catalogues",
        catalogImages: [
          { title: "Sefalana Liquor", image: catalogAssets.sefalanaLiquorFlyer }
        ]
      }
    ],
    branches: [
      { name: "Sefalana Maseru West", address: "Maseru West / Station Area", latitude: -29.3131, longitude: 27.4712 },
      { name: "Sefalana Maputsoe", address: "Maputsoe, Leribe District", latitude: -28.8865, longitude: 27.8994 }
    ]
  },
  {
    id: "store-6",
    name: "Fruit & Veg Maseru",
    category: "Fresh Produce",
    rating: 4.5,
    deliveryFee: 16,
    deliveryTime: "20-30 min",
    isOpen: true,
    coverImage: "https://assets.woolworthsstatic.co.za/Fresh-Full-Cream-Ayrshire-Milk-2-L-20026875.jpg?V=Vewa&o=eyJidWNrZXQiOiJ3dy1vbmxpbmUtaW1hZ2UtcmVzaXplIiwia2V5IjoiaW1hZ2VzL2VsYXN0aWNlcmEvcHJvZHVjdHMvaGVyby8yMDIzLTA5LTI3LzIwMDI2ODc1X2hlcm8uanBnIn0&",
    logo: "",
    accent: "#0D8E6F",
    branches: [
      { name: "Fruit & Veg Maseru", address: "Maseru fresh produce market area", latitude: -29.3192, longitude: 27.4803 }
    ]
  }
];

export const storesWithNearest = (location = defaultCustomerLocation) => rawStores.map((store) => {
  const nearestBranch = nearestBranchFor(store.branches, location);
  return {
    ...store,
    nearestBranch,
    address: nearestBranch.address,
    distance: nearestBranch.distanceLabel
  };
});

export const stores = storesWithNearest();

export const products = [
  {
    id: "product-1",
    storeId: "store-1",
    department: "shop",
    category: "Groceries",
    name: "White Star Super Maize Meal",
    price: 109.99,
    unit: "10kg",
    description: "Official White Star super maize meal product, available in 1kg, 2.5kg, 5kg, 10kg, 12.5kg and 25kg packs.",
    nutrition: "High-energy fortified maize meal with vitamin A, B vitamins, iron and zinc.",
    image: catalogAssets.shopriteWhiteStarMaizeMeal,
    fallbackImage: catalogAssets.shopriteGroceryFlyer1,
    sourceName: "White Star official product page",
    sourceUrl: "https://whitestar.africa/products/white-star-super-maize-meal/",
    tags: ["Pantry", "Family pack"]
  },
  {
    id: "product-2",
    storeId: "store-1",
    department: "shop",
    category: "Groceries",
    name: "Tastic Long Grain Parboiled Rice",
    price: 74.99,
    unit: "2kg",
    description: "Official Tastic everyday long grain parboiled rice product for curries, stews and weekday meals.",
    nutrition: "Carbohydrate pantry staple.",
    image: catalogAssets.shopriteTasticRice,
    fallbackImage: catalogAssets.shopriteGroceryFlyer2,
    sourceName: "Tastic official product range",
    sourceUrl: "https://www.tastic.co.za/product-range",
    tags: ["Pantry"]
  },
  {
    id: "product-3",
    storeId: "store-1",
    department: "shop",
    category: "Household",
    name: "Sunlight Dishwashing Liquid Original",
    price: 34.99,
    unit: "750ml",
    description: "Official Sunlight dishwashing liquid product for kitchen cleaning.",
    nutrition: "Household cleaning product.",
    image: "https://www.sunlight.co.za/images/h0nadbhvm6m4/5V9JXopXHIokre6oGF1ZaV/12ca7cd3ee8f06519860b46090d7a920/UHJvZHVjdF8xLnBuZw/1200w-1200h/sunlight-dishwashing-liquid.jpg",
    fallbackImage: "https://www.sunlight.co.za/images/h0nadbhvm6m4/4qz2BLpwahcb2G31wpAh3J/e8f8a0cf772d71fa78dcf7184be6a43d/UHJvZHVjdF8zLnBuZw/1200w-1200h/sunlight-extra-nature-dishwashing-liquid.jpg",
    sourceName: "Sunlight official product page",
    sourceUrl: "https://www.sunlight.co.za/products/sunlight-dishwashing-liquid",
    tags: ["Cleaning"]
  },
  {
    id: "product-4",
    storeId: "store-2",
    department: "shop",
    category: "Meat",
    name: "Chicken Braai Pack",
    price: 64.99,
    unit: "800g",
    description: "Real chicken braai pack product image used for the Pick n Pay meat shelf.",
    nutrition: "Protein-rich fresh chicken portions.",
    image: "https://cdn-ilemaim.nitrocdn.com/UGZauCOqDhxCFEBRbHElAVfTdrOdxUEp/assets/images/optimized/rev-56ee3bf/sovereign.co.za/wp-content/uploads/2021/08/CR_braai-pack-800g.jpg",
    fallbackImage: "https://www.pnp.co.za/assets/icons/favicon-32x32.png",
    sourceName: "Sovereign official product page",
    sourceUrl: "https://sovereign.co.za/sovereign-products/800g-braai-pack/",
    tags: ["Fresh", "Weekly"]
  },
  {
    id: "product-5",
    storeId: "store-2",
    department: "shop",
    category: "Bakery",
    name: "Blue Ribbon Classic Brown Sliced Bread",
    price: 16.99,
    unit: "700g",
    description: "Real Blue Ribbon Classic Brown Bread product for the Pick n Pay bakery shelf.",
    nutrition: "Bakery staple with carbohydrates and fibre.",
    image: "https://www.blueribbon.co.za/media/u4kigyu3/classic-brown.png?width=426.5498652291105&height=500",
    fallbackImage: "https://www.blueribbon.co.za/media/5mrhztn5/blue-ribbon-logo-large.png?width=150&height=150",
    sourceName: "Blue Ribbon official product page",
    sourceUrl: "https://www.blueribbon.co.za/our-products/products/classic-brown-bread-700g/",
    tags: ["Bakery"]
  },
  {
    id: "product-6",
    storeId: "store-2",
    department: "shop",
    category: "Fresh Produce",
    name: "PnP Red Apples",
    price: 40.0,
    unit: "3kg",
    description: "Real red apple product photo used for the Pick n Pay produce shelf.",
    nutrition: "Fruit with fibre and vitamin C.",
    image: "https://assets.woolworthsstatic.co.za/Top-Red-Apples-1-5-kg-20051518.jpg?V=r5ya&o=eyJidWNrZXQiOiJ3dy1vbmxpbmUtaW1hZ2UtcmVzaXplIiwia2V5IjoiaW1hZ2VzL2VsYXN0aWNlcmEvcHJvZHVjdHMvaGVyby8yMDI0LTA1LTIxLzIwMDUxNTE4X2hlcm8uanBnIn0&",
    fallbackImage: "https://www.pnp.co.za/assets/icons/favicon-32x32.png",
    sourceName: "Woolworths apples catalogue",
    sourceUrl: "https://www.woolworths.co.za/cat/Fresh-Fruit-/Apples-Pears/_/N-fski37?No=0&inv=0",
    tags: ["Fruit"]
  },
  {
    id: "product-7",
    storeId: "store-3",
    department: "shop",
    category: "Pharmacy",
    name: "Vital Folic & B12 Complex",
    price: 92.99,
    unit: "60 tablets",
    description: "Vitamin supplement product from the Clicks wellness shelf.",
    nutrition: "Supplement product.",
    image: catalogAssets.clicksVitalFolicB12,
    fallbackImage: catalogAssets.clicksFolicAcid,
    sourceName: "Clicks catalogue",
    sourceUrl: "https://clicks.co.za/",
    tags: ["Wellness"]
  },
  {
    id: "product-8",
    storeId: "store-3",
    department: "shop",
    category: "Pharmacy",
    name: "Clicks Vitamin C & Zinc",
    price: 96.99,
    unit: "100 capsules",
    description: "Official Clicks Vitamin C and Zinc supplement listing.",
    nutrition: "Supplement product.",
    image: catalogAssets.clicksVitaminC,
    fallbackImage: catalogAssets.clicksMidmonthSavings,
    sourceName: "Clicks product page",
    sourceUrl: "https://clicks.co.za/clicks_vitamin-c-and-zinc-500mg-100-capsules/p/337062",
    tags: ["Wellness"]
  },
  {
    id: "product-22",
    storeId: "store-3",
    department: "shop",
    category: "Health & Beauty",
    name: "Dettol Eventone Soap Pomegranate",
    price: 19.99,
    unit: "175g",
    description: "Beauty soap deal styled after the Clicks product grid.",
    nutrition: "Personal care product.",
    image: catalogAssets.clicksDovePromo,
    fallbackImage: catalogAssets.clicksMidmonthSavings,
    sourceName: "Clicks promotion",
    sourceUrl: "https://clicks.co.za/",
    tags: ["See Promotion"]
  },
  {
    id: "product-23",
    storeId: "store-3",
    department: "shop",
    category: "Health & Beauty",
    name: "Protex Fresh Soap Bar Value Pack",
    price: 64.99,
    unit: "4 x 175g",
    description: "Soap value pack deal for comparing weekly specials.",
    nutrition: "Personal care product.",
    image: catalogAssets.clicksDovePromo,
    fallbackImage: catalogAssets.clicksMidmonthSavings,
    sourceName: "Clicks promotion",
    sourceUrl: "https://clicks.co.za/",
    tags: ["See Promotion"]
  },
  {
    id: "product-24",
    storeId: "store-3",
    department: "shop",
    category: "Health & Beauty",
    name: "Clicks Tropical Body Lotion",
    price: 39.99,
    unit: "400ml",
    description: "Body lotion offer from the Clicks catalogue.",
    nutrition: "Personal care product.",
    image: catalogAssets.clicksTropicalLotion,
    fallbackImage: catalogAssets.clicksMidmonthSavings,
    sourceName: "Clicks catalogue",
    sourceUrl: "https://clicks.co.za/",
    tags: ["Trending"]
  },
  {
    id: "product-9",
    storeId: "store-4",
    department: "shop",
    category: "Groceries",
    name: "Fresh Full Cream Ayrshire Milk",
    price: 37.0,
    unit: "2L",
    description: "Woolworths fresh full cream Ayrshire milk product.",
    nutrition: "Calcium and protein.",
    image: "https://assets.woolworthsstatic.co.za/Fresh-Full-Cream-Ayrshire-Milk-2-L-20026875.jpg?V=Vewa&o=eyJidWNrZXQiOiJ3dy1vbmxpbmUtaW1hZ2UtcmVzaXplIiwia2V5IjoiaW1hZ2VzL2VsYXN0aWNlcmEvcHJvZHVjdHMvaGVyby8yMDIzLTA5LTI3LzIwMDI2ODc1X2hlcm8uanBnIn0&",
    fallbackImage: "https://www.woolworths.co.za/images/static/favicon-32x32.png?v=kPgdonaQxO",
    sourceName: "Woolworths product page",
    sourceUrl: "https://www.woolworths.co.za/prod/_/A-20026875",
    tags: ["Dairy"]
  },
  {
    id: "product-10",
    storeId: "store-4",
    department: "shop",
    category: "Bakery",
    name: "All Butter Croissants",
    price: 74.99,
    unit: "4 pack",
    description: "Woolworths all butter croissants, made with butter and free range eggs.",
    nutrition: "Bakery product.",
    image: "https://assets.woolworthsstatic.co.za/All-Butter-Croissants-4-pk-20018986.jpg?V=V4ks&o=eyJidWNrZXQiOiJ3dy1vbmxpbmUtaW1hZ2UtcmVzaXplIiwia2V5IjoiaW1hZ2VzL2VsYXN0aWNlcmEvcHJvZHVjdHMvaGVyby8yMDIwLTExLTI0LzIwMDE4OTg2X2hlcm8uanBnIn0&",
    fallbackImage: "https://www.woolworths.co.za/images/static/favicon-32x32.png?v=kPgdonaQxO",
    sourceName: "Woolworths product page",
    sourceUrl: "https://www.woolworths.co.za/prod/Food/Food-Basket/W-Today/Breakfast/All-Butter-Croissants-4Pk/_/A-20018986",
    tags: ["Bakery"]
  },
  {
    id: "product-11",
    storeId: "store-5",
    department: "shop",
    category: "Groceries",
    name: "Clover Vanilla Custard Powder",
    price: 24.99,
    unit: "1kg",
    description: "Food item from the Sefalana Shopper catalogue.",
    nutrition: "Pantry staple.",
    image: catalogAssets.sefalanaCloverCustard,
    fallbackImage: catalogAssets.sefalanaCatalogueFoodHousehold,
    sourceName: "Sefalana Shopper catalogue",
    sourceUrl: "https://www.sefalana.com/",
    tags: ["Bulk"]
  },
  {
    id: "product-12",
    storeId: "store-5",
    department: "shop",
    category: "Groceries",
    name: "Clover Bliss Double Cream Dessert",
    price: 44.99,
    unit: "1kg",
    description: "Food item from the Sefalana Shopper catalogue.",
    nutrition: "Dairy dessert.",
    image: catalogAssets.sefalanaBlissIceCream,
    fallbackImage: catalogAssets.sefalanaCatalogueFoodHousehold,
    sourceName: "Sefalana Shopper catalogue",
    sourceUrl: "https://www.sefalana.com/",
    tags: ["Dairy", "Dessert"]
  },
  {
    id: "product-13",
    storeId: "store-6",
    department: "shop",
    category: "Fresh Produce",
    name: "Large Potatoes",
    price: 49.99,
    unit: "2kg",
    description: "Real fresh produce item based on Woolworths potatoes and sweet potatoes catalogue.",
    nutrition: "Potassium-rich vegetable.",
    image: "https://assets.woolworthsstatic.co.za/Large-Potatoes-2-kg-20110994.jpg?V=9LJn&o=eyJidWNrZXQiOiJ3dy1vbmxpbmUtaW1hZ2UtcmVzaXplIiwia2V5IjoiaW1hZ2VzL2VsYXN0aWNlcmEvcHJvZHVjdHMvaGVyby8yMDI0LTEyLTExLzIwMTEwOTk0X2hlcm8uanBnIn0&",
    fallbackImage: "https://www.woolworths.co.za/images/static/favicon-32x32.png?v=kPgdonaQxO",
    sourceName: "Woolworths fresh vegetables catalogue",
    sourceUrl: "https://www.woolworths.co.za/cat/WBeauty/Food/Fruit-Vegetables-Salads/Fresh-Vegetables/Potatoes-Sweet-Potatoes/_/N-28y1zs",
    tags: ["Fresh"]
  },
  {
    id: "product-14",
    storeId: "store-6",
    department: "shop",
    category: "Fresh Produce",
    name: "Granny Smith Apples",
    price: 40.99,
    unit: "1.5kg",
    description: "Real fresh apples item from the Woolworths apples and pears catalogue.",
    nutrition: "Fibre and vitamin C.",
    image: "https://assets.woolworthsstatic.co.za/Granny-Smith-Apples-1-5-kg-20016425.jpg?V=4sBk&o=eyJidWNrZXQiOiJ3dy1vbmxpbmUtaW1hZ2UtcmVzaXplIiwia2V5IjoiaW1hZ2VzL2VsYXN0aWNlcmEvcHJvZHVjdHMvaGVyby8yMDI1LTA1LTIyLzIwMDE2NDI1X2hlcm8uanBnIn0&",
    fallbackImage: "https://www.woolworths.co.za/images/static/favicon-32x32.png?v=kPgdonaQxO",
    sourceName: "Woolworths apples catalogue",
    sourceUrl: "https://www.woolworths.co.za/cat/Fresh-Fruit-/Apples-Pears/_/N-fski37?No=0&inv=0",
    tags: ["Fruit"]
  },
  {
    id: "product-15",
    storeId: "store-1",
    department: "liquor",
    category: "Liquor",
    name: "Hennessy Very Special Cognac",
    price: 497.5,
    unit: "750ml",
    description: "LiquorShop cognac deal from the Shoprite liquor side.",
    nutrition: "Alcohol product. Not for persons under 18.",
    image: catalogAssets.liquorHennessy,
    fallbackImage: catalogAssets.shopriteLiquorLogo,
    sourceName: "Shoprite LiquorShop catalogue",
    sourceUrl: "https://www.shoprite.co.ls/",
    tags: ["Liquor", "Cognac"]
  },
  {
    id: "product-16",
    storeId: "store-1",
    department: "liquor",
    category: "Liquor",
    name: "Gordon's London Dry Gin",
    price: 159.99,
    unit: "750ml",
    description: "Gin item matched to the Shoprite liquor catalogue area.",
    nutrition: "Alcohol product. Not for persons under 18.",
    image: catalogAssets.liquorGordonsGin,
    fallbackImage: catalogAssets.shopriteLiquorLogo,
    sourceName: "Shoprite LiquorShop catalogue",
    sourceUrl: "https://www.shoprite.co.ls/",
    tags: ["Liquor", "Gin"]
  },
  {
    id: "product-17",
    storeId: "store-2",
    department: "liquor",
    category: "Liquor",
    name: "Castle Lite Bottles",
    price: 89.99,
    unit: "6 x 330ml",
    description: "Pick n Pay Liquor beer pack matched to the liquor side.",
    nutrition: "Alcohol product. Not for persons under 18.",
    image: catalogAssets.pnpLiquorCastleLite,
    fallbackImage: catalogAssets.pnpLiquorLogo,
    sourceName: "Pick n Pay Liquor catalogue",
    sourceUrl: "https://www.pnp.co.za/",
    tags: ["Liquor", "Beer"]
  },
  {
    id: "product-18",
    storeId: "store-2",
    department: "liquor",
    category: "Liquor",
    name: "Heineken Premium Lager",
    price: 109.99,
    unit: "6 pack",
    description: "Pick n Pay Liquor Heineken pack matched to the liquor side.",
    nutrition: "Alcohol product. Not for persons under 18.",
    image: catalogAssets.pnpLiquorHeineken,
    fallbackImage: catalogAssets.pnpLiquorLogo,
    sourceName: "Pick n Pay Liquor catalogue",
    sourceUrl: "https://www.pnp.co.za/",
    tags: ["Liquor", "Beer"]
  },
  {
    id: "product-19",
    storeId: "store-2",
    department: "liquor",
    category: "Liquor",
    name: "KWV Three",
    price: 174.99,
    unit: "750ml",
    description: "Pick n Pay Liquor KWV deal matched to the liquor side.",
    nutrition: "Alcohol product. Not for persons under 18.",
    image: catalogAssets.pnpLiquorKwv,
    fallbackImage: catalogAssets.pnpLiquorLogo,
    sourceName: "Pick n Pay Liquor catalogue",
    sourceUrl: "https://www.pnp.co.za/",
    tags: ["Liquor", "Brandy"]
  },
  {
    id: "product-20",
    storeId: "store-5",
    department: "liquor",
    category: "Liquor",
    name: "Gordon's London Dry Gin",
    price: 214.99,
    unit: "750ml",
    description: "Gin item matched to the Sefalana Liquor section.",
    nutrition: "Alcohol product. Not for persons under 18.",
    image: catalogAssets.liquorGordonsGin,
    fallbackImage: catalogAssets.sefalanaShopperLogo,
    sourceName: "Sefalana Liquor catalogue",
    sourceUrl: "https://www.sefalana.com/",
    tags: ["Liquor", "Promo"]
  },
  {
    id: "product-21",
    storeId: "store-5",
    department: "liquor",
    category: "Liquor",
    name: "Bug Blue",
    price: 12.99,
    unit: "20ml",
    description: "Bug Blue mini bottle matched to Sefalana Liquor.",
    nutrition: "Alcohol product. Not for persons under 18.",
    image: catalogAssets.liquorBugBlue,
    fallbackImage: catalogAssets.sefalanaShopperLogo,
    sourceName: "Sefalana Liquor catalogue",
    sourceUrl: "https://www.sefalana.com/",
    tags: ["Liquor"]
  }
];

export const activeOrder = {
  id: "order-1001",
  status: "On the way",
  eta: "14 min",
  total: 261.48,
  storeName: "Shoprite Lesotho",
  items: [
    { productId: "product-1", quantity: 1 },
    { productId: "product-9", quantity: 2 }
  ],
  progress: ["Preparing", "Driver assigned", "On the way"],
  driver: {
    name: "Teboho M.",
    phone: "+266 5900 1234",
    vehicle: "White Toyota Vitz"
  }
};

export const driverMetrics = [
  { label: "Trips today", value: "11" },
  { label: "Wallet", value: "LSL 1,480" },
  { label: "Acceptance", value: "96%" }
];
