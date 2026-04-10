<template>
  <div class="header-bg min-h-screen flex flex-col">
    <div class="navbar-style mx-auto mt-8 px-8 py-4 flex justify-between items-center w-full max-w-6xl">
      <h1 class="logo-text text-4xl">KÄLM</h1>
      <div class="flex gap-6">
        <router-link to="/profile" class="text-lg">Perfil</router-link>
        <router-link to="/blogs" class="text-lg">Blog</router-link>
        <router-link to="/premium" class="text-lg">Premium</router-link>
        <button @click="logout" class="text-lg">Cerrar sesión</button>
      </div>
    </div>

    <div class="flex-1 flex items-center justify-center text-center px-6">
      <div>
        <h1 class="text-7xl text-white font-bold mb-6">Tu piel merece calma</h1>
        <p class="text-2xl text-white/90 max-w-lg mx-auto">Rutinas personalizadas, productos recomendados y consejos expertos.</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useAuthStore } from '@/stores/auth';
import { useRouter } from 'vue-router';

const auth = useAuthStore();
const router = useRouter();

const logout = () => {
  auth.logout();
  router.push('/');
};
</script>