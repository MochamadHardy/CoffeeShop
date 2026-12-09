/**
 * Data dummy menu & opsi kustomisasi DySlowkan Coffee & Beverage.
 * Digunakan sebagai pengganti API backend selama fase pengembangan frontend.
 */

export const MENU_CATEGORIES = [
  { id: 'all', label: 'Semua Menu', icon: 'restaurant_menu' },
  { id: 'kopi', label: 'Kopi Spesialti', icon: 'coffee' },
  { id: 'beverage', label: 'Non-Coffee Beverage', icon: 'local_bar' },
  { id: 'makanan', label: 'Makanan & Pastri', icon: 'bakery_dining' },
]

export const MENU_ITEMS = [
  {
    id: 'americano',
    name: 'Americano',
    category: 'kopi',
    categoryLabel: 'Kopi • Espresso',
    badge: 'Espresso Base',
    price: 26000,
    description:
      'Double shot Arabika Gayo dengan air mineral, rasa bersih dan aroma cokelat panggang.',
    baristaNote:
      'Menggunakan 100% Arabika Gayo sangrai medium-dark dengan karakter rasa cokelat panggang dan aftertaste bersih.',
    calories: '~15 kkal',
    pairingSuggestion: 'Butter Croissant',
    image: '/images/americano.jpg',
    servingLabel: 'Hot / Ice',
    temperatures: ['Hot', 'Ice'],
    defaultTemperature: 'Ice',
    customizable: true,
    isFeatured: true,
  },
  {
    id: 'cafe-latte',
    name: 'Cafe Latte',
    category: 'kopi',
    categoryLabel: 'Kopi • Milk Based',
    badge: 'Best Seller',
    price: 32000,
    description:
      'Espresso lembut dipadukan dengan susu segar bertekstur halus dan manis alami karamel.',
    baristaNote:
      'Menggunakan campuran 100% Arabika Gayo dan Flores sangrai medium dengan profil rasa cokelat kacang, karamel manis, dan tekstur susu yang lembut.',
    calories: '~160 kkal',
    pairingSuggestion: 'Butter Croissant',
    image: '/images/cafe-latte.jpg',
    servingLabel: 'Hot / Ice',
    temperatures: ['Hot', 'Ice'],
    defaultTemperature: 'Hot',
    customizable: true,
    isFeatured: true,
  },
  {
    id: 'v60-single-origin',
    name: 'V60 Single Origin',
    category: 'kopi',
    categoryLabel: 'Kopi • Manual Brew',
    badge: 'Manual Brew',
    price: 35000,
    description:
      'Seduhan tangan biji Flores Manggarai dengan catatan rasa melati, jeruk, dan madu.',
    baristaNote:
      'Diseduh manual metode V60 dengan rasio 1:15 pada suhu 92°C untuk menonjolkan aroma floral melati dan kesegaran jeruk.',
    calories: '~5 kkal',
    pairingSuggestion: 'Butter Croissant',
    image: '/images/v60-single-origin.jpg',
    servingLabel: 'Hot / Japanese Ice',
    temperatures: ['Hot', 'Ice'],
    defaultTemperature: 'Hot',
    customizable: true,
    isFeatured: true,
  },
  {
    id: 'matcha-oat-latte',
    name: 'Matcha Oat Latte',
    category: 'beverage',
    categoryLabel: 'Non-Coffee • Oat',
    badge: 'Non-Coffee',
    price: 36000,
    description:
      'Bubuk matcha Uji Jepang dikocok segar bersama susu oat creamy yang seimbang.',
    baristaNote:
      'Ceremonial-grade matcha asal Uji, Kyoto, dikocok dengan air hangat 75°C lalu dipadukan dengan susu oat barista blend.',
    calories: '~180 kkal',
    pairingSuggestion: 'Butter Croissant',
    image: '/images/matcha-oat-latte.jpg',
    servingLabel: 'Hot / Ice',
    temperatures: ['Ice', 'Hot'],
    defaultTemperature: 'Ice',
    customizable: true,
    isFeatured: true,
  },
  {
    id: 'belgian-dark-chocolate',
    name: 'Belgian Dark Chocolate',
    category: 'beverage',
    categoryLabel: 'Non-Coffee • Cocoa',
    badge: 'Non-Coffee',
    price: 34000,
    description:
      'Cokelat hitam 70% pekat dilelehkan bersama susu hangat, tanpa pemanis buatan.',
    baristaNote:
      'Terbuat dari couverture dark chocolate 70% asal Belgia yang dilelehkan langsung bersama susu segar.',
    calories: '~230 kkal',
    pairingSuggestion: 'Smoked Beef Brioche',
    image: '/images/belgian-dark-chocolate.jpg',
    servingLabel: 'Hot / Ice',
    temperatures: ['Hot', 'Ice'],
    defaultTemperature: 'Hot',
    customizable: true,
    isFeatured: true,
  },
  {
    id: 'lychee-yuzu-tea',
    name: 'Lychee Yuzu Tea',
    category: 'beverage',
    categoryLabel: 'Non-Coffee • Tea',
    badge: 'Refresher',
    price: 30000,
    description:
      'Seduhan teh hijau melati dingin dengan perasan yuzu segar dan buah leci utuh.',
    baristaNote:
      'Cold-brew jasmine green tea dipadukan dengan sirup yuzu alami dan dua buah leci utuh yang menyegarkan.',
    calories: '~110 kkal',
    pairingSuggestion: 'Butter Croissant',
    image: '/images/lychee-yuzu-tea.jpg',
    servingLabel: 'Ice Only',
    temperatures: ['Ice'],
    defaultTemperature: 'Ice',
    customizable: true,
    isFeatured: true,
  },
  {
    id: 'butter-croissant',
    name: 'Butter Croissant',
    category: 'makanan',
    categoryLabel: 'Pastri',
    badge: 'Freshly Baked',
    price: 28000,
    description:
      'Lapisan pastry renyah dengan mentega Prancis beraroma gurih, disajikan hangat.',
    baristaNote:
      'Dipanggang setiap pagi menggunakan cultured butter Prancis dengan 27 lapisan adonan yang renyah di luar dan lembut di dalam.',
    calories: '~290 kkal',
    pairingSuggestion: 'Cafe Latte',
    image: '/images/butter-croissant.jpg',
    servingLabel: 'Disajikan Hangat',
    temperatures: [],
    defaultTemperature: null,
    customizable: false,
    isFeatured: true,
  },
  {
    id: 'smoked-beef-brioche',
    name: 'Smoked Beef Brioche',
    category: 'makanan',
    categoryLabel: 'Makanan Utama',
    badge: 'Savory Bites',
    price: 45000,
    description:
      'Roti brioche panggang berisi daging asap, keju leleh, dan saus mustard madu.',
    baristaNote:
      'Brioche buatan dapur DySlowkan dipanggang dengan smoked beef pilihan, keju cheddar leleh, dan olesan honey mustard.',
    calories: '~420 kkal',
    pairingSuggestion: 'Americano',
    image: '/images/smoked-beef-brioche.jpg',
    servingLabel: 'Porsi Mengenyangkan',
    temperatures: [],
    defaultTemperature: null,
    customizable: false,
    isFeatured: true,
  },
]

export const FEATURED_BUNDLE = {
  id: 'paket-nongkrong-berdua',
  name: 'Paket Nongkrong Berdua',
  price: 82000,
  description:
    'Kombinasi Cafe Latte dan Matcha Oat Latte lengkap dengan Butter Croissant lebih hemat.',
  image: '/images/cafe-latte.jpg',
}

export const CUSTOMIZATION_OPTIONS = {
  temperatures: [
    { id: 'Hot', label: 'Panas (Hot)', icon: 'local_cafe', extraPrice: 0 },
    { id: 'Ice', label: 'Dingin (Ice)', icon: 'ac_unit', extraPrice: 0 },
  ],
  sizes: [
    { id: 'Regular 250ml', label: 'Regular (250ml)', extraPrice: 0 },
    { id: 'Large 350ml', label: 'Large (350ml)', extraPrice: 6000 },
  ],
  milks: [
    { id: 'Fresh Milk', label: 'Fresh Milk', extraPrice: 0 },
    { id: 'Oat Milk', label: 'Oat Milk', extraPrice: 8000 },
    { id: 'Almond Milk', label: 'Almond Milk', extraPrice: 8000 },
  ],
  sugarLevels: [
    { id: 'Normal Sugar', label: 'Normal', extraPrice: 0 },
    { id: 'Less Sugar', label: 'Less 50%', extraPrice: 0 },
    { id: 'No Sugar', label: 'Tanpa Gula', extraPrice: 0 },
  ],
  iceLevels: [
    { id: 'Normal Ice', label: 'Normal Ice', extraPrice: 0 },
    { id: 'Less Ice', label: 'Less Ice', extraPrice: 0 },
    { id: 'Extra Ice', label: 'Extra Ice', extraPrice: 0 },
  ],
}

export function formatRupiah(amount) {
  return `Rp ${Number(amount || 0).toLocaleString('id-ID')}`
}
