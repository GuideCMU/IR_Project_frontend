<template>
  <div class="min-h-[80vh] flex items-center justify-center p-6">
    <div
      class="max-w-md w-full bg-white p-10 rounded-[2.5rem] shadow-xl border border-stone-100"
    >
      <div class="text-center mb-10">
        <h1 class="text-4xl font-serif font-black text-stone-800 mb-3">
          REGISTER
        </h1>
      </div>

      <form @submit.prevent="handleRegister" class="space-y-6">
        <div>
          <label class="block text-sm font-bold text-stone-700 mb-2 ml-1"
            >Username</label
          >
          <input
            v-model="username"
            type="text"
            required
            class="w-full px-5 py-4 rounded-2xl border border-stone-200 focus:ring-2 focus:ring-[#C05A3A] outline-none transition"
            placeholder="Choose your username"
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
            placeholder="Set your password"
          />
        </div>

        <button
          :disabled="loading"
          type="submit"
          class="w-full bg-[#C05A3A] text-white font-bold py-5 rounded-2xl hover:bg-[#A64D32] transition-all shadow-lg shadow-orange-100 disabled:opacity-50"
        >
          {{ loading ? "Creating Account..." : "Register" }}
        </button>
      </form>

      <p class="mt-8 text-center text-stone-500 text-sm">
        Already have an account?
        <router-link
          to="/login"
          class="text-[#C05A3A] font-bold hover:underline"
          >Login now</router-link
        >
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import axios from "axios";
import { useRouter } from "vue-router";
import { authStore } from "../authStore";

const router = useRouter();
const username = ref("");
const password = ref("");
const loading = ref(false);

const handleRegister = async () => {
  loading.value = true;
  try {
    // 🌟 ยิง API ไปที่ Backend Port 5001
    await axios.post("http://127.0.0.1:5001/register", {
      username: username.value,
      password: password.value,
    });
    alert("Registration successful! Please log in.");
    router.push("/login");
  } catch (err) {
    alert(
      err.response?.data?.detail || "Registration failed. Please try again.",
    );
  } finally {
    loading.value = false;
  }
};
</script>
