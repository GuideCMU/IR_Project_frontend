<template>
  <div class="bg-[#FDFBF7] font-sans text-stone-800 pb-20">
    <div class="max-w-7xl mx-auto px-4">
      <header class="text-center pt-16 pb-8">
        <h1
          class="text-5xl font-serif font-black text-stone-800 tracking-tight"
        >
          🍳 Gourmet Search
        </h1>
      </header>

      <div
        class="sticky top-20 z-40 bg-[#FDFBF7]/80 backdrop-blur-md py-6 -mx-4 px-4 mb-12 border-b border-transparent transition-all"
      >
        <div class="max-w-3xl mx-auto">
          <SearchBar ref="searchBar" @do-search="handleSearch" />
          <div v-if="stats" class="mt-4 text-center">
            <span
              v-if="isRandom"
              class="text-stone-400 font-serif text-lg italic"
              >✨ Today's Featured Recipes ✨</span
            >
            <span
              v-else
              class="bg-white/50 px-4 py-1 rounded-full border border-stone-200 text-[11px] font-bold text-stone-400 uppercase tracking-widest inline-block shadow-sm"
            >
              Found {{ stats.total }} results
            </span>
          </div>
        </div>
      </div>

      <div
        v-if="loading"
        class="text-center py-20 text-stone-400 text-xl font-medium animate-pulse"
      >
        🥘 Simmering...
      </div>
      <div
        v-else
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
      >
        <RecipeCard
          v-for="recipe in recipes"
          :key="recipe.recipe_id"
          :item="recipe"
          @open-review="handleOpenReview"
        />
      </div>

      <ReviewModal
        v-if="showModal"
        :recipe="selectedRecipe"
        :reviews="reviews"
        :is-loading="loadingReviews"
        @close="showModal = false"
      />
    </div>
  </div>
</template>

<script>
// 🌟 เปลี่ยน path จาก ./components เป็น ../components เพราะตอนนี้เราอยู่ในโฟลเดอร์ View
import SearchBar from "../components/SearchBar.vue";
import RecipeCard from "../components/RecipeCard.vue";
import ReviewModal from "../components/ReviewModal.vue";

export default {
  components: { SearchBar, RecipeCard, ReviewModal },
  data() {
    return {
      recipes: [],
      stats: null,
      loading: false,
      showModal: false,
      selectedRecipe: null,
      reviews: [],
      loadingReviews: false,
      isRandom: false,
    };
  },
  mounted() {
    const kw = ["chicken", "spicy", "beef", "pasta", "curry"];
    this.isRandom = true;
    this.handleSearch(kw[Math.floor(Math.random() * kw.length)]);
  },
  methods: {
    async handleSearch(q) {
      this.loading = true;
      try {
        // ยิงไปหา ElasticSearch Backend (Port 5001)
        const res = await fetch(
          `http://127.0.0.1:5001/search_recipes?query=${encodeURIComponent(q)}&size=60`,
        );
        const data = await res.json();
        if (data.status === "success") {
          this.recipes = data.results;
          this.stats = { total: data.total_hit, time: data.elapse };
        }
      } finally {
        this.loading = false;
        if (this.$refs.searchBar && this.$refs.searchBar.query !== "")
          this.isRandom = false;
      }
    },
    async handleOpenReview(r) {
      this.selectedRecipe = r;
      this.showModal = true;
      this.loadingReviews = true;
      const res = await fetch(
        `http://127.0.0.1:5001/get_reviews?recipe_id=${r.recipe_id}`,
      );
      const data = await res.json();
      this.reviews = data.results;
      this.loadingReviews = false;
    },
  },
};
</script>
