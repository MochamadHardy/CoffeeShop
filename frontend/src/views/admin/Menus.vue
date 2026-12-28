<script setup>
import { onMounted, reactive, ref } from 'vue'
import AdminLayout from '@/components/admin/AdminLayout.vue'
import { api } from '@/services/api'
import { formatRupiah } from '@/data/menu'

const items = ref([])
const categories = ref([])
const isLoading = ref(true)
const isSubmitting = ref(false)
const errorMessage = ref('')
const successMessage = ref('')

const newCategoryName = ref('')
const showFormModal = ref(false)
const editingItemId = ref(null)
const imageFile = ref(null)
const imagePreview = ref('')

const showOptionsModal = ref(false)
const selectedItemForOptions = ref(null)
const newGroupName = ref('')
const newOptionForms = reactive({})

const form = reactive({
  category_id: '',
  name: '',
  badge: '',
  description: '',
  base_price: '',
  image: '/images/cafe-latte.jpg',
  serving_label: 'Hot / Ice',
  is_featured: false,
  is_active: true,
})

const fetchData = async () => {
  isLoading.value = true
  errorMessage.value = ''
  try {
    const [itemsRes, catRes] = await Promise.all([
      api.get('/api/admin/items'),
      api.get('/api/admin/categories'),
    ])
    items.value = itemsRes.data || []
    categories.value = catRes.data || []
  } catch (error) {
    errorMessage.value = error.message || 'Gagal memuat data menu.'
  } finally {
    isLoading.value = false
  }
}

const syncSelectedOptionsItem = () => {
  if (!selectedItemForOptions.value) return
  const updated = items.value.find((i) => i.id === selectedItemForOptions.value.id)
  if (updated) {
    selectedItemForOptions.value = updated
    updated.option_groups?.forEach((group) => {
      if (!newOptionForms[group.id]) {
        newOptionForms[group.id] = { name: '', additional_price: 0 }
      }
    })
  }
}

const openOptionsModal = (item) => {
  selectedItemForOptions.value = item
  newGroupName.value = ''
  item.option_groups?.forEach((group) => {
    if (!newOptionForms[group.id]) {
      newOptionForms[group.id] = { name: '', additional_price: 0 }
    }
  })
  showOptionsModal.value = true
}

const addOptionGroup = async () => {
  if (!selectedItemForOptions.value || !newGroupName.value.trim()) return
  errorMessage.value = ''
  try {
    await api.post(`/api/admin/items/${selectedItemForOptions.value.id}/option-groups`, {
      name: newGroupName.value.trim(),
    })
    newGroupName.value = ''
    await fetchData()
    syncSelectedOptionsItem()
  } catch (error) {
    errorMessage.value = error.message || 'Gagal menambah grup opsi.'
  }
}

const deleteOptionGroup = async (group) => {
  if (!confirm(`Hapus grup opsi "${group.name}" beserta semua pilihannya?`)) return
  errorMessage.value = ''
  try {
    await api.delete(`/api/admin/option-groups/${group.id}`)
    await fetchData()
    syncSelectedOptionsItem()
  } catch (error) {
    errorMessage.value = error.message || 'Gagal menghapus grup opsi.'
  }
}

const addOptionToGroup = async (group) => {
  const optForm = newOptionForms[group.id]
  if (!optForm?.name?.trim()) return
  errorMessage.value = ''
  try {
    await api.post(`/api/admin/option-groups/${group.id}/options`, {
      name: optForm.name.trim(),
      additional_price: Number(optForm.additional_price || 0),
    })
    optForm.name = ''
    optForm.additional_price = 0
    await fetchData()
    syncSelectedOptionsItem()
  } catch (error) {
    errorMessage.value = error.message || 'Gagal menambah pilihan opsi.'
  }
}

const deleteOption = async (option) => {
  errorMessage.value = ''
  try {
    await api.delete(`/api/admin/options/${option.id}`)
    await fetchData()
    syncSelectedOptionsItem()
  } catch (error) {
    errorMessage.value = error.message || 'Gagal menghapus opsi.'
  }
}

const openCreateModal = () => {
  editingItemId.value = null
  imageFile.value = null
  imagePreview.value = ''
  form.category_id = categories.value[0]?.id || ''
  form.name = ''
  form.badge = ''
  form.description = ''
  form.base_price = ''
  form.image = '/images/cafe-latte.jpg'
  form.serving_label = 'Hot / Ice'
  form.is_featured = false
  form.is_active = true
  showFormModal.value = true
}

const openEditModal = (item) => {
  editingItemId.value = item.id
  imageFile.value = null
  imagePreview.value = item.image || ''
  form.category_id = item.category_id
  form.name = item.name
  form.badge = item.badge || ''
  form.description = item.description || ''
  form.base_price = Number(item.base_price)
  form.image = item.image || '/images/cafe-latte.jpg'
  form.serving_label = item.serving_label || ''
  form.is_featured = Boolean(item.is_featured)
  form.is_active = Boolean(item.is_active)
  showFormModal.value = true
}

const handleFileChange = (event) => {
  const file = event.target.files?.[0]
  if (!file) return

  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp']
  if (!allowedTypes.includes(file.type)) {
    errorMessage.value = 'Format gambar harus JPG, PNG, atau WebP.'
    event.target.value = ''
    return
  }

  if (file.size > 2 * 1024 * 1024) {
    errorMessage.value = 'Ukuran gambar maksimal 2 MB.'
    event.target.value = ''
    return
  }

  errorMessage.value = ''
  imageFile.value = file
  imagePreview.value = URL.createObjectURL(file)
}

const saveItem = async () => {
  isSubmitting.value = true
  errorMessage.value = ''
  successMessage.value = ''
  try {
    const formData = new FormData()
    formData.append('category_id', Number(form.category_id))
    formData.append('name', form.name)
    formData.append('badge', form.badge || '')
    formData.append('description', form.description || '')
    formData.append('base_price', Number(form.base_price))
    formData.append('serving_label', form.serving_label || '')
    formData.append('image', form.image || '')
    formData.append('is_featured', form.is_featured ? '1' : '0')
    formData.append('is_active', form.is_active ? '1' : '0')

    if (imageFile.value) {
      formData.append('image_file', imageFile.value)
    }

    if (editingItemId.value) {
      formData.append('_method', 'PUT')
      await api.post(`/api/admin/items/${editingItemId.value}`, formData)
      successMessage.value = 'Menu berhasil diperbarui.'
    } else {
      await api.post('/api/admin/items', formData)
      successMessage.value = 'Menu baru berhasil ditambahkan.'
    }

    showFormModal.value = false
    await fetchData()
  } catch (error) {
    errorMessage.value = error.message || 'Gagal menyimpan menu.'
  } finally {
    isSubmitting.value = false
  }
}

const toggleActive = async (item) => {
  errorMessage.value = ''
  try {
    await api.put(`/api/admin/items/${item.id}`, {
      is_active: !item.is_active,
    })
    item.is_active = !item.is_active
  } catch (error) {
    errorMessage.value = error.message || 'Gagal mengubah status menu.'
  }
}

const deleteItem = async (item) => {
  if (!confirm(`Hapus menu "${item.name}"?`)) return
  errorMessage.value = ''
  try {
    await api.delete(`/api/admin/items/${item.id}`)
    items.value = items.value.filter((i) => i.id !== item.id)
    successMessage.value = 'Menu berhasil dihapus.'
  } catch (error) {
    errorMessage.value = error.message || 'Gagal menghapus menu.'
  }
}

const addCategory = async () => {
  if (!newCategoryName.value.trim()) return
  errorMessage.value = ''
  try {
    await api.post('/api/admin/categories', { name: newCategoryName.value.trim() })
    newCategoryName.value = ''
    await fetchData()
    successMessage.value = 'Kategori berhasil ditambahkan.'
  } catch (error) {
    errorMessage.value = error.message || 'Gagal menambahkan kategori.'
  }
}

const deleteCategory = async (category) => {
  if (!confirm(`Hapus kategori "${category.name}"?`)) return
  errorMessage.value = ''
  try {
    await api.delete(`/api/admin/categories/${category.id}`)
    categories.value = categories.value.filter((c) => c.id !== category.id)
    successMessage.value = 'Kategori berhasil dihapus.'
  } catch (error) {
    errorMessage.value = error.message || 'Kategori gagal dihapus.'
  }
}

onMounted(fetchData)
</script>

<template>
  <AdminLayout title="Menu & Kategori" breadcrumb="Menu & Kategori">
    <div class="flex flex-col gap-5">
      <div
        v-if="errorMessage"
        class="p-3.5 rounded bg-[#f8d7da] border border-[#f5c6cb] text-[#721c24] text-sm"
      >
        {{ errorMessage }}
      </div>

      <div
        v-if="successMessage"
        class="p-3.5 rounded bg-[#d4edda] border border-[#c3e6cb] text-[#155724] text-sm"
      >
        {{ successMessage }}
      </div>

      <!-- Card Kategori -->
      <section
        class="bg-white rounded border border-[#dee2e6] border-t-[3px] border-t-[#17a2b8] shadow-xs"
      >
        <div
          class="px-4 py-3 border-b border-[#dee2e6] flex flex-wrap items-center justify-between gap-3"
        >
          <h2 class="text-base font-semibold text-[#343a40]">Daftar Kategori</h2>
          <form @submit.prevent="addCategory" class="flex items-center gap-2">
            <input
              v-model="newCategoryName"
              type="text"
              placeholder="Nama kategori baru..."
              class="px-3 py-1.5 rounded border border-[#ced4da] text-sm focus:outline-none focus:border-[#007bff]"
            />
            <button
              type="submit"
              class="px-3 py-1.5 rounded bg-[#17a2b8] text-white text-xs font-medium hover:bg-[#138496] transition-colors"
            >
              + Tambah
            </button>
          </form>
        </div>

        <div class="p-4 flex flex-wrap gap-2">
          <div
            v-for="cat in categories"
            :key="cat.id"
            class="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-[#f8f9fa] border border-[#dee2e6] text-sm"
          >
            <span class="font-medium text-[#343a40]">{{ cat.name }}</span>
            <span class="text-xs text-[#6c757d]">({{ cat.items_count ?? 0 }})</span>
            <button
              v-if="(cat.items_count ?? 0) === 0"
              type="button"
              @click="deleteCategory(cat)"
              aria-label="Hapus kategori"
              class="text-[#6c757d] hover:text-[#dc3545]"
            >
              <span class="material-symbols-outlined text-[16px]">close</span>
            </button>
          </div>
        </div>
      </section>

      <!-- Card Menu Table -->
      <section
        class="bg-white rounded border border-[#dee2e6] border-t-[3px] border-t-[#007bff] shadow-xs"
      >
        <div class="px-4 py-3 border-b border-[#dee2e6] flex items-center justify-between gap-3">
          <h2 class="text-base font-semibold text-[#343a40]">Daftar Menu</h2>
          <button
            type="button"
            @click="openCreateModal"
            class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#007bff] text-white text-xs font-medium hover:bg-[#0069d9] transition-colors"
          >
            <span class="material-symbols-outlined text-[16px]" aria-hidden="true">add</span>
            <span>Tambah Menu</span>
          </button>
        </div>

        <div v-if="isLoading" class="p-8 text-center text-sm text-[#6c757d]">
          Memuat daftar menu...
        </div>

        <div v-else class="overflow-x-auto">
          <table class="w-full text-sm text-left">
            <thead class="bg-[#f8f9fa] text-[#495057] border-b border-[#dee2e6]">
              <tr>
                <th class="px-4 py-3 font-semibold">Menu</th>
                <th class="px-4 py-3 font-semibold">Kategori</th>
                <th class="px-4 py-3 font-semibold">Harga</th>
                <th class="px-4 py-3 font-semibold">Status</th>
                <th class="px-4 py-3 font-semibold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[#dee2e6]">
              <tr v-for="item in items" :key="item.id" class="hover:bg-[#f8f9fa]">
                <td class="px-4 py-2.5">
                  <div class="flex items-center gap-3">
                    <img
                      :src="item.image || '/images/cafe-latte.jpg'"
                      :alt="item.name"
                      class="w-11 h-11 rounded object-cover bg-[#e9ecef] shrink-0"
                    />
                    <div>
                      <p class="font-medium text-[#212529]">{{ item.name }}</p>
                      <span
                        v-if="item.badge"
                        class="inline-block px-1.5 py-0.5 rounded bg-[#e9ecef] text-[#495057] text-[11px]"
                      >
                        {{ item.badge }}
                      </span>
                    </div>
                  </div>
                </td>
                <td class="px-4 py-2.5 text-[#495057]">{{ item.category?.name }}</td>
                <td class="px-4 py-2.5 font-medium">{{ formatRupiah(item.base_price) }}</td>
                <td class="px-4 py-2.5">
                  <button
                    type="button"
                    @click="toggleActive(item)"
                    class="px-2.5 py-1 rounded text-xs font-semibold transition-colors"
                    :class="
                      item.is_active
                        ? 'bg-[#28a745] text-white hover:bg-[#218838]'
                        : 'bg-[#6c757d] text-white hover:bg-[#5a6268]'
                    "
                  >
                    {{ item.is_active ? 'Aktif' : 'Nonaktif' }}
                  </button>
                </td>
                <td class="px-4 py-2.5 text-right whitespace-nowrap">
                  <button
                    type="button"
                    @click="openOptionsModal(item)"
                    class="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#17a2b8] text-white text-xs font-medium hover:bg-[#138496] mr-1.5"
                  >
                    <span class="material-symbols-outlined text-[15px]">tune</span>
                    <span>Opsi ({{ item.option_groups?.length || 0 }})</span>
                  </button>
                  <button
                    type="button"
                    @click="openEditModal(item)"
                    class="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#ffc107] text-[#212529] text-xs font-medium hover:bg-[#e0a800] mr-1.5"
                  >
                    <span class="material-symbols-outlined text-[15px]">edit</span>
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    @click="deleteItem(item)"
                    class="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#dc3545] text-white text-xs font-medium hover:bg-[#c82333]"
                  >
                    <span class="material-symbols-outlined text-[15px]">delete</span>
                    <span>Hapus</span>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>

    <!-- Modal Form Menu -->
    <div
      v-if="showFormModal"
      class="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
    >
      <div
        class="bg-white rounded border border-[#dee2e6] shadow-xl w-full max-w-lg overflow-hidden max-h-[90vh] flex flex-col"
      >
        <div
          class="px-5 py-3.5 border-b border-[#dee2e6] flex items-center justify-between bg-[#f8f9fa]"
        >
          <h2 class="text-base font-semibold text-[#343a40]">
            {{ editingItemId ? 'Edit Menu' : 'Tambah Menu Baru' }}
          </h2>
          <button
            type="button"
            @click="showFormModal = false"
            class="text-[#6c757d] hover:text-[#212529]"
          >
            <span class="material-symbols-outlined">close</span>
          </button>
        </div>

        <form @submit.prevent="saveItem" class="p-5 flex flex-col gap-4 overflow-y-auto">
          <div class="flex flex-col gap-1">
            <label class="text-xs font-semibold text-[#495057]">Kategori</label>
            <select
              v-model="form.category_id"
              required
              class="px-3 py-2 rounded border border-[#ced4da] text-sm"
            >
              <option v-for="cat in categories" :key="cat.id" :value="cat.id">
                {{ cat.name }}
              </option>
            </select>
          </div>

          <div class="flex flex-col gap-1">
            <label class="text-xs font-semibold text-[#495057]">Nama Menu</label>
            <input
              v-model="form.name"
              type="text"
              required
              placeholder="Contoh: Caramel Macchiato"
              class="px-3 py-2 rounded border border-[#ced4da] text-sm"
            />
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div class="flex flex-col gap-1">
              <label class="text-xs font-semibold text-[#495057]">Harga Dasar (Rp)</label>
              <input
                v-model="form.base_price"
                type="number"
                min="0"
                required
                class="px-3 py-2 rounded border border-[#ced4da] text-sm"
              />
            </div>
            <div class="flex flex-col gap-1">
              <label class="text-xs font-semibold text-[#495057]">Badge (Opsional)</label>
              <input
                v-model="form.badge"
                type="text"
                placeholder="Best Seller"
                class="px-3 py-2 rounded border border-[#ced4da] text-sm"
              />
            </div>
          </div>

          <div class="flex flex-col gap-1">
            <label class="text-xs font-semibold text-[#495057]">Label Sajian</label>
            <input
              v-model="form.serving_label"
              type="text"
              placeholder="Hot / Ice"
              class="px-3 py-2 rounded border border-[#ced4da] text-sm"
            />
          </div>

          <div class="flex flex-col gap-2">
            <label class="text-xs font-semibold text-[#495057]"
              >Upload Foto Menu (JPG/PNG/WebP, maks 2MB)</label
            >
            <div class="flex items-center gap-3">
              <img
                :src="imagePreview || form.image || '/images/cafe-latte.jpg'"
                alt="Preview menu"
                class="w-16 h-16 rounded object-cover border border-[#dee2e6] bg-[#f8f9fa] shrink-0"
              />
              <div class="flex-1 flex flex-col gap-1.5">
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  @change="handleFileChange"
                  class="text-xs text-[#495057] file:mr-3 file:py-1.5 file:px-3 file:rounded file:border-0 file:text-xs file:font-medium file:bg-[#e9ecef] file:text-[#212529] hover:file:bg-[#dee2e6]"
                />
                <input
                  v-model="form.image"
                  type="text"
                  placeholder="Atau path gambar manual: /images/cafe-latte.jpg"
                  class="px-2.5 py-1.5 rounded border border-[#ced4da] text-xs"
                />
              </div>
            </div>
          </div>

          <div class="flex flex-col gap-1">
            <label class="text-xs font-semibold text-[#495057]">Deskripsi</label>
            <textarea
              v-model="form.description"
              rows="3"
              class="px-3 py-2 rounded border border-[#ced4da] text-sm"
            ></textarea>
          </div>

          <div class="flex items-center gap-6 text-sm">
            <label class="inline-flex items-center gap-2 cursor-pointer">
              <input v-model="form.is_featured" type="checkbox" />
              <span>Tampilkan di Menu Unggulan</span>
            </label>
            <label class="inline-flex items-center gap-2 cursor-pointer">
              <input v-model="form.is_active" type="checkbox" />
              <span>Aktif</span>
            </label>
          </div>

          <div class="flex justify-end gap-2 pt-2 border-t border-[#dee2e6]">
            <button
              type="button"
              @click="showFormModal = false"
              class="px-4 py-2 rounded border border-[#ced4da] text-sm text-[#495057] hover:bg-[#f8f9fa]"
            >
              Batal
            </button>
            <button
              type="submit"
              :disabled="isSubmitting"
              class="px-4 py-2 rounded bg-[#007bff] text-white text-sm font-medium hover:bg-[#0069d9] disabled:opacity-60"
            >
              {{ isSubmitting ? 'Menyimpan...' : 'Simpan' }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Modal Kelola Opsi Kustomisasi -->
    <div
      v-if="showOptionsModal && selectedItemForOptions"
      class="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
    >
      <div
        class="bg-white rounded border border-[#dee2e6] shadow-xl w-full max-w-2xl overflow-hidden max-h-[90vh] flex flex-col"
      >
        <div
          class="px-5 py-3.5 border-b border-[#dee2e6] flex items-center justify-between bg-[#f8f9fa]"
        >
          <div>
            <h2 class="text-base font-semibold text-[#343a40]">
              Opsi Kustomisasi: {{ selectedItemForOptions.name }}
            </h2>
            <p class="text-xs text-[#6c757d]">
              Atur grup pilihan seperti Suhu, Ukuran Gelas, Susu, atau Topping.
            </p>
          </div>
          <button
            type="button"
            @click="showOptionsModal = false"
            class="text-[#6c757d] hover:text-[#212529]"
          >
            <span class="material-symbols-outlined">close</span>
          </button>
        </div>

        <div class="p-5 flex flex-col gap-5 overflow-y-auto">
          <!-- Tambah Grup Baru -->
          <form @submit.prevent="addOptionGroup" class="flex items-center gap-2">
            <input
              v-model="newGroupName"
              type="text"
              placeholder="Nama grup baru (misal: Ukuran Gelas, Topping)..."
              class="flex-1 px-3 py-2 rounded border border-[#ced4da] text-sm"
            />
            <button
              type="submit"
              class="px-4 py-2 rounded bg-[#007bff] text-white text-xs font-medium hover:bg-[#0069d9]"
            >
              + Tambah Grup
            </button>
          </form>

          <p
            v-if="!selectedItemForOptions.option_groups?.length"
            class="text-sm text-[#6c757d] text-center py-4 border border-dashed border-[#dee2e6] rounded"
          >
            Belum ada grup opsi untuk menu ini.
          </p>

          <!-- Daftar Grup Opsi -->
          <div
            v-for="group in selectedItemForOptions.option_groups"
            :key="group.id"
            class="border border-[#dee2e6] rounded p-4 flex flex-col gap-3 bg-[#f8f9fa]"
          >
            <div class="flex items-center justify-between gap-2">
              <h3 class="text-sm font-semibold text-[#343a40]">{{ group.name }}</h3>
              <button
                type="button"
                @click="deleteOptionGroup(group)"
                class="text-xs text-[#dc3545] hover:underline"
              >
                Hapus Grup
              </button>
            </div>

            <div class="flex flex-wrap gap-2">
              <div
                v-for="opt in group.options"
                :key="opt.id"
                class="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-white border border-[#ced4da] text-xs"
              >
                <span class="font-medium text-[#212529]">{{ opt.name }}</span>
                <span v-if="Number(opt.additional_price) > 0" class="text-[#007bff]">
                  +{{ formatRupiah(opt.additional_price) }}
                </span>
                <button
                  type="button"
                  @click="deleteOption(opt)"
                  class="text-[#6c757d] hover:text-[#dc3545]"
                  aria-label="Hapus opsi"
                >
                  <span class="material-symbols-outlined text-[14px]">close</span>
                </button>
              </div>
            </div>

            <form
              @submit.prevent="addOptionToGroup(group)"
              class="flex flex-wrap items-center gap-2 pt-1"
            >
              <input
                v-model="newOptionForms[group.id].name"
                type="text"
                placeholder="Nama pilihan (misal: Large)"
                class="flex-1 min-w-[150px] px-2.5 py-1.5 rounded border border-[#ced4da] bg-white text-xs"
              />
              <input
                v-model="newOptionForms[group.id].additional_price"
                type="number"
                min="0"
                placeholder="Harga + (Rp)"
                class="w-32 px-2.5 py-1.5 rounded border border-[#ced4da] bg-white text-xs"
              />
              <button
                type="submit"
                class="px-3 py-1.5 rounded bg-[#28a745] text-white text-xs font-medium hover:bg-[#218838]"
              >
                + Tambah Opsi
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  </AdminLayout>
</template>
