<template>
  <div id="app" class="bg-[#FDFBF7] min-h-screen relative font-sans">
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

    <div
      v-if="authStore.isLoggedIn"
      class="fixed bottom-8 right-8 z-40 flex flex-col gap-4 items-end"
    >
      <button
        @click="showBookmarkViewer = true"
        class="bg-amber-400 text-white px-6 py-4 rounded-full shadow-2xl flex items-center gap-3 hover:bg-amber-500 hover:-translate-y-1 transition-all duration-300 group outline-none"
      >
        <span class="text-2xl drop-shadow-sm group-hover:animate-spin">⭐</span>
        <span class="font-bold text-lg hidden md:block tracking-wide"
          >Top Rated</span
        >
      </button>

      <button
        @click="showFolders = true"
        class="bg-[#C05A3A] text-white px-6 py-4 rounded-full shadow-2xl flex items-center gap-3 hover:bg-[#a64d32] hover:-translate-y-1 transition-all duration-300 group outline-none"
      >
        <span class="text-2xl group-hover:animate-bounce">📂</span>
        <span class="font-bold text-lg hidden md:block tracking-wide"
          >Manage Folders</span
        >
      </button>
    </div>

    <FolderManager :is-open="showFolders" @close="showFolders = false" />

    <BookmarkViewer
      :is-open="showBookmarkViewer"
      @close="showBookmarkViewer = false"
    />
  </div>
</template>

<script setup>
import { ref } from "vue";
import { authStore } from "./authStore";
import FolderManager from "./components/FolderManager.vue";
import BookmarkViewer from "./components/BookmarkViewer.vue";

// สถานะการเปิด/ปิดหน้าต่าง Modal
const showFolders = ref(false);
const showBookmarkViewer = ref(false);
</script>

<style>
/* Global Resets & Transitions */
body {
  margin: 0;
  padding: 0;
  font-family: "Inter", sans-serif;
}

.no-underline {
  text-decoration: none !important;
}

/* Modal Animations Shared Globally */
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
