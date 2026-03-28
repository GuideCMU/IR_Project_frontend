<template>
  <div
    @click="$emit('open-review', item)"
    class="bg-white rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer border border-stone-200 group flex flex-col h-full transform hover:-translate-y-1"
  >
    <div class="h-48 w-full bg-stone-100 relative overflow-hidden">
      <img
        :src="getValidImage(item.image_url)"
        :alt="item.title"
        class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
      />
      <div
        class="absolute top-3 right-3 bg-white/95 backdrop-blur-sm text-stone-800 px-3 py-1 rounded-2xl shadow-lg border border-white flex items-center gap-1.5 transform group-hover:scale-105 transition-transform"
      >
        <span class="text-yellow-500 text-sm leading-none">★</span>
        <span class="font-black text-sm leading-none">{{
          item.score ? item.score.toFixed(1) : "0.0"
        }}</span>
      </div>
    </div>

    <div class="p-5 flex flex-col flex-grow bg-white">
      <div class="w-10 h-1 bg-[#C05A3A] rounded-full mb-3"></div>

      <h4
        class="text-xl font-serif font-bold text-stone-800 leading-tight mb-4 group-hover:text-[#C05A3A] transition-colors line-clamp-2"
      >
        {{ item.title }}
      </h4>

      <div
        class="mt-auto pt-4 border-t border-stone-100 flex items-center justify-between"
      >
        <div
          class="flex items-center gap-1.5 text-[#C05A3A] bg-[#C05A3A]/10 px-3 py-1.5 rounded-xl font-semibold text-xs"
        >
          ⏱️ {{ item.minutes }} mins
        </div>
        <div
          class="text-stone-400 text-[10px] font-medium bg-stone-50 px-2 py-1.5 rounded-xl border border-stone-100"
        >
          ID: {{ item.recipe_id }}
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
  methods: {
    getValidImage(url) {
      // ถ้ารูปพัง จะดึงรูปอาหารรวมๆ สวยๆ มาโชว์แทน
      if (
        !url ||
        url === "nan" ||
        url === "None" ||
        url.includes("placeholder")
      ) {
        return "https://images.unsplash.com/photo-1495195134817-a1a18bc0ca55?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80";
      }
      return url;
    },
  },
};
</script>
