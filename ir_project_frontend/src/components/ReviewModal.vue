<template>
  <div
    class="fixed inset-0 bg-stone-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50"
  >
    <div
      class="bg-white rounded-[2rem] max-w-5xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden relative"
    >
      <button
        @click="$emit('close')"
        class="absolute top-4 right-4 z-20 bg-black/50 text-white w-10 h-10 rounded-full flex items-center justify-center text-2xl hover:bg-black/70 transition"
      >
        &times;
      </button>

      <div class="h-64 w-full relative flex-shrink-0">
        <img
          :src="recipe.image_url || fallback"
          class="w-full h-full object-cover"
        />
        <div
          class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
        ></div>
        <div class="absolute bottom-6 left-6 text-white pr-6">
          <h3 class="text-3xl font-serif font-black mb-3">
            {{ recipe.title }}
          </h3>
          <div class="flex flex-wrap gap-2">
            <span
              v-if="
                recipe.category &&
                recipe.category !== 'nan' &&
                recipe.category !== 'None'
              "
              class="bg-stone-800/60 backdrop-blur-md border border-stone-500/50 px-3 py-1 rounded-xl text-sm font-bold shadow-sm text-stone-100"
            >
              🏷️ {{ recipe.category }}
            </span>
            <span
              class="bg-[#C05A3A] px-3 py-1 rounded-xl text-sm font-bold shadow-sm"
              >⏱️ {{ recipe.minutes }} mins</span
            >
            <span
              class="bg-yellow-500 px-3 py-1 rounded-xl text-sm font-bold shadow-sm text-stone-900"
              >⭐ {{ (recipe.rating || 0).toFixed(1) }}</span
            >
          </div>
        </div>
      </div>

      <div class="overflow-y-auto p-8 bg-[#FDFBF7] flex-grow pb-24 relative">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h4
              class="font-bold text-stone-800 mb-4 text-xl border-b-2 border-[#C05A3A] inline-block pb-1"
            >
              🛒 Ingredients
            </h4>
            <ul class="space-y-2 mt-2">
              <li
                v-for="(ing, index) in recipe.ingredients"
                :key="'ing-' + index"
                class="bg-white p-3 rounded-xl border border-stone-100 shadow-sm text-sm text-stone-600"
              >
                <span class="text-[#C05A3A] mr-2">•</span> {{ ing }}
              </li>
            </ul>
          </div>

          <div>
            <h4
              class="font-bold text-stone-800 mb-4 text-xl border-b-2 border-[#C05A3A] inline-block pb-1"
            >
              👨‍🍳 Instructions
            </h4>
            <ol class="space-y-4 mt-2">
              <li
                v-for="(step, i) in recipe.instructions"
                :key="'step-' + i"
                class="text-sm text-stone-600 leading-relaxed"
              >
                <b class="text-[#C05A3A] text-lg mr-2">{{ i + 1 }}.</b>
                {{ step }}
              </li>
            </ol>
          </div>
        </div>
      </div>

      <div
        class="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[#FDFBF7] via-[#FDFBF7] to-transparent flex justify-center z-20"
      >
        <button
          v-if="authStore.isLoggedIn"
          @click="openSavePanel"
          class="bg-stone-800 text-white px-10 py-4 rounded-full font-bold shadow-xl shadow-stone-300 hover:bg-black transition-all flex items-center gap-3 text-base active:scale-95"
        >
          🔖 Save Recipe
        </button>
        <div
          v-else
          class="bg-stone-100 px-6 py-3 rounded-full border border-stone-200 flex items-center gap-2 text-sm"
        >
          <span>🔒</span>
          <p class="font-bold text-stone-600">Sign In to save</p>
        </div>
      </div>

      <transition name="fade">
        <div
          v-if="isSaveFormOpen"
          class="absolute inset-0 bg-stone-900/70 backdrop-blur-sm z-40 flex items-center justify-center p-6"
          @click.self="isSaveFormOpen = false"
        >
          <transition name="pop-in">
            <div
              v-if="isSaveFormOpen"
              class="bg-white p-8 rounded-[2.5rem] border border-stone-200 w-full max-w-md shadow-2xl relative"
            >
              <button
                @click="isSaveFormOpen = false"
                class="absolute top-4 right-4 z-20 text-stone-400 hover:text-stone-800 transition text-2xl"
              >
                &times;
              </button>

              <h4
                class="text-xl font-serif font-black text-stone-800 mb-6 flex items-center gap-3"
              >
                🔖 Save to Folder & Rate
              </h4>

              <div class="space-y-5">
                <div>
                  <div class="flex justify-between items-center mb-2">
                    <label
                      class="text-[10px] uppercase tracking-widest text-stone-400 font-bold block"
                      >Select Folder</label
                    >
                    <button
                      @click="createNewFolder"
                      class="text-xs font-bold text-[#C05A3A] hover:text-[#a64d32] transition bg-orange-50 px-2 py-1 rounded-md"
                    >
                      + New Folder
                    </button>
                  </div>
                  <select
                    v-model="selectedFolder"
                    class="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3.5 text-sm outline-none focus:ring-2 focus:ring-[#C05A3A] font-medium text-stone-700 cursor-pointer"
                  >
                    <option value="" disabled>-- Select Folder --</option>
                    <option v-for="f in folders" :key="f.id" :value="f.id">
                      {{ f.name }}
                    </option>
                  </select>
                </div>

                <div
                  class="flex flex-col items-center border-t border-stone-100 pt-5"
                >
                  <label
                    class="text-[10px] uppercase tracking-widest text-stone-400 font-bold mb-2 block"
                    >Your Rating</label
                  >
                  <div class="flex gap-2.5 justify-center">
                    <button
                      v-for="star in 5"
                      :key="star"
                      @click="rating = star"
                      class="text-4xl transition-transform active:scale-125 focus:outline-none"
                    >
                      <span
                        :class="
                          star <= rating
                            ? 'text-yellow-400 drop-shadow-md'
                            : 'text-stone-200'
                        "
                        >★</span
                      >
                    </button>
                  </div>
                </div>

                <button
                  @click="submitBookmark"
                  :disabled="!selectedFolder || !rating"
                  class="w-full bg-[#C05A3A] text-white font-bold py-4 rounded-2xl hover:bg-[#a64d32] transition disabled:opacity-40 disabled:cursor-not-allowed text-base shadow-lg shadow-orange-100 mt-4 active:scale-95"
                >
                  Confirm Bookmark
                </button>
              </div>
            </div>
          </transition>
        </div>
      </transition>
    </div>
  </div>
</template>

<script>
import { authStore } from "../authStore";
import axios from "axios";

export default {
  props: ["recipe"],
  data() {
    return {
      authStore,
      fallback:
        "https://images.unsplash.com/photo-1495521821757-a1efb6729352?auto=format&fit=crop&q=80&w=800",
      folders: [],
      selectedFolder: "",
      rating: 0,
      isSaveFormOpen: false,
    };
  },
  mounted() {
    document.body.style.overflow = "hidden";
  },
  unmounted() {
    document.body.style.overflow = "auto";
  },
  // 🌟 FIXED: Removed the duplicate methods block
  methods: {
    async openSavePanel() {
      this.isSaveFormOpen = true;
      if (this.folders.length === 0) {
        await this.fetchFolders();
      }
    },
    async fetchFolders() {
      if (!this.authStore.isLoggedIn) return;
      try {
        const res = await axios.get("http://127.0.0.1:5001/folders", {
          headers: { Authorization: `Bearer ${this.authStore.token}` },
        });
        this.folders = res.data;
      } catch (err) {
        console.error("Error fetching folders", err);
      }
    },
    async createNewFolder() {
      const folderName = prompt(
        "Enter new folder name (e.g., Healthy, Pasta):",
      );
      if (!folderName) return;

      // 🌟 ADD THIS LINE to check if the token exists!
      console.log("MY TOKEN IS:", this.authStore.token);

      try {
        await axios.post(
          `http://127.0.0.1:5001/folders?name=${encodeURIComponent(folderName)}`,
          null,
          { headers: { Authorization: `Bearer ${this.authStore.token}` } },
        );

        await this.fetchFolders();
        alert(
          "✅ Folder created successfully! You can now select it from the dropdown.",
        );
      } catch (err) {
        alert(
          "❌ Error creating folder. Check the browser console (F12) for details.",
        );
        console.error("CREATE FOLDER ERROR:", err);
      }
    },
    async submitBookmark() {
      try {
        await axios.post(
          "http://127.0.0.1:5001/bookmarks",
          {
            recipe_id: this.recipe.recipe_id,
            recipe_title: this.recipe.title,
            recipe_image: this.recipe.image_url || this.fallback,
            folder_id: this.selectedFolder,
            rating: this.rating,
          },
          {
            headers: { Authorization: `Bearer ${this.authStore.token}` },
          },
        );

        alert(`🎉 Saved successfully! You gave it ${this.rating} stars.`);
        this.isSaveFormOpen = false;
      } catch (err) {
        alert("Error saving the bookmark.");
        console.error(err);
      }
    },
  },
};
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.pop-in-enter-active {
  transition: all 0.3s ease-out 0.1s;
}
.pop-in-leave-active {
  transition: all 0.2s ease-in;
}
.pop-in-enter-from,
.pop-in-leave-to {
  opacity: 0;
  transform: scale(0.9);
}
</style>
