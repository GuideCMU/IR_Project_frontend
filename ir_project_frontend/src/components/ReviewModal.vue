<template>
  <div
    class="fixed inset-0 bg-stone-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 transition-opacity"
  >
    <div
      class="bg-[#FDFBF7] rounded-[2rem] max-w-2xl w-full max-h-[85vh] overflow-hidden flex flex-col shadow-2xl border border-white"
    >
      <div
        class="p-6 border-b border-stone-200 flex justify-between items-center bg-white"
      >
        <h3 class="text-2xl font-serif font-bold text-stone-800 line-clamp-1">
          {{ recipe.title }}
        </h3>
        <button
          @click="$emit('close')"
          class="text-stone-400 hover:text-[#C05A3A] text-3xl font-bold transition-colors bg-stone-100 hover:bg-orange-50 w-10 h-10 rounded-full flex items-center justify-center"
        >
          &times;
        </button>
      </div>

      <div class="p-6 overflow-y-auto space-y-4 bg-[#FDFBF7]">
        <div
          v-if="isLoading"
          class="text-center py-12 text-stone-400 font-medium animate-pulse"
        >
          Loading culinary critiques...
        </div>

        <template v-else>
          <div
            v-if="reviews.length === 0"
            class="text-center py-12 text-stone-400 font-medium"
          >
            🍽️ Be the first to review this recipe!
          </div>
          <div
            v-for="rev in reviews"
            :key="rev.author + rev.date"
            class="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm hover:shadow-md transition-shadow"
          >
            <div class="flex justify-between items-start mb-3">
              <span class="font-bold text-stone-800 text-lg">{{
                rev.author
              }}</span>
              <span
                class="text-yellow-600 bg-yellow-50 border border-yellow-100 px-2 py-1 rounded-lg text-sm font-black flex items-center gap-1"
              >
                ★ {{ rev.rating }}
              </span>
            </div>
            <p class="text-stone-600 text-base leading-relaxed font-medium">
              {{ rev.text }}
            </p>
            <div class="text-xs text-stone-400 mt-4 text-right font-medium">
              {{ rev.date }}
            </div>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: ["recipe", "reviews", "isLoading"],
};
</script>
