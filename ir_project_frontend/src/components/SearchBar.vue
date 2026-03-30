<template>
  <div class="relative w-full max-w-3xl mx-auto">
    <div
      class="relative flex items-center shadow-xl rounded-full overflow-hidden bg-white border-2 border-stone-100 focus-within:border-[#C05A3A] h-16"
    >
      <span class="pl-6 text-stone-400 text-2xl">🔍</span>
      <input
        v-model="query"
        @keyup.enter="submitSearch"
        type="text"
        class="w-full px-4 py-2 text-xl outline-none border-none focus:ring-0 text-stone-700 bg-transparent placeholder-stone-400 font-medium"
        placeholder="Search for pad thai, spicy chicken..."
      />
      <button
        @click="submitSearch"
        class="bg-[#C05A3A] text-white px-10 h-full font-bold text-lg"
      >
        Search
      </button>
    </div>

    <transition name="fade-slide">
      <div
        v-if="suggestedWord"
        data-testid="suggestion-box"
        class="absolute left-8 top-full mt-3 bg-white border border-[#C05A3A]/20 px-5 py-3 rounded-2xl shadow-xl flex items-center gap-3 z-50"
      >
        <span class="text-xl">💡</span>
        <span class="text-stone-500 font-medium">Did you mean</span>
        <button
          @click="applyCorrection"
          class="bg-[#FFF4F0] text-[#C05A3A] px-3 py-1.5 rounded-lg font-black border border-[#C05A3A]/10 shadow-sm hover:bg-[#FFE4DA]"
        >
          {{ suggestedWord }}
        </button>
        <span class="text-stone-500 font-medium">?</span>
      </div>
    </transition>
  </div>
</template>

<script>
export default {
  data() {
    return {
      query: "",
      suggestedWord: null,
      spellCheckTimer: null,

      // 🌟 ใส่ Mock Data ไว้เทส UI ก่อน (ถ้าอันนี้เด้ง ค่อยเปลี่ยนไปต่อ API)
      typoDictionary: {
        spic: "spicy",
        chiken: "chicken",
        piza: "pizza",
      },
    };
  },
  // 🌟 ใช้ Watch จับตาดูช่อง Search (ชัวร์กว่า 100%)
  watch: {
    query(newVal) {
      // 1. เคลียร์ของเก่าทิ้งทุกครั้งที่ขยับนิ้วพิมพ์
      clearTimeout(this.spellCheckTimer);
      this.suggestedWord = null;

      // Handle null or undefined values
      if (!newVal) return;

      const currentText = newVal.trim().toLowerCase();

      // ถ้าไม่ได้พิมพ์ หรือพิมพ์สั้นไป ยังไม่ต้องเช็ค
      if (!currentText || currentText.length < 2) return;

      // 2. รอ 500ms (ครึ่งวินาที) ให้พิมพ์เสร็จก่อนค่อยเด้ง
      this.spellCheckTimer = setTimeout(() => {
        // เช็คว่าคำที่พิมพ์ ตรงกับคีย์ใน Dictionary ไหม
        if (this.typoDictionary[currentText]) {
          this.suggestedWord = this.typoDictionary[currentText];
          console.log("เจอคำผิด! แนะนำคำว่า:", this.suggestedWord); // เช็คใน Console ได้เลย
        }
      }, 500);
    },
  },
  methods: {
    applyCorrection() {
      this.query = this.suggestedWord; // แทนที่คำ
      this.suggestedWord = null; // ปิดกล่อง
      this.submitSearch(); // ค้นหาทันที
    },
    submitSearch() {
      this.suggestedWord = null;
      if (this.query && this.query.trim()) {
        this.$emit("do-search", this.query);
      }
    },
  },
};
</script>
<style scoped>
/* 🌟 แอนิเมชันให้ Popup เลื่อนลงมาแบบนุ่มนวล */
.fade-slide-down-enter-active,
.fade-slide-down-leave-active {
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}
.fade-slide-down-enter-from,
.fade-slide-down-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
