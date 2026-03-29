<template>
  <div class="min-h-[80vh] flex items-center justify-center p-6">
    <div
      class="max-w-md w-full bg-white p-10 rounded-[2.5rem] shadow-xl border border-stone-100"
    >
      <h1
        class="text-3xl font-serif font-black text-stone-800 mb-8 text-center"
      >
        Login
      </h1>

      <form @submit.prevent="handleLogin" class="space-y-6">
        <input
          v-model="username"
          type="text"
          placeholder="Username"
          class="w-full px-5 py-4 rounded-2xl border border-stone-200 outline-none focus:ring-2 focus:ring-orange-500"
          required
        />
        <input
          v-model="password"
          type="password"
          placeholder="Password"
          class="w-full px-5 py-4 rounded-2xl border border-stone-200 outline-none focus:ring-2 focus:ring-orange-500"
          required
        />

        <button
          type="submit"
          class="w-full bg-[#C05A3A] text-white font-bold py-5 rounded-2xl hover:bg-[#A64D32] transition shadow-lg shadow-orange-100"
        >
          Sign In
        </button>
      </form>

      <p class="mt-6 text-center text-stone-500 text-sm">
        ยังไม่มีบัญชี?
        <router-link to="/register" class="text-orange-600 font-bold"
          >สมัครที่นี่</router-link
        >
      </p>
    </div>
  </div>
</template>

<script>
// จากเดิมอาจจะเป็น ../authStore
import { authStore } from "../authStore"; // ถอยออกไป 1 ชั้นจากโฟลเดอร์ View

export default {
  data() {
    return { username: "", password: "" };
  },
  methods: {
    async handleLogin() {
      try {
        const params = new URLSearchParams();
        params.append("username", this.username);
        params.append("password", this.password);

        const res = await fetch("http://localhost:8000/login", {
          method: "POST",
          body: params,
        });

        const data = await res.json();
        if (res.ok) {
          authStore.saveLogin(
            data.access_token,
            data.username || this.username,
          );
          this.$router.push("/");
        } else {
          alert(data.detail || "Login failed");
        }
      } catch (err) {
        alert("Cannot connect to server");
      }
    },
  },
};
</script>
