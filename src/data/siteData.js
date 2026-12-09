export const WHY_CHOOSE_ITEMS = [
  {
    id: 'taste',
    icon: 'Flame',
    title: "Eng yaxshi ta'm",
    description:
      "Har bir kotlet ochiq olovda maxsus ziravorlar bilan pishiriladi va o'ziga xos tutunli ta'mga ega bo'ladi.",
  },
  {
    id: 'delivery',
    icon: 'Zap',
    title: 'Tez yetkazib berish',
    description:
      "Buyurtmangiz issiq termopaketlarda o'rtacha 25–30 daqiqa ichida eshigingizgacha yetkaziladi.",
  },
  {
    id: 'quality',
    icon: 'ShieldCheck',
    title: 'Sifat kafolati',
    description:
      "100% halol va kunlik yangi mahsulotlar, xalqaro oshxona standartlari asosida tayyorlanadi.",
  },
  {
    id: 'offers',
    icon: 'Sparkles',
    title: 'Doimiy aksiyalar',
    description:
      "Har hafta yangilanadigan combo to'plamlar, chegirmalar va doimiy mijozlar uchun bonuslar.",
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    title: 'Double Smash Burger',
    tag: 'Burgerlar',
    image: '/images/burger-double.jpg',
    span: 'large',
  },
  {
    id: 'gal-2',
    title: 'Royal Chef Burger',
    tag: 'Signature',
    image: '/images/burger-truffle.jpg',
    span: 'normal',
  },
  {
    id: 'gal-3',
    title: 'Qarsildoq Kartoshka Fri',
    tag: 'Garnir',
    image: '/images/fries-golden.jpg',
    span: 'normal',
  },
  {
    id: 'gal-4',
    title: 'Grill Hot-Dog',
    tag: 'Hot-Dog',
    image: '/images/hotdog-classic.jpg',
    span: 'normal',
  },
  {
    id: 'gal-5',
    title: 'Muzdek Ichimliklar',
    tag: 'Ichimliklar',
    image: '/images/drink-cola.jpg',
    span: 'normal',
  },
  {
    id: 'gal-6',
    title: 'Restoran Atmosferasi',
    tag: 'Interyer',
    image: '/images/gallery-interior.jpg',
    span: 'wide',
  },
];

export const REVIEWS_DATA = [
  {
    id: 1,
    name: 'Azizbek Karimov',
    role: 'Doimiy mijoz',
    avatar: 'AK',
    rating: 5,
    text: "Toshkentdagi eng mazali burgerlar shu yerda! Double Burger kotleti shunchalik sersuvki, birinchi tishlamdanoq farqni sezasiz. Yetkazib berish ham juda tez.",
  },
  {
    id: 2,
    name: 'Madina Rustamova',
    role: 'Food blogger',
    avatar: 'MR',
    rating: 5,
    text: "Restoran atmosferasi va dizayni juda zamonaviy, qora va oltin uslubi premium kayfiyat beradi. Cheese Burger va Chef Limonad kombinatsiyasi — mukammal!",
  },
  {
    id: 3,
    name: 'Sardorbek Alimov',
    role: 'Tadbirkor',
    avatar: 'SA',
    rating: 5,
    text: "Ofisga tez-tez Family Combo buyurtma qilamiz. Har safar issiq, chiroyli qadoqlangan va o'z vaqtida yetib keladi. Barcha hamkasblarimga yoqadi.",
  },
  {
    id: 4,
    name: 'Dilnoza Toshmatova',
    role: 'Talaba',
    avatar: 'DT',
    rating: 5,
    text: "Aksiyalari juda qulay! Burger + Coca-Cola to'plami hamyonbop va to'yimli. Oshpazlarning mahorati taom ta'mida yaqqol ko'rinib turibdi.",
  },
  {
    id: 5,
    name: 'Jasur Mahmudov',
    role: 'Dizayner',
    avatar: 'JM',
    rating: 5,
    text: "Hot-Dog va qarsildoq fri menga juda yoqdi. Sosiskasi haqiqiy grill ta'mida, bulochkasi esa yumshoq va yangi. Albatta yana kelamiz!",
  },
];

export const SPECIAL_OFFERS = [
  {
    id: 'offer-1',
    menuId: 'burger-cola-promo',
    title: 'Burger + Coca-Cola',
    discount: '-16% CHEGIRMA',
    description:
      "Classic Burger va muzdek Coca-Cola 0.4L birgalikda maxsus kunlik narxda.",
    price: 54000,
    oldPrice: 64000,
    image: '/images/burger-classic.jpg',
  },
  {
    id: 'offer-2',
    menuId: 'double-burger-promo',
    title: '2 Burger Combo',
    discount: '-18% CHEGIRMA',
    description:
      "2 ta Cheese Burger, 2 ta qarsildoq fri va 2 ta muzdek ichimlik — juftliklar uchun.",
    price: 115000,
    oldPrice: 139000,
    image: '/images/combo-set.jpg',
  },
  {
    id: 'offer-3',
    menuId: 'family-combo',
    title: 'Family Combo',
    discount: '-20% TOP AKSIYA',
    description:
      "4 ta burger, 2 ta katta fri, hot-dog va 1.5L ichimlik — katta davra uchun.",
    price: 179000,
    oldPrice: 225000,
    image: '/images/combo-family.jpg',
  },
  {
    id: 'offer-4',
    menuId: 'cheese-hotdog',
    title: 'Hot-Dog Special',
    discount: 'YANGI TA’M',
    description:
      "Issiq pishloq sousli Cheese Hot-Dog va qarsildoq piyoz chiplari bilan.",
    price: 36000,
    oldPrice: 44000,
    image: '/images/hotdog-cheese.jpg',
  },
];
