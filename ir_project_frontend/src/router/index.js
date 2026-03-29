import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../View/HomeView.vue';
import LoginPage from '../View/LoginPage.vue';
import RegisterPage from '../View/RegisterPage.vue';

const routes = [
  { path: '/', component: HomeView },
  { path: '/login', component: LoginPage },
  { path: '/register', component: RegisterPage }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;