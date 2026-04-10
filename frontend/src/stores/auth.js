import { defineStore } from 'pinia';
import axios from 'axios';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    token: localStorage.getItem('token') || null
  }),

  getters: {
    isLoggedIn: (state) => !!state.token,
    isPremium: (state) => 
      state.user?.role === 'premium' || state.user?.subscription?.status === 'active',
    isAdmin: (state) => state.user?.role === 'admin'
  },

  actions: {
    async login(credentials) {
      const response = await axios.post('http://localhost:5000/api/login', credentials);
      this.token = response.data.token;
      this.user = response.data.user;
      localStorage.setItem('token', this.token);
      axios.defaults.headers.common['Authorization'] = `Bearer ${this.token}`;
    },

    async register(userData) {
      const response = await axios.post('http://localhost:5000/api/register', userData);
      this.token = response.data.token;
      this.user = response.data.user;
      localStorage.setItem('token', this.token);
      axios.defaults.headers.common['Authorization'] = `Bearer ${this.token}`;
    },

    logout() {
      this.token = null;
      this.user = null;
      localStorage.removeItem('token');
      delete axios.defaults.headers.common['Authorization'];
    },

    async loadUser() {
      if (!this.token) return;
      try {
        const response = await axios.get('http://localhost:5000/api/profile');
        this.user = response.data;
      } catch (error) {
        this.logout();
      }
    }
  }
});