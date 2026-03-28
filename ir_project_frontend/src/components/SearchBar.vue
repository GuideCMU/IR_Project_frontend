<template>
  <div
    class="relative flex items-center shadow-xl rounded-full overflow-hidden bg-white border-2 border-stone-100 focus-within:border-[#C05A3A] focus-within:ring-4 focus-within:ring-[#C05A3A]/20 transition-all duration-300 h-16"
  >
    <span class="pl-6 text-stone-400 text-2xl">🔍</span>
    <input
      v-model="query"
      @keyup.enter="submitSearch"
      type="text"
      class="w-full px-4 py-2 text-xl outline-none text-stone-700 bg-transparent placeholder-stone-400 font-medium"
      placeholder="Search for pad thai, spicy chicken..."
    />
    <button
      @click="submitSearch"
      class="bg-[#C05A3A] hover:bg-[#A34A2E] text-white px-10 h-full font-bold text-lg transition-colors flex items-center justify-center"
    >
      Search
    </button>
  </div>
</template>

<script>
export default {
  data() {
    return { query: "" };
  },
  methods: {
    submitSearch() {
      if (this.query.trim()) {
        this.$emit("do-search", this.query);
      }
    },
  },
};
</script>
