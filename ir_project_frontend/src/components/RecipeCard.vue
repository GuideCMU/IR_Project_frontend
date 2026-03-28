<template>
  <div
    @click="$emit('open-review', item)"
    class="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden cursor-pointer border border-stone-200 group flex flex-col h-full"
  >
    <div class="h-48 w-full bg-stone-100 relative">
      <img
        :src="computedImageUrl"
        :alt="item.title"
        @error="onImageError"
        class="w-full h-full object-cover"
      />

      <div
        class="absolute top-3 right-3 bg-white text-stone-800 px-3 py-1 rounded-xl shadow-sm border border-stone-100 flex items-center gap-1.5"
      >
        <span class="text-yellow-500 text-sm font-bold">★</span>
        <span class="font-bold text-sm">{{
          item.rating ? item.rating.toFixed(1) : "0.0"
        }}</span>
      </div>
    </div>

    <div class="p-5 flex flex-col flex-grow bg-white">
      <div class="w-8 h-1 bg-[#C05A3A] rounded-full mb-3"></div>

      <h4
        class="text-xl font-serif font-bold text-stone-800 leading-snug mb-3 line-clamp-2"
      >
        {{ item.title }}
      </h4>

      <div
        class="mt-auto pt-3 border-t border-stone-100 flex items-center justify-between"
      >
        <div
          :class="[
            'flex items-center gap-1 font-semibold text-sm transition-colors',
            timeColorClass,
          ]"
        >
          <svg
            class="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
            ></path>
          </svg>
          {{ item.minutes }} mins
        </div>

        <div
          class="flex items-center gap-1 text-stone-400 text-xs font-medium group-hover:text-[#C05A3A] transition-colors"
        >
          <svg
            class="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            ></path>
          </svg>
          {{ item.review_count || 0 }} Reviews
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    item: { type: Object, required: true },
  },
  data() {
    return {
      fallbackImage:
        "https://images.unsplash.com/photo-1495195134817-a1a18bc0ca55?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=60",
      imageFailed: false,
    };
  },
  computed: {
    computedImageUrl() {
      if (this.imageFailed) return this.fallbackImage;
      const url = this.item.image_url;
      if (
        !url ||
        url === "nan" ||
        url === "None" ||
        url.includes("placeholder")
      ) {
        return this.fallbackImage;
      }
      return url;
    },
    // 🌟 ฟังก์ชันคำนวณสีตามเวลา (Minutes)
    timeColorClass() {
      const mins = this.item.minutes;
      if (mins <= 30) {
        return "text-emerald-600"; // เขียว (เร็ว)
      } else if (mins <= 60) {
        return "text-amber-500"; // ส้ม/เหลืองเข้ม (ปานกลาง)
      } else {
        return "text-rose-600"; // แดง (นาน)
      }
    },
  },
  methods: {
    onImageError() {
      this.imageFailed = true;
    },
  },
};
</script>
