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

      <div class="overflow-y-auto p-8 bg-[#FDFBF7] flex-grow">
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
    </div>
  </div>
</template>

<script>
export default {
  props: ["recipe"],
  data() {
    return {
      fallback:
        "https://images.unsplash.com/photo-1495521821757-a1efb6729352?auto=format&fit=crop&q=80&w=800",
    };
  },
  // ล็อกไม่ให้ข้างหลังเลื่อนได้ตอนเปิด Modal
  mounted() {
    document.body.style.overflow = "hidden";
  },
  unmounted() {
    document.body.style.overflow = "auto";
  },
};
</script>
