<template>
  <transition name="fade">
    <div
      v-if="isOpen"
      class="fixed inset-0 bg-stone-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      @click.self="$emit('close')"
    >
      <transition name="pop-in">
        <div
          class="bg-[#FDFBF7] rounded-[3rem] max-w-7xl w-full max-h-[90vh] flex flex-col shadow-2xl relative overflow-hidden"
        >
          <!-- Close Button -->
          <button
            @click="$emit('close')"
            class="absolute top-8 right-8 z-50 bg-white/80 hover:bg-white text-stone-800 w-12 h-12 rounded-full flex items-center justify-center text-3xl transition border border-stone-100 shadow-sm"
          >
            &times;
          </button>

          <!-- Header Section -->
          <div
            class="px-12 py-10 border-b border-stone-100 bg-white sticky top-0 z-10"
          >
            <h2
              class="text-4xl font-serif font-black text-stone-800 tracking-tight"
            >
              🌟 My Saved Recipes
            </h2>
            <p class="text-stone-400 font-bold mt-2 text-lg">
              Viewing all collections ranked by your personal ratings.
            </p>
          </div>

          <!-- Content: Full Page Display of all Folders -->
          <div class="p-12 overflow-y-auto flex-grow space-y-16">
            <!-- Loading State -->
            <div v-if="loading" class="text-center py-24 opacity-50">
              <div class="text-5xl animate-bounce mb-4">🥘</div>
              <p class="font-black text-stone-400 uppercase tracking-widest">
                Organizing your favorites...
              </p>
            </div>

            <!-- Empty State -->
            <div
              v-else-if="allCollections.length === 0"
              class="text-center py-32"
            >
              <span class="text-7xl block mb-6">📭</span>
              <h3 class="text-2xl font-black text-stone-800 mb-2">
                No recipes saved yet
              </h3>
              <p class="text-stone-400">
                Bookmark some delicious dishes and give them stars to see them
                here!
              </p>
            </div>

            <!-- Folders & Ranked Recipes List -->
            <div
              v-else
              v-for="collection in allCollections"
              :key="collection.folder_id"
              class="space-y-8"
            >
              <!-- Folder Divider & Title -->
              <div
                class="flex items-center gap-4 border-b-2 border-stone-50 pb-4"
              >
                <div
                  class="bg-orange-50 w-14 h-14 rounded-2xl flex items-center justify-center text-orange-500 shadow-sm"
                >
                  <span class="text-3xl">📂</span>
                </div>
                <div>
                  <h3 class="text-3xl font-serif font-black text-stone-800">
                    {{ collection.folder_name }}
                  </h3>
                  <p
                    class="text-[10px] font-black text-stone-400 uppercase tracking-[0.2em]"
                  >
                    {{ collection.bookmarks.length }} Ranked Items
                  </p>
                </div>
              </div>

              <!-- Grid of Ranked Recipes -->
              <div
                v-if="collection.bookmarks.length > 0"
                class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10"
              >
                <div
                  v-for="bm in collection.bookmarks"
                  :key="bm.id"
                  class="relative group"
                >
                  <!-- Ranking Badge (Displaying User's Star Rating) -->
                  <div
                    class="absolute top-4 left-4 z-20 bg-amber-400 text-white px-3 py-1.5 rounded-xl font-black shadow-lg flex items-center gap-1.5 transform -rotate-2"
                  >
                    <span class="text-sm">⭐ {{ bm.rating }}.0</span>
                  </div>

                  <!-- Quick Remove Button -->
                  <button
                    @click="removeBookmark(bm.id)"
                    class="absolute top-4 right-4 z-20 bg-white/90 backdrop-blur text-rose-500 w-9 h-9 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:bg-rose-500 hover:text-white shadow-md font-bold"
                  >
                    &times;
                  </button>

                  <!-- Use existing RecipeCard but map fields -->
                  <RecipeCard
                    :item="{
                      recipe_id: bm.recipe_id,
                      title: bm.recipe_title,
                      image_url: bm.recipe_image,
                      rating: bm.rating,
                      category: collection.folder_name,
                      minutes: '-',
                    }"
                    @open-review="$emit('open-recipe', bm.recipe_id)"
                  />
                </div>
              </div>

              <!-- Empty Folder Message -->
              <div
                v-else
                class="bg-stone-50/50 rounded-[2rem] border-2 border-dashed border-stone-100 py-12 text-center"
              >
                <p class="text-stone-300 font-bold italic">
                  This collection is waiting for its first star.
                </p>
              </div>
            </div>
          </div>
        </div>
      </transition>
    </div>
  </transition>
</template>

<script setup>
import { ref, watch } from "vue";
import axios from "axios";
import { authStore } from "../authStore";
import RecipeCard from "./RecipeCard.vue";

const props = defineProps({
  isOpen: Boolean,
});

const emit = defineEmits(["close", "open-recipe"]);

const allCollections = ref([]);
const loading = ref(false);

// 🌟 Fetch Structured & Ranked Data
const fetchRankedBookmarks = async () => {
  loading.value = true;
  try {
    // ดึงข้อมูลจาก Endpoint ที่เราเขียนไว้ใน main.py (สั่งเรียงลำดับจาก Backend มาแล้ว)
    const res = await axios.get("http://127.0.0.1:5001/bookmarks/all", {
      headers: { Authorization: `Bearer ${authStore.token}` },
    });
    allCollections.value = res.data.data;
  } catch (err) {
    console.error("Failed to load ranked bookmarks:", err);
  } finally {
    loading.value = false;
  }
};

const removeBookmark = async (id) => {
  if (confirm("Remove this recipe from your collection?")) {
    try {
      await axios.delete(`http://127.0.0.1:5001/bookmarks/${id}`, {
        headers: { Authorization: `Bearer ${authStore.token}` },
      });
      await fetchRankedBookmarks(); // Refresh list
    } catch (err) {
      alert("Error removing item");
    }
  }
};

// Auto-fetch when modal opens
watch(
  () => props.isOpen,
  (isOpen) => {
    if (isOpen) fetchRankedBookmarks();
  },
);
</script>

<style scoped>
.group:hover .group-hover\:opacity-100 {
  opacity: 1;
}
</style>
