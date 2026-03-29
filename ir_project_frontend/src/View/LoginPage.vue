<template>
  <div class="min-h-[80vh] flex items-center justify-center p-6">
    <div
      class="max-w-md w-full bg-white p-10 rounded-[2.5rem] shadow-xl border border-stone-100"
    >
      <div class="text-center mb-10">
        <h1 class="text-4xl font-serif font-black text-stone-800 mb-3">
          Sign In
        </h1>
      </div>

      <form @submit.prevent="handleLogin" class="space-y-6">
        <div>
          <label class="block text-sm font-bold text-stone-700 mb-2 ml-1"
            >Username</label
          >
          <input
            v-model="username"
            type="text"
            required
            class="w-full px-5 py-4 rounded-2xl border border-stone-200 focus:ring-2 focus:ring-[#C05A3A] outline-none transition"
            placeholder="Enter your username"
          />
        </div>

        <div>
          <label class="block text-sm font-bold text-stone-700 mb-2 ml-1"
            >Password</label
          >
          <input
            v-model="password"
            type="password"
            required
            class="w-full px-5 py-4 rounded-2xl border border-stone-200 focus:ring-2 focus:ring-[#C05A3A] outline-none transition"
            placeholder="Enter your password"
          />
        </div>

        <button
          :disabled="loading"
          type="submit"
          class="w-full bg-[#C05A3A] text-white font-bold py-5 rounded-2xl hover:bg-[#A64D32] transition-all shadow-lg shadow-orange-100 disabled:opacity-50"
        >
          {{ loading ? "Logging in..." : "Login" }}
        </button>
      </form>

      <p class="mt-8 text-center text-stone-500 text-sm">
        Don't have an account?
        <router-link
          to="/register"
          class="text-[#C05A3A] font-bold hover:underline"
          >register here</router-link
        >
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { authStore } from "../authStore";

const router = useRouter();
const username = ref("");
const password = ref("");
const loading = ref(false);

const handleLogin = async () => {
  loading.value = true;
  try {
    await authStore.login(username.value, password.value);
    console.log("Authentication successful, redirecting...");
    router.push("/");
  } catch (err) {
    console.error("Login Error:", err);
    if (err.response && err.response.status === 401) {
      alert("Invalid username or password. Please try again.");
    } else {
      alert(
        "Server connection failed. Please ensure the Backend is running on port 5001.",
      );
    }
  } finally {
    loading.value = false;
  }
};
</script>
