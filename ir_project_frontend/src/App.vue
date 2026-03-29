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

        <div class="flex items-center">
          <div
            v-if="authStore.isLoggedIn"
            class="flex items-center bg-white border border-stone-200 pl-2 pr-4 py-1.5 rounded-full shadow-sm"
          >
            <div
              class="w-8 h-8 rounded-full bg-stone-800 flex items-center justify-center text-white text-[10px] font-black uppercase"
            >
              {{ authStore.username.charAt(0) }}
            </div>
            <span class="ml-3 text-xs font-black text-stone-800">{{
              authStore.username
            }}</span>
          </div>

          <div v-else class="flex items-center gap-4">
            <router-link
              to="/login"
              class="text-xs font-black tracking-widest text-stone-500 hover:text-[#C05A3A] transition-colors"
            >
              LOGIN
            </router-link>
            <router-link
              to="/login"
              class="bg-[#C05A3A] text-white text-xs font-black tracking-widest px-6 py-2.5 rounded-full shadow-md shadow-orange-100 hover:bg-[#A34A2E] hover:shadow-lg hover:-translate-y-0.5 transition-all"
            >
              REGISTER
            </router-link>
          </div>
        </div>
      </div>
    </nav>

    <router-view />

    <div
      v-if="authStore.isLoggedIn"
      class="fixed right-6 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-4"
    >
      <div class="relative group">
        <span
          class="absolute right-14 top-1/2 -translate-y-1/2 bg-stone-800 text-white text-[10px] font-black px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-all pointer-events-none whitespace-nowrap"
        >
          MY COLLECTIONS
        </span>
        <button
          @click="showFolders = true"
          class="w-12 h-12 bg-white border border-stone-200 text-[#C05A3A] rounded-2xl shadow-sm flex items-center justify-center hover:bg-[#C05A3A] hover:text-white hover:shadow-xl hover:-translate-x-2 transition-all duration-300 active:scale-90"
        >
          <span class="text-xl">🔖</span>
        </button>
      </div>

      <div class="relative group">
        <span
          class="absolute right-14 top-1/2 -translate-y-1/2 bg-rose-500 text-white text-[10px] font-black px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-all pointer-events-none whitespace-nowrap"
        >
          LOGOUT
        </span>
        <button
          @click="authStore.logout()"
          class="w-12 h-12 bg-rose-50 border border-rose-100 text-rose-500 rounded-2xl shadow-sm flex items-center justify-center hover:bg-rose-500 hover:text-white hover:shadow-xl hover:-translate-x-2 transition-all duration-300 active:scale-90"
        >
          <span class="text-xl">🚪</span>
        </button>
      </div>
    </div>

    <FolderManager :is-open="showFolders" @close="showFolders = false" />
  </div>
</template>

<script setup>
import { ref } from "vue";
import { authStore } from "./authStore";
import FolderManager from "./components/FolderManager.vue";

const showFolders = ref(false);
</script>
