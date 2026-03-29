import { createApp } from 'vue';
import App from './App.vue';
import router from './router'; // มันจะไปดึง index.js มาเองอัตโนมัติ
import './style.css';

const app = createApp(App);
app.use(router); // 🌟 ต้องมีบรรทัดนี้!
app.mount('#app');