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
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAv1PlJ-cnD4Fs4vPskneivNw45A2mEOZnbZxtOZZGNQc71aChV1NH9y_rLyeCsvaQqBuDs0O5dQplzS-Ze0zFUFbKqCgSpzpSto5Bzg8M--RY5DaqVCvdMsI_KTYmbC8HSDHHAcnlll7mPAt0n1GhdyoQaOayT-4Zf7zazvM9fW3kiZ-lVB9DEvmW8bs_lUSdWRezN7Hf0JKUeb2nWG-6UTwyQVCdBo-i-9QNDc7DZuXGv5z5n7lhgGA',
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
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrA7uEIiF-gzYTQKHUZLYFwiySj4DEIvTrF96ic2BOTvhwzH8nNv0L2Uf4Rr09EEx9ut3tP0JnIdhfUUVkE3PQrfdHDVGZ4UhH_3EAXAKInQHVy41MQW0lT34ITb0_H_0AmeMBWJULyVzod8Ec07dGhPRjHpTX8XbMaTzyYsn5Sfk8arqwWg_RIf3TH8uGQNZEIPGFZWtDeF0cYQN28a5Zw1giZz5VVCx0xTwF2cbslvm_F28ThzxkcVKFg',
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
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAOz5NGUFxjfgbvf74pgar0eCcz48zgpp2HkF4JxyaXZY38ik1u0abq-ydOgSQ3ul797baR0wf0XlPQJPlQ0DIGYk8DKQTkmPPgwktNDxu7pYFGjujiElKHuXlg-XkdegWNzgNI5R5ylXfCpByV_TaLnplzS53PEP95MTQCwihj9Weg5K3YCMqqFOkqf9HXW8DUueFRbaUGKLM5gs8zPuV5--Rj9umonMwZNaZzkKd-VjeK',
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
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDuRXggQZHaKQveUiwOvcZrTh7TMF1R7uYhxMsdSJ19KYbk_TFX0CchT3hFX39iPilPwQkkFh2Cf4EKRv0SeZzg19nuLhaYdQCBWw86et6twc00rl0S1L6Yvl3Ym_kKPUt4KatwCALFzRe0X_n06qpsOLmPCg3Zv41PZweSGXxg-VpKNy3p3CkTQ1na6hi8QJW6NJaAgM06YfCOhki2EbIgbtESndjI7hq5Um8ZkxaEWS3gsnUs',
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
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrD1R_rc64OJxAqt8DbqC3cJEY0uIgDQs5xlvbSyr-OdBkZ3SsICzTA-kvaZ7Pf9BfrkrUzyZqTBrbPKz5BELfI6o6F5jw8BR6g2_vCgnvpJmVsLJLv7yCjuzf7o1j3wGIQaIG81XIzqT8pTDg48fyPLTCr2lGIdXt0N7P_3EcsqNX3d-xJf4RoszzLIsDsspYEsozFUcXtChu1tHWyoM1d7IYUVwcXFerbhOHVEs-HT44mASiUpkJKv9w',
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
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBQsEBE1OaLL670t_G9NPCXeKLbe88PT6Vs5k3fbgp2hxOaCQzGbRl2TebgSoW2ZvVaxo2kCN5AJW0se6oD849sbjLUQSAOpQyaiS29ThfQrfC32v4MGF10iDKh0homPDWdv89AFTPZQqPtp1Jc8tXJfCp7XpbTEQE-roNTgae4staMYvWqjRjKefcKJU8nmLWX0zj7UXGCdzeOzW0zYzuOJTcc_xQnKpBvSCIZehyZhlKI3Q3P3viX',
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
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrA3p_v26_DHDMRZvePvLzTAt14IW6dOsqXvGInGYjKzR25VjW7IiBlVuCNLb3wfwxojjmADqqPt211Ufb_HqrCVbW3LTEWAoJOFj7z3ADq3HoWg5F6_YjK_JihVGjQ8cGbTv0sWhJuj_TheNC649IvWA1FJOgqK26fZPjAPnSImzU86sEsdGtV44CYrV2ad3ehkWuNFbmwGTgX4vOKImyIjjNZ7-oFy1PUYiLUtCpBUxJOI3IkbxTKk5w',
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
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBOaEr17kSEFP1aHMyDtx4TLshsT6enJ-sLBN2qDumm0nsvHUp9xJiYfk-OTi7UC-bzQ3yMpvGGPyRu7Kb5JbocVh4ArHw8_vA6Ta5UQJPsyLThCHSdNcNYgwrpDIdcpo603UHln5GTJM51TxC3c3MuPqxsQKBvkNA4yy1kE8QFMmgAwU1Gc3QAPRzc-_xR_i-ZE_r1Lzi0NCrWYTK82OaTpO92zbkxasisKCvMsTnnsJBfLDDg',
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
  image:
    'https://lh3.googleusercontent.com/aida/ALJJyrA7uEIiF-gzYTQKHUZLYFwiySj4DEIvTrF96ic2BOTvhwzH8nNv0L2Uf4Rr09EEx9ut3tP0JnIdhfUUVkE3PQrfdHDVGZ4UhH_3EAXAKInQHVy41MQW0lT34ITb0_H_0AmeMBWJULyVzod8Ec07dGhPRjHpTX8XbMaTzyYsn5Sfk8arqwWg_RIf3TH8uGQNZEIPGFZWtDeF0cYQN28a5Zw1giZz5VVCx0xTwF2cbslvm_F28ThzxkcVKFg',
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
