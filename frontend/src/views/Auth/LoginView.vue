<template>
  <div class="min-h-screen flex items-center justify-center bg-kälm-crema">
    <div class="glass p-10 rounded-3xl w-full max-w-md">
      <h2 class="text-4xl font-bold text-center mb-8">Iniciar sesión</h2>
      <form @submit.prevent="handleLogin">
        <input v-model="email" type="email" placeholder="Correo" class="input input-bordered w-full mb-4" />
        <input v-model="password" type="password" placeholder="Contraseña" class="input input-bordered w-full mb-6" />
        <button type="submit" class="btn btn-primary w-full">Entrar</button>
      </form>
      <p class="text-center mt-6">¿No tienes cuenta? <router-link to="/register" class="text-kälm-light">Regístrate</router-link></p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

const email = ref('');
const password = ref('');
const router = useRouter();
const auth = useAuthStore();

const handleLogin = async () => {
  await auth.login({ email: email.value, password: password.value });
  router.push('/home');
};
</script>