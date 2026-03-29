<template>
  <div id="app" class="bg-[#FDFBF7] min-h-screen relative">
    <nav
      class="bg-white/70 backdrop-blur-lg sticky top-0 z-40 border-b border-stone-100"
    >
      <div
        class="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center"
      >
        <router-link to="/" class="flex items-center gap-2 no-underline group">
          <div
            class="bg-[#C05A3A] w-10 h-10 rounded-xl flex items-center justify-center shadow-lg shadow-orange-100 group-hover:rotate-12 transition-transform"
          >
            <span class="text-xl">🍳</span>
          </div>
          <span
            class="text-2xl font-serif font-black text-stone-800 tracking-tighter"
            >Gourmet</span
          >
        </router-link>

        <div class="flex items-center gap-4">
          <div
            v-if="authStore.isLoggedIn"
            class="flex items-center bg-white border border-stone-200 pl-2 pr-4 py-1.5 rounded-full shadow-sm"
          >
            <div
              class="w-9 h-9 rounded-full bg-stone-800 flex items-center justify-center text-white text-sm font-bold uppercase tracking-tighter mr-3"
            >
              {{ authStore.username.charAt(0) }}
            </div>
            <div class="flex flex-col mr-4">
              <span
                class="text-[10px] uppercase tracking-widest text-stone-400 font-bold leading-none mb-1"
                >Welcome</span
              >
              <span class="text-sm font-bold text-stone-800 leading-none">{{
                authStore.username
              }}</span>
            </div>
            <div class="h-6 w-[1px] bg-stone-200 mx-2"></div>
            <button
              @click="authStore.logout()"
              class="text-xs font-bold text-rose-500 hover:text-rose-600 transition-colors uppercase tracking-wider"
            >
              Logout
            </button>
          </div>
          <div v-else class="flex items-center gap-2">
            <router-link
              to="/login"
              class="text-stone-600 font-bold text-sm px-5 py-2.5 rounded-xl hover:bg-stone-100 transition no-underline"
              >Sign In</router-link
            >
            <router-link
              to="/register"
              class="bg-stone-800 text-white px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-black transition shadow-lg shadow-stone-200 no-underline"
              >Join Free</router-link
            >
          </div>
        </div>
      </div>
    </nav>

    <router-view />

    <button
      v-if="authStore.isLoggedIn"
      @click="showBookmarks = true"
      class="fixed bottom-8 right-8 z-40 bg-[#C05A3A] text-white px-6 py-4 rounded-full shadow-2xl shadow-orange-900/30 flex items-center gap-3 hover:bg-[#a64d32] hover:-translate-y-1 hover:scale-105 transition-all duration-300 group outline-none"
    >
      <span class="text-2xl drop-shadow-sm group-hover:animate-bounce">🔖</span>
      <span class="font-bold text-lg hidden md:block tracking-wide"
        >My Folders</span
      >
    </button>

    <transition name="fade">
      <div
        v-if="showBookmarks"
        class="fixed inset-0 bg-stone-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        @click.self="showBookmarks = false"
      >
        <transition name="pop-in">
          <div
            v-if="showBookmarks"
            class="bg-[#FDFBF7] rounded-[2rem] max-w-6xl w-full max-h-[90vh] flex flex-col shadow-2xl relative overflow-hidden"
          >
            <button
              @click="showBookmarks = false"
              class="absolute top-6 right-6 z-20 bg-white/50 hover:bg-white text-stone-800 w-10 h-10 rounded-full flex items-center justify-center text-2xl transition shadow-sm border border-stone-200"
            >
              &times;
            </button>

            <div
              class="px-10 py-8 border-b border-stone-200 bg-white sticky top-0 z-10"
            >
              <h2
                class="text-3xl font-serif font-black text-stone-800 flex items-center gap-3"
              >
                🔖 My Saved Recipes
              </h2>
              <p class="text-stone-500 font-medium mt-2 text-sm">
                All your bookmarked recipes across every folder, ranked by your
                personal rating.
              </p>
            </div>

            <div class="p-10 overflow-y-auto flex-grow">
              <div
                v-if="loadingBookmarks"
                class="text-center py-20 text-stone-400 font-medium animate-pulse text-xl"
              >
                🥘 Simmering your saved recipes...
              </div>

              <div
                v-else-if="bookmarks.length === 0"
                class="text-center py-20 text-stone-400"
              >
                <span class="text-6xl block mb-6">📭</span>
                <p class="font-bold text-2xl text-stone-600 mb-2">
                  No recipes saved yet
                </p>
                <p class="text-base">
                  Explore the search page and bookmark your favorites!
                </p>
                <button
                  @click="showBookmarks = false"
                  class="mt-6 bg-stone-800 text-white px-6 py-3 rounded-xl font-bold hover:bg-black transition"
                >
                  Go Search
                </button>
              </div>

              <div
                v-else
                class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
              >
                <RecipeCard
                  v-for="bm in bookmarks"
                  :key="bm.id"
                  :item="bm"
                  @open-review="handleOpenRecipe"
                />
              </div>
            </div>
          </div>
        </transition>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, watch } from "vue";
import axios from "axios";
import { authStore } from "./authStore";
import RecipeCard from "./components/RecipeCard.vue";

// State management for the Modal
const showBookmarks = ref(false);
const bookmarks = ref([]);
const loadingBookmarks = ref(false);

// Watch for the modal opening to fetch fresh data
watch(showBookmarks, async (isOpen) => {
  if (isOpen) {
    // Prevent background scrolling when modal is open
    document.body.style.overflow = "hidden";
    await fetchBookmarks();
  } else {
    // Restore background scrolling when modal is closed
    document.body.style.overflow = "auto";
  }
});

// Fetch and rank bookmarks
const fetchBookmarks = async () => {
  loadingBookmarks.value = true;
  try {
    // 🌟 Use Port 5001
    const res = await axios.get("http://127.0.0.1:5001/bookmarks", {
      headers: { Authorization: `Bearer ${authStore.token}` },
    });

    // Sort by rating (Highest to Lowest) for UC-006
    const sortedData = res.data.sort((a, b) => b.rating - a.rating);

    // Map database fields to the Card props
    bookmarks.value = sortedData.map((b) => ({
      recipe_id: b.recipe_id,
      title: b.recipe_title,
      image_url: b.recipe_image,
      rating: b.rating, // This shows YOUR personal rating
      category: "Saved 🔖",
      minutes: "-",
    }));
  } catch (err) {
    console.error("Error fetching bookmarks:", err);
  } finally {
    loadingBookmarks.value = false;
  }
};

// Handle clicks on cards inside the modal
const handleOpenRecipe = (recipe) => {
  // If you want it to open another modal, you can emit an event or route here.
  // For now, it alerts the user to confirm the click works.
  alert(`You clicked: ${recipe.title}`);
};
</script>

<style>
/* Reset default styling */
body {
  margin: 0;
  padding: 0;
}
.no-underline {
  text-decoration: none !important;
}

/* Modal Transitions */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.pop-in-enter-active {
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1) 0.05s;
}
.pop-in-leave-active {
  transition: all 0.2s ease-in;
}
.pop-in-enter-from,
.pop-in-leave-to {
  opacity: 0;
  transform: scale(0.95) translateY(20px);
}
</style>
