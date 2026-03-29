<template>
  <transition name="fade">
    <div
      v-if="isOpen"
      class="fixed inset-0 bg-stone-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      @click.self="$emit('close')"
    >
      <transition name="pop-in">
        <div
          class="bg-[#FDFBF7] rounded-[2.5rem] max-w-7xl w-full h-[85vh] flex shadow-2xl relative overflow-hidden border border-white/20"
        >
          <button
            @click="$emit('close')"
            class="absolute top-6 right-6 z-50 bg-white/70 hover:bg-white text-stone-800 w-10 h-10 rounded-full flex items-center justify-center text-2xl border border-stone-200 transition-all shadow-sm"
          >
            &times;
          </button>

          <aside
            class="w-72 md:w-80 border-r border-stone-200 bg-white/50 flex flex-col shrink-0"
          >
            <div class="p-8 pb-4">
              <div class="flex items-center justify-between mb-6">
                <h2
                  class="text-2xl font-serif font-black text-stone-800 tracking-tight"
                >
                  Folders
                </h2>
                <button
                  @click="createNewFolder"
                  class="bg-stone-800 text-white w-8 h-8 rounded-lg flex items-center justify-center hover:bg-black transition-all shadow-md active:scale-90"
                >
                  <span class="text-xl">+</span>
                </button>
              </div>
            </div>

            <nav
              class="flex-grow overflow-y-auto px-4 space-y-2 pb-8 custom-scroll"
            >
              <div
                v-for="folder in allData"
                :key="folder.folder_id"
                @click="selectedFolderId = folder.folder_id"
                :class="[
                  'group flex items-center justify-between p-4 rounded-2xl cursor-pointer transition-all duration-300 border border-transparent',
                  selectedFolderId === folder.folder_id
                    ? 'bg-[#C05A3A] text-white shadow-lg shadow-orange-100 border-orange-200'
                    : 'hover:bg-stone-100 text-stone-600',
                ]"
              >
                <div class="flex items-center gap-3 truncate">
                  <span class="text-xl">{{
                    selectedFolderId === folder.folder_id ? "📂" : "📁"
                  }}</span>
                  <div class="flex flex-col truncate">
                    <span class="font-bold truncate text-sm">{{
                      folder.folder_name
                    }}</span>
                    <div class="flex items-center gap-2 mt-0.5">
                      <span
                        :class="[
                          'text-[9px] font-black uppercase tracking-widest',
                          selectedFolderId === folder.folder_id
                            ? 'text-orange-100'
                            : 'text-stone-400',
                        ]"
                      >
                        {{ folder.bookmarks.length }} Items
                      </span>
                      <span
                        v-if="folder.average_rating > 0"
                        :class="[
                          'text-[9px] font-black px-1.5 py-0.5 rounded flex items-center gap-0.5',
                          selectedFolderId === folder.folder_id
                            ? 'bg-white/20 text-white'
                            : 'bg-amber-100 text-amber-700',
                        ]"
                      >
                        ★ {{ folder.average_rating }}
                      </span>
                    </div>
                  </div>
                </div>

                <div
                  class="flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <button
                    @click.stop="renameFolder(folder)"
                    class="hover:scale-125 transition-transform text-xs"
                  >
                    ✏️
                  </button>
                  <button
                    @click.stop="confirmDeleteFolder(folder)"
                    class="hover:scale-125 transition-transform text-xs"
                  >
                    ❌
                  </button>
                </div>
              </div>
            </nav>
          </aside>

          <main class="flex-grow flex flex-col bg-[#FDFBF7]">
            <header
              class="px-10 py-8 border-b border-stone-100 bg-white/40 backdrop-blur-sm flex justify-between items-end shrink-0"
            >
              <div v-if="activeFolder">
                <h3
                  class="text-3xl font-serif font-black text-stone-800 tracking-tight"
                >
                  {{ activeFolder.folder_name }}
                </h3>
                <p
                  class="text-stone-400 text-[10px] font-black uppercase tracking-[0.2em] mt-2"
                >
                  Ranked Collection • Folder Average: ★{{
                    activeFolder.average_rating
                  }}
                </p>
              </div>
              <div v-else>
                <h3 class="text-3xl font-serif font-black text-stone-300">
                  Select Collection
                </h3>
              </div>
            </header>

            <div class="flex-grow overflow-y-auto p-10 custom-scroll">
              <div
                v-if="loading"
                class="flex flex-col items-center justify-center h-full opacity-30"
              >
                <div class="text-6xl animate-spin mb-4">🥘</div>
                <p class="font-black tracking-widest uppercase text-sm">
                  Organizing...
                </p>
              </div>

              <div
                v-else-if="activeFolder && activeFolder.bookmarks.length > 0"
                class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-10"
              >
                <div
                  v-for="bm in activeFolder.bookmarks"
                  :key="bm.id"
                  class="relative group"
                >
                  <div
                    class="absolute top-3 left-3 z-20 bg-amber-400 text-white px-2.5 py-1.5 rounded-xl font-black shadow-lg flex items-center gap-1 transform -rotate-3 border-2 border-white"
                  >
                    <span class="text-xs">⭐ {{ bm.rating }}.0</span>
                  </div>

                  <button
                    @click="confirmDeleteBookmark(bm.id)"
                    class="absolute top-3 right-3 z-30 bg-white/90 text-rose-500 w-9 h-9 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:bg-rose-500 hover:text-white shadow-md font-bold border border-stone-50"
                  >
                    &times;
                  </button>

                  <RecipeCard
                    :item="{
                      recipe_id: bm.recipe_id,
                      title: bm.recipe_title,
                      image_url: bm.recipe_image,
                      rating: bm.rating,
                      category: activeFolder.folder_name,
                      minutes: '-',
                    }"
                  />
                </div>
              </div>

              <div
                v-else
                class="flex flex-col items-center justify-center h-full text-stone-200"
              >
                <span class="text-7xl mb-6">📂</span>
                <p class="font-black text-xl uppercase tracking-widest">
                  Select a folder to view ranked recipes
                </p>
              </div>
            </div>
          </main>
        </div>
      </transition>
    </div>
  </transition>
</template>

<script setup>
import { ref, computed, watch, onUnmounted } from "vue";
import axios from "axios";
import { authStore } from "../authStore";
import RecipeCard from "./RecipeCard.vue";

const props = defineProps({ isOpen: Boolean });
const emit = defineEmits(["close"]);

const allData = ref([]);
const selectedFolderId = ref(null);
const loading = ref(false);

const activeFolder = computed(() =>
  allData.value.find((f) => f.folder_id === selectedFolderId.value),
);

// ดึงข้อมูลจัดอันดับเฉลี่ยมาจาก Backend
const fetchAllData = async () => {
  loading.value = true;
  try {
    const res = await axios.get("http://127.0.0.1:5001/bookmarks/all", {
      headers: { Authorization: `Bearer ${authStore.token}` },
    });
    allData.value = res.data.data;
    if (!selectedFolderId.value && allData.value.length > 0) {
      selectedFolderId.value = allData.value[0].folder_id;
    }
  } catch (err) {
    console.error("Data fetch failed:", err);
  } finally {
    loading.value = false;
  }
};

// CRUD
const createNewFolder = async () => {
  const name = prompt("Folder Name:");
  if (!name) return;
  await axios.post(
    `http://127.0.0.1:5001/folders?name=${encodeURIComponent(name)}`,
    null,
    {
      headers: { Authorization: `Bearer ${authStore.token}` },
    },
  );
  await fetchAllData();
};

const renameFolder = async (folder) => {
  const newName = prompt("Rename to:", folder.folder_name);
  if (!newName) return;
  await axios.put(
    `http://127.0.0.1:5001/folders/${folder.folder_id}?name=${encodeURIComponent(newName)}`,
    null,
    {
      headers: { Authorization: `Bearer ${authStore.token}` },
    },
  );
  await fetchAllData();
};

const confirmDeleteFolder = async (folder) => {
  if (confirm(`Delete folder "${folder.folder_name}"?`)) {
    await axios.delete(`http://127.0.0.1:5001/folders/${folder.folder_id}`, {
      headers: { Authorization: `Bearer ${authStore.token}` },
    });
    selectedFolderId.value = null;
    await fetchAllData();
  }
};

const confirmDeleteBookmark = async (id) => {
  if (confirm("Remove this recipe?")) {
    await axios.delete(`http://127.0.0.1:5001/bookmarks/${id}`, {
      headers: { Authorization: `Bearer ${authStore.token}` },
    });
    await fetchAllData();
  }
};

// Scroll Lock Logic
watch(
  () => props.isOpen,
  (newVal) => {
    if (newVal) {
      document.body.style.overflow = "hidden";
      fetchAllData();
    } else {
      document.body.style.overflow = "";
    }
  },
  { immediate: true },
);

onUnmounted(() => {
  document.body.style.overflow = "";
});
</script>

<style scoped>
.group:hover .group-hover\:opacity-100 {
  opacity: 1;
}
.custom-scroll::-webkit-scrollbar {
  width: 5px;
}
.custom-scroll::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scroll::-webkit-scrollbar-thumb {
  background: #e5e7eb;
  border-radius: 10px;
}
</style>
