<template>
  <div id="app" class="bg-[#FDFBF7] min-h-screen">
    <nav
      class="bg-white/70 backdrop-blur-lg sticky top-0 z-50 border-b border-stone-100"
    >
      <div
        class="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center"
      >
        <router-link to="/" class="flex items-center gap-2 no-underline group">
          <span class="text-xl">🍳</span>

          <span
            class="text-2xl font-serif font-black text-stone-800 tracking-tighter"
            >Gourmet</span
          >
        </router-link>

        <div class="flex items-center gap-4">
          <div
            v-if="authStore.isLoggedIn"
            class="flex items-center bg-white border border-stone-200 pl-2 pr-4 py-1.5 rounded-full shadow-sm hover:shadow-md transition-shadow"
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
            >
              Sign In
            </router-link>
            <router-link
              to="/register"
              class="bg-stone-800 text-white px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-black transition shadow-lg shadow-stone-200 no-underline"
            >
              Register
            </router-link>
          </div>
        </div>
      </div>
    </nav>

    <router-view />
  </div>
</template>

<script setup>
// อยู่ที่เดียวกัน ใช้ ./ ได้เลย
import { authStore } from "./authStore";
</script>

<style>
.no-underline {
  text-decoration: none !important;
}
</style>
