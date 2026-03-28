<template>
  <div
    class="fixed inset-0 bg-stone-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 transition-opacity"
  >
    <div
      class="bg-white rounded-[2rem] max-w-5xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden relative"
    >
      <button
        @click="$emit('close')"
        class="absolute top-4 right-4 z-20 bg-black/50 hover:bg-black/70 backdrop-blur-md text-white w-10 h-10 rounded-full flex items-center justify-center text-2xl transition-all"
      >
        &times;
      </button>

      <div class="h-64 sm:h-80 w-full relative flex-shrink-0 bg-stone-100">
        <img
          :src="getValidImage(recipe.image_url)"
          class="w-full h-full object-cover"
        />
        <div
          class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
        ></div>

        <div class="absolute bottom-6 left-6 right-6 text-white">
          <h3
            class="text-3xl md:text-4xl font-serif font-black mb-3 leading-tight text-shadow-md"
          >
            {{ recipe.title }}
          </h3>
          <div class="flex flex-wrap items-center gap-3 text-sm font-medium">
            <span
              class="bg-[#C05A3A] px-3 py-1.5 rounded-xl flex items-center gap-1.5 shadow-sm"
            >
              ⏱️ {{ recipe.minutes }} mins
            </span>
            <span
              class="bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-xl flex items-center gap-1.5"
            >
              ⭐ {{ recipe.rating ? recipe.rating.toFixed(1) : "0.0" }} Rating
            </span>
          </div>
        </div>
      </div>

      <div
        class="flex border-b border-stone-100 bg-stone-50/80 backdrop-blur-md px-6 flex-shrink-0"
      >
        <button
          @click="activeTab = 'recipe'"
          :class="[
            'py-4 px-6 font-bold text-lg border-b-4 transition-colors',
            activeTab === 'recipe'
              ? 'border-[#C05A3A] text-[#C05A3A]'
              : 'border-transparent text-stone-400 hover:text-stone-600',
          ]"
        >
          📝 Recipe Details
        </button>
        <button
          @click="activeTab = 'reviews'"
          :class="[
            'py-4 px-6 font-bold text-lg border-b-4 transition-colors',
            activeTab === 'reviews'
              ? 'border-[#C05A3A] text-[#C05A3A]'
              : 'border-transparent text-stone-400 hover:text-stone-600',
          ]"
        >
          💬 Reviews ({{ recipe.review_count || 0 }})
        </button>
      </div>

      <div class="overflow-y-auto p-6 md:p-8 bg-[#FDFBF7] flex-grow">
        <div
          v-show="activeTab === 'recipe'"
          class="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 animate-fade-in"
        >
          <div>
            <h4
              class="text-xl font-bold text-stone-800 mb-5 flex items-center gap-2"
            >
              🛒 Ingredients
            </h4>
            <ul class="space-y-3">
              <li
                v-for="(ing, idx) in cleanTextToArray(recipe.ingredients)"
                :key="'ing' + idx"
                class="flex items-start gap-3 bg-white p-3.5 rounded-2xl border border-stone-100 shadow-sm hover:border-[#C05A3A]/30 transition-colors"
              >
                <div
                  class="mt-1 w-5 h-5 rounded-full border-2 border-[#C05A3A]/40 flex-shrink-0 flex items-center justify-center bg-orange-50"
                >
                  <div
                    class="w-2 h-2 bg-[#C05A3A] rounded-full opacity-50"
                  ></div>
                </div>
                <span class="text-stone-700 leading-relaxed">{{ ing }}</span>
              </li>
            </ul>
          </div>

          <div>
            <h4
              class="text-xl font-bold text-stone-800 mb-5 flex items-center gap-2"
            >
              👨‍🍳 Step-by-Step Instructions
            </h4>
            <ol class="space-y-5">
              <li
                v-for="(step, idx) in cleanTextToArray(recipe.instructions)"
                :key="'step' + idx"
                class="relative pl-10"
              >
                <span
                  class="absolute left-0 top-0 text-3xl font-serif font-black text-stone-200 leading-none"
                >
                  {{ idx + 1 }}
                </span>
                <p class="text-stone-700 leading-relaxed relative z-10 pt-1">
                  {{ step }}
                </p>
              </li>
            </ol>
          </div>
        </div>

        <div
          v-show="activeTab === 'reviews'"
          class="max-w-3xl mx-auto animate-fade-in"
        >
          <div
            v-if="isLoading"
            class="text-center py-16 text-stone-400 font-medium animate-pulse"
          >
            <span class="text-4xl block mb-4">⏳</span>
            Fetching community reviews...
          </div>

          <template v-else>
            <div
              v-if="reviews.length === 0"
              class="text-center py-16 bg-white rounded-3xl border border-stone-100 text-stone-400 font-medium shadow-sm"
            >
              <span class="text-4xl block mb-4">🍽️</span>
              No reviews yet. Be the first to try this recipe!
            </div>

            <div v-else class="space-y-4">
              <div
                v-for="rev in reviews"
                :key="rev.author + rev.date"
                class="bg-white p-6 rounded-3xl border border-stone-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <div class="flex justify-between items-start mb-4">
                  <div class="flex items-center gap-3">
                    <div
                      class="w-10 h-10 rounded-full bg-stone-100 border border-stone-200 flex items-center justify-center font-bold text-stone-500"
                    >
                      {{ rev.author.charAt(0).toUpperCase() }}
                    </div>
                    <div>
                      <div class="font-bold text-stone-800">
                        {{ rev.author }}
                      </div>
                      <div class="text-[11px] text-stone-400">
                        {{ rev.date }}
                      </div>
                    </div>
                  </div>
                  <span
                    class="text-yellow-500 bg-yellow-50 px-2.5 py-1 rounded-xl text-sm font-black flex items-center gap-1 border border-yellow-100"
                  >
                    ★ {{ rev.rating }}
                  </span>
                </div>
                <p class="text-stone-600 text-base leading-relaxed pl-13">
                  {{ rev.text }}
                </p>
              </div>
            </div>
          </template>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: ["recipe", "reviews", "isLoading"],
  data() {
    return {
      activeTab: "recipe", // กำหนดให้เปิดมาเจอแท็บสูตรอาหารก่อนเสมอ
    };
  },
  methods: {
    cleanTextToArray(text) {
      if (!text || text === "nan" || text === "None") return ["Not specified."];
      let cleanText = text.trim();
      if (cleanText.startsWith("c(") && cleanText.endsWith(")")) {
        cleanText = cleanText.substring(2, cleanText.length - 1);
      }
      const matches = cleanText.match(/"([^"]+)"/g);
      if (matches) {
        return matches.map((m) => m.replace(/(^"|"$)/g, ""));
      }
      return [cleanText];
    },
    getValidImage(url) {
      if (
        !url ||
        url === "nan" ||
        url === "None" ||
        url.includes("placeholder")
      ) {
        return "https://images.unsplash.com/photo-1495195134817-a1a18bc0ca55?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80";
      }
      return url;
    },
  },
};
</script>

<style scoped>
/* ใส่ Animation ให้ตอนสลับ Tab ดูนุ่มนวลขึ้น */
.animate-fade-in {
  animation: fadeIn 0.3s ease-in-out;
}
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(5px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
