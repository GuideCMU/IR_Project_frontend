<template>
  <div
    @click="$emit('open-review', item)"
    class="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden cursor-pointer border border-stone-200 group flex flex-col h-full"
  >
    <div
      class="h-48 w-full bg-stone-100 relative overflow-hidden flex items-center justify-center"
    >
      <div
        v-if="isPlaceholderVisible"
        class="flex flex-col items-center justify-center text-stone-300 animate-pulse"
      >
        <span class="text-5xl mb-2">🍲</span>
        <span class="text-[10px] font-bold uppercase tracking-widest"
          >Delicious Loading...</span
        >
      </div>
      <img
        v-if="safeUrl"
        :src="safeUrl"
        @load="handleLoad"
        @error="handleError"
        :class="[
          'w-full h-full object-cover absolute inset-0 transition-opacity duration-500',
          imageLoaded ? 'opacity-100' : 'opacity-0',
        ]"
      />
      <div
        class="absolute top-3 right-3 bg-white/90 px-3 py-1 rounded-xl shadow-sm border border-stone-100 flex items-center gap-1.5 z-10"
      >
        <span class="text-yellow-500 text-sm">★</span>
        <span class="font-bold text-sm">{{
          (item.rating || 0).toFixed(1)
        }}</span>
      </div>
    </div>

    <div class="p-5 flex flex-col flex-grow bg-white">
      <div class="flex items-center justify-between mb-3">
        <div class="w-8 h-1 bg-[#C05A3A] rounded-full"></div>

        <span
          v-if="
            item.category && item.category !== 'nan' && item.category !== 'None'
          "
          class="text-[10px] font-bold uppercase tracking-wider text-[#C05A3A] bg-orange-50 px-2 py-1 rounded-md"
        >
          {{ item.category }}
        </span>
      </div>

      <h4
        class="text-xl font-serif font-bold text-stone-800 leading-snug mb-3 line-clamp-2"
      >
        {{ item.title }}
      </h4>

      <div
        class="mt-auto pt-3 border-t border-stone-100 flex items-center justify-between"
      >
        <div
          :class="['flex items-center gap-1 font-semibold text-sm', timeColor]"
        >
          ⏱️ {{ item.minutes }} mins
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: ["item"],
  data() {
    return {
      imageLoaded: false,
      imageError: false,
    };
  },
  computed: {
    safeUrl() {
      const url = this.item.image_url;
      if (!url || url === "None" || url === "nan" || !url.startsWith("http"))
        return null;
      return url;
    },
    isPlaceholderVisible() {
      return this.imageError || !this.safeUrl || !this.imageLoaded;
    },
    timeColor() {
      const m = this.item.minutes;
      return m <= 30
        ? "text-emerald-600"
        : m <= 60
          ? "text-amber-500"
          : "text-rose-600";
    },
  },
  methods: {
    handleLoad() {
      this.imageLoaded = true;
      this.imageError = false;
    },
    handleError() {
      this.imageError = true;
      this.imageLoaded = false;
    },
  },
  watch: {
    item: {
      immediate: true,
      handler() {
        this.imageLoaded = false;
        this.imageError = false;
      },
    },
  },
};
</script>
