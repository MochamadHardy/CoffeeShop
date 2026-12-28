import { ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'

const CART_STORAGE_KEY = 'dyslowkan_cart_items'

function loadCartFromStorage() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export const useCartStore = defineStore('cart', () => {
  const items = ref(loadCartFromStorage())

  watch(
    items,
    (newItems) => {
      try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(newItems))
      } catch {
        // Ignore storage quota errors
      }
    },
    { deep: true },
  )

  const totalItems = computed(() =>
    items.value.reduce((total, item) => total + item.qty, 0),
  )

  const totalPrice = computed(() =>
    items.value.reduce((total, item) => total + item.price * item.qty, 0),
  )

  function addToCart(payload) {
    const itemKey = payload.key || payload.id
    const existingItem = items.value.find((item) => item.key === itemKey)

    if (existingItem) {
      existingItem.qty += payload.qty || 1
      return
    }

    items.value.push({
      key: itemKey,
      id: payload.id,
      dbId: payload.dbId || null,
      name: payload.name,
      image: payload.image || '',
      price: payload.price,
      optionsText: payload.optionsText || '',
      optionIds: payload.optionIds || [],
      note: payload.note || '',
      qty: payload.qty || 1,
    })
  }

  function updateQty(key, delta) {
    const targetItem = items.value.find((item) => item.key === key)
    if (!targetItem) return

    targetItem.qty += delta

    if (targetItem.qty <= 0) {
      removeItem(key)
    }
  }

  function removeItem(key) {
    items.value = items.value.filter((item) => item.key !== key)
  }

  function clearCart() {
    items.value = []
  }

  return {
    items,
    totalItems,
    totalPrice,
    addToCart,
    updateQty,
    removeItem,
    clearCart,
  }
})
