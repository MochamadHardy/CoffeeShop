import { ref } from 'vue'
import { defineStore } from 'pinia'
import { api } from '@/services/api'
import { MENU_ITEMS as DUMMY_MENU_ITEMS } from '@/data/menu'

const DUMMY_META_BY_SLUG = Object.fromEntries(
  DUMMY_MENU_ITEMS.map((item) => [item.id, item]),
)

function normalizeItem(item) {
  const dummy = DUMMY_META_BY_SLUG[item.slug] || {}
  const optionGroups = (item.option_groups || []).map((group) => ({
    ...group,
    options: (group.options || []).map((opt) => ({
      ...opt,
      additional_price: Number(opt.additional_price || 0),
    })),
  }))

  return {
    dbId: item.id,
    id: item.slug,
    slug: item.slug,
    name: item.name,
    category: item.category?.slug || 'kopi',
    categoryLabel: item.category?.name || dummy.categoryLabel || '',
    badge: item.badge || '',
    price: Number(item.base_price),
    description: item.description || '',
    baristaNote:
      dummy.baristaNote ||
      item.description ||
      'Diracik segar oleh barista DySlowkan saat pesanan diterima.',
    calories: dummy.calories || '',
    pairingSuggestion: dummy.pairingSuggestion || '',
    image: item.image || '/images/cafe-latte.jpg',
    servingLabel: item.serving_label || '',
    isFeatured: Boolean(item.is_featured),
    customizable: optionGroups.length > 0,
    optionGroups,
  }
}

export const useMenuStore = defineStore('menu', () => {
  const categories = ref([])
  const items = ref([])
  const isLoading = ref(false)
  const isLoaded = ref(false)
  const errorMessage = ref('')

  async function fetchMenu(force = false) {
    if (isLoaded.value && !force) return

    isLoading.value = true
    errorMessage.value = ''

    try {
      const [catRes, itemsRes] = await Promise.all([
        api.get('/api/categories'),
        api.get('/api/items'),
      ])

      categories.value = [
        { id: 'all', label: 'Semua Menu', slug: 'all' },
        ...(catRes.data || []).map((cat) => ({
          id: cat.slug,
          dbId: cat.id,
          label: cat.name,
          slug: cat.slug,
        })),
      ]

      items.value = (itemsRes.data || []).map(normalizeItem)
      isLoaded.value = true
    } catch (error) {
      errorMessage.value = error.message || 'Gagal memuat menu dari server.'
    } finally {
      isLoading.value = false
    }
  }

  async function fetchItemBySlug(slug) {
    const existing = items.value.find((item) => item.slug === slug)
    if (existing) return existing

    const res = await api.get(`/api/items/${slug}`)
    const normalized = normalizeItem(res.data)
    items.value.push(normalized)
    return normalized
  }

  return {
    categories,
    items,
    isLoading,
    isLoaded,
    errorMessage,
    fetchMenu,
    fetchItemBySlug,
  }
})
