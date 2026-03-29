// src/authStore.js
import { reactive } from 'vue'; // 🌟 ห้ามเขียน import Vue from 'vue'

export const authStore = reactive({
  // 1. ดึงข้อมูลจากเครื่อง
  token: localStorage.getItem('token') || null,
  username: localStorage.getItem('username') || null,
  isLoggedIn: !!localStorage.getItem('token'),

  // 2. ฟังก์ชันเซฟ Login
  saveLogin(token, username) {
    this.token = token;
    this.username = username;
    this.isLoggedIn = true;
    localStorage.setItem('token', token);
    localStorage.setItem('username', username);
  },

  // 3. ฟังก์ชัน Logout
  logout() {
    this.token = null;
    this.username = null;
    this.isLoggedIn = false;
    localStorage.clear();
    window.location.href = '/'; 
  }
});