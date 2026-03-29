<template>
  <!-- แอนิเมชันสำหรับเปิด/ปิด Modal -->
  <transition name="fade">
    <div
      v-if="isOpen"
      class="fixed inset-0 bg-stone-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      @click.self="$emit('close')"
    >
      <transition name="pop-in">
        <div
          class="bg-[#FDFBF7] rounded-[2rem] max-w-6xl w-full max-h-[90vh] flex flex-col shadow-2xl relative overflow-hidden"
        >
          <!-- ปุ่มปิด Modal -->
          <button
            @click="$emit('close')"
            class="absolute top-6 right-6 z-20 bg-white/50 w-10 h-10 rounded-full flex items-center justify-center text-2xl border border-stone-200 hover:bg-white transition-colors"
          >
            &times;
          </button>

          <!-- ส่วนหัวของ Modal -->
          <div
            class="pl-10 pr-24 py-8 border-b border-stone-200 bg-white sticky top-0 z-10"
          >
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-4">
                <button
                  v-if="currentView === 'recipes'"
                  @click="currentView = 'folders'"
                  class="bg-stone-100 hover:bg-stone-200 p-2 rounded-lg transition-colors flex items-center gap-2 font-bold text-stone-600"
                >
                  ⬅️ BACK
                </button>
                <h2 class="text-3xl font-serif font-black text-stone-800">
                  {{
                    currentView === "folders"
                      ? "🔖 My Folders"
                      : `📂 ${selectedFolderName}`
                  }}
                </h2>
              </div>

              <!-- ปุ่มสร้างโฟลเดอร์ใหม่ -->
              <button
                v-if="currentView === 'folders'"
                @click="createNewFolder"
                class="bg-stone-800 text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-black transition-all shadow-md active:scale-95"
              >
                + New Folder
              </button>
            </div>
          </div>

          <!-- ส่วนเนื้อหา (รายการโฟลเดอร์ หรือ รายการอาหาร) -->
          <div class="p-10 overflow-y-auto flex-grow">
            <!-- มุมมอง 1: รายการโฟลเดอร์ทั้งหมด -->
            <div
              v-if="currentView === 'folders'"
              class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
            >
              <div
                v-for="folder in folders"
                :key="folder.id"
                class="relative group"
              >
                <!-- 🌟 ปรับปรุงปุ่มจัดการโฟลเดอร์ให้ไม่ทับซ้อนกัน -->
                <div
                  class="absolute top-4 right-4 z-20 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-all duration-300"
                >
                  <button
                    @click.stop="renameFolder(folder)"
                    class="bg-white/90 backdrop-blur text-stone-700 w-8 h-8 rounded-full shadow-md hover:bg-stone-800 hover:text-white flex items-center justify-center transition-all border border-stone-100"
                    title="Rename Folder"
                  >
                    ✏️
                  </button>
                  <button
                    @click.stop="confirmDeleteFolder(folder)"
                    class="bg-rose-50/90 backdrop-blur text-rose-500 w-8 h-8 rounded-full shadow-md hover:bg-rose-500 hover:text-white flex items-center justify-center transition-all border border-rose-100"
                    title="Delete Folder"
                  >
                    &times;
                  </button>
                </div>

                <!-- การ์ดโฟลเดอร์ -->
                <div
                  @click="viewRecipesInFolder(folder)"
                  class="bg-white p-8 rounded-[2.5rem] border-2 border-stone-100 shadow-sm hover:border-[#C05A3A] hover:-translate-y-1 transition-all cursor-pointer flex flex-col items-center text-center overflow-hidden"
                >
                  <span
                    class="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300"
                    >📂</span
                  >
                  <h3
                    class="font-black text-stone-800 text-xl truncate w-full px-2"
                  >
                    {{ folder.name }}
                  </h3>
                  <p
                    class="text-stone-400 text-[10px] font-bold uppercase tracking-widest mt-2"
                  >
                    View Recipes
                  </p>
                </div>
              </div>

              <!-- เมื่อไม่มีโฟลเดอร์ -->
              <div
                v-if="folders.length === 0"
                class="col-span-full text-center py-20 text-stone-400 font-bold"
              >
                No folders found. Click "+ New Folder" to start!
              </div>
            </div>

            <!-- มุมมอง 2: รายการอาหารในโฟลเดอร์ -->
            <div v-else>
              <div
                v-if="loadingRecipes"
                class="text-center py-20 text-stone-400 animate-pulse text-xl"
              >
                🥘 Preparing your recipes...
              </div>

              <div
                v-else-if="filteredBookmarks.length === 0"
                class="text-center py-20 text-stone-400"
              >
                <span class="text-6xl block mb-4">🍽️</span>
                <p class="text-xl font-bold text-stone-600">
                  This folder is empty
                </p>
                <p class="text-sm text-stone-400">
                  Save recipes to this folder to see them here.
                </p>
              </div>

              <div
                v-else
                class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
              >
                <div
                  v-for="bm in filteredBookmarks"
                  :key="bm.id"
                  class="relative group"
                >
                  <!-- ปุ่มลบบุ๊กมาร์ก -->
                  <button
                    @click="confirmDeleteBookmark(bm)"
                    class="absolute top-3 right-3 z-10 bg-white/90 backdrop-blur shadow-md text-rose-500 w-8 h-8 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:bg-rose-500 hover:text-white"
                  >
                    &times;
                  </button>
                  <RecipeCard :item="bm" @open-review="handleOpenRecipe" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </transition>
    </div>
  </transition>
</template>

<script setup>
import { ref, watch } from "vue";
import axios from "axios";
import { authStore } from "../authStore";
import RecipeCard from "./RecipeCard.vue";

// Props & Emits
const props = defineProps({
  isOpen: Boolean,
});
const emit = defineEmits(["close"]);

// สถานะภายใน
const currentView = ref("folders");
const folders = ref([]);
const filteredBookmarks = ref([]);
const selectedFolderName = ref("");
const loadingRecipes = ref(false);

// ดึงข้อมูลโฟลเดอร์
const fetchFolders = async () => {
  try {
    const res = await axios.get("http://127.0.0.1:5001/folders", {
      headers: { Authorization: `Bearer ${authStore.token}` },
    });
    folders.value = res.data;
  } catch (err) {
    console.error("Fetch folders failed:", err);
  }
};

/**
 * 🌟 ฟังก์ชัน Rename โฟลเดอร์
 * หากยังพบ Error: ให้ตรวจสอบว่าใน main.py ได้เพิ่ม Route @app.put("/folders/{folder_id}") แล้วหรือยัง
 */
const renameFolder = async (folder) => {
  const newName = prompt("Enter new folder name:", folder.name);
  if (!newName || newName.trim() === "" || newName === folder.name) return;

  try {
    // ส่ง Request ไปที่ Port 5001 ตามโครงสร้าง FastAPI
    await axios.put(
      `http://127.0.0.1:5001/folders/${folder.id}?name=${encodeURIComponent(newName)}`,
      null,
      { headers: { Authorization: `Bearer ${authStore.token}` } },
    );

    console.log("Rename successful!");
    await fetchFolders(); // อัปเดตลิสต์โฟลเดอร์ทันที
  } catch (err) {
    console.error("Rename API failed:", err);

    // แสดง Error รายละเอียดใน Console (F12) เพื่อการ Debug
    if (err.response && err.response.status === 404) {
      alert("Error: Backend route not found. Did you update main.py?");
    } else {
      alert(
        "Could not rename folder. Please check if your backend is running on Port 5001.",
      );
    }
  }
};

// สร้างโฟลเดอร์ใหม่
const createNewFolder = async () => {
  const name = prompt("Enter new folder name:");
  if (!name || name.trim() === "") return;
  try {
    await axios.post(
      `http://127.0.0.1:5001/folders?name=${encodeURIComponent(name)}`,
      null,
      { headers: { Authorization: `Bearer ${authStore.token}` } },
    );
    await fetchFolders();
  } catch (err) {
    alert("Error creating folder");
  }
};

// ลบโฟลเดอร์
const confirmDeleteFolder = async (folder) => {
  if (confirm(`Delete folder "${folder.name}" and all its contents?`)) {
    try {
      await axios.delete(`http://127.0.0.1:5001/folders/${folder.id}`, {
        headers: { Authorization: `Bearer ${authStore.token}` },
      });
      folders.value = folders.value.filter((f) => f.id !== folder.id);
    } catch (err) {
      alert("Error deleting folder");
    }
  }
};

// ดูรายการอาหารในโฟลเดอร์
const viewRecipesInFolder = async (folder) => {
  selectedFolderName.value = folder.name;
  loadingRecipes.value = true;
  currentView.value = "recipes";
  try {
    const res = await axios.get("http://127.0.0.1:5001/bookmarks", {
      headers: { Authorization: `Bearer ${authStore.token}` },
    });
    const folderData = res.data.filter((b) => b.folder_id === folder.id);
    const sortedData = folderData.sort((a, b) => b.rating - a.rating);
    filteredBookmarks.value = sortedData.map((b) => ({
      id: b.id,
      recipe_id: b.recipe_id,
      title: b.recipe_title,
      image_url: b.recipe_image,
      rating: b.rating,
      category: folder.name,
      minutes: "-",
    }));
  } catch (err) {
    console.error("Fetch bookmarks failed:", err);
  } finally {
    loadingRecipes.value = false;
  }
};

// ลบบุ๊กมาร์ก
const confirmDeleteBookmark = async (bookmark) => {
  if (confirm(`Remove "${bookmark.title}" from this folder?`)) {
    try {
      await axios.delete(`http://127.0.0.1:5001/bookmarks/${bookmark.id}`, {
        headers: { Authorization: `Bearer ${authStore.token}` },
      });
      filteredBookmarks.value = filteredBookmarks.value.filter(
        (b) => b.id !== bookmark.id,
      );
    } catch (err) {
      alert("Failed to remove bookmark");
    }
  }
};

const handleOpenRecipe = (recipe) => {
  alert(`Opening details for: ${recipe.title}`);
};

// รีโหลดข้อมูลเมื่อเปิด Modal
watch(
  () => props.isOpen,
  (newVal) => {
    if (newVal) {
      currentView.value = "folders";
      fetchFolders();
    }
  },
);
</script>

<style scoped>
/* เพิ่มความลื่นไหลตอนแสดงปุ่มจัดการ */
.group:hover .group-hover\:opacity-100 {
  opacity: 1;
}
</style>
