<template>
  <div class="bg-[#FDFBF7] min-h-screen font-sans text-stone-800 pb-20">
    <div class="max-w-7xl mx-auto px-4 py-12">
      <header class="text-center mb-16">
        <div class="flex justify-center items-center gap-4 mb-4">
          <span class="text-5xl">🍳</span>
          <h1
            class="text-5xl font-serif font-black text-stone-800 tracking-tight"
          >
            Gourmet Search Engine
          </h1>
        </div>
        <p class="text-stone-500 text-lg font-medium">
          Find your perfect recipe powered by Vue 3 & Elasticsearch
        </p>
      </header>

      <div class="max-w-3xl mx-auto mb-16">
        <SearchBar @do-search="handleSearch" />

        <div v-if="stats" class="mt-6 text-center">
          <span
            class="bg-white px-6 py-2 rounded-full shadow-sm border border-stone-200 text-sm font-medium text-stone-500 inline-block"
          >
            Found <b class="text-[#C05A3A]">{{ stats.total }}</b> results in
            <b class="text-[#C05A3A]">{{ stats.time.toFixed(4) }}</b> seconds 👩‍🍳
          </span>
        </div>
      </div>

      <div
        v-if="loading"
        class="text-center py-20 text-stone-400 text-xl font-medium animate-pulse"
      >
        🥘 Simmering the database...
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
import SearchBar from "./components/SearchBar.vue";
import RecipeCard from "./components/RecipeCard.vue";
import ReviewModal from "./components/ReviewModal.vue";

const API_BASE = "http://127.0.0.1:5001";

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
    };
  },
  methods: {
    async handleSearch(searchQuery) {
      this.loading = true;
      this.stats = null;
      try {
        const res = await fetch(
          `${API_BASE}/search_recipes?query=${encodeURIComponent(searchQuery)}&size=12`,
        );
        const data = await res.json();
        if (data.status === "success") {
          this.recipes = data.results;
          this.stats = { total: data.total_hit, time: data.elapse };
        }
      } catch (err) {
        alert("Cannot connect to Backend API.");
      } finally {
        this.loading = false;
      }
    },
    async handleOpenReview(recipe) {
      this.selectedRecipe = recipe;
      this.showModal = true;
      this.loadingReviews = true;
      this.reviews = [];
      try {
        const res = await fetch(
          `${API_BASE}/get_reviews?recipe_id=${recipe.recipe_id}`,
        );
        const data = await res.json();
        this.reviews = data.results;
      } catch (err) {
        console.error("Failed to fetch reviews");
      } finally {
        this.loadingReviews = false;
      }
    },
  },
};
</script>
