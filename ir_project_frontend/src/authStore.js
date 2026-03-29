import { reactive } from 'vue';
import axios from 'axios';

export const authStore = reactive({
  token: localStorage.getItem('token') || '',
  username: localStorage.getItem('username') || '',
  
  get isLoggedIn() {
    return !!this.token;
  },

  async login(username, password) {
    // FastAPI requires form data for its OAuth2 login
    const formData = new URLSearchParams();
    formData.append('username', username);
    formData.append('password', password);

    // Ensure this port matches your backend (5001)
    const response = await axios.post('http://127.0.0.1:5001/login', formData);
    
    // 🌟 THE FIX: FastAPI sends 'access_token', not 'token'
    this.token = response.data.access_token; 
    this.username = response.data.username;
    
    // Save to local storage so the user stays logged in after refreshing
    localStorage.setItem('token', this.token);
    localStorage.setItem('username', this.username);
  },

  logout() {
    this.token = '';
    this.username = '';
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    // Force a full page reload to clear any leftover state in memory
    window.location.reload(); 
  }
});