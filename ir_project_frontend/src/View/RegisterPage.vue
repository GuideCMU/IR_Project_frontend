<template>
  <div class="min-h-screen bg-[#FDFBF7] flex items-center justify-center p-6">
    <div
      class="max-w-md w-full bg-white p-10 rounded-[2.5rem] shadow-xl border border-stone-100"
    >
      <div class="text-center mb-10">
        <h1 class="text-4xl font-serif font-black text-stone-800 mb-3">
          Join Us
        </h1>
        <p class="text-stone-500">สมัครสมาชิกเพื่อบันทึกเมนูโปรดของคุณ</p>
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
            placeholder="เลือกชื่อผู้ใช้งาน"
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
            placeholder="ตั้งรหัสผ่าน"
          />
        </div>

        <button
          :disabled="loading"
          class="w-full bg-[#8B4513] text-white font-bold py-5 rounded-2xl hover:bg-stone-800 transition-all shadow-lg shadow-stone-200 disabled:opacity-50"
        >
          {{ loading ? "Creating Account..." : "Register" }}
        </button>
      </form>

      <p class="mt-8 text-center text-stone-500 text-sm">
        มีบัญชีอยู่แล้ว?
        <router-link
          to="/login"
          class="text-[#C05A3A] font-bold hover:underline"
          >เข้าสู่ระบบเลย</router-link
        >
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import axios from "axios";
import { useRouter } from "vue-router";
// จากเดิมอาจจะเป็น ../authStore
import { authStore } from "../authStore"; // ถอยออกไป 1 ชั้นจากโฟลเดอร์ View

const router = useRouter();
const username = ref("");
const password = ref("");
const loading = ref(false);

const handleRegister = async () => {
  loading.value = true;
  try {
    // 🌟 Register ยิงเป็น JSON ธรรมดา
    await axios.post("http://localhost:8000/register", {
      username: username.value,
      password: password.value,
    });
    alert("สมัครสมาชิกสำเร็จ! ลองล็อกอินดูครับ");
    router.push("/login"); // สมัครเสร็จดีดไปหน้า Login
  } catch (err) {
    alert(err.response?.data?.detail || "Registration failed");
  } finally {
    loading.value = false;
  }
};
</script>
