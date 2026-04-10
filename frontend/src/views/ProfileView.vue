<template>
  <div class="min-h-screen bg-kälm-crema">
    <!-- Navbar superior -->
    <nav class="navbar-style mx-auto mt-6 px-8 py-4 flex justify-between items-center max-w-6xl">
      <router-link to="/home" class="logo-text text-4xl">KÄLM</router-link>
      <div class="flex items-center gap-8 text-lg">
        <router-link to="/home" class="hover:text-kälm-light">Inicio</router-link>
        <router-link to="/blogs" class="hover:text-kälm-light">Blog</router-link>
        <router-link to="/routine" class="hover:text-kälm-light">Rutinas</router-link>
        <router-link to="/premium" v-if="!auth.isPremium" class="text-kälm-light font-bold">Hazte Premium</router-link>
        <button @click="logout" class="hover:text-red-600">Cerrar sesión</button>
      </div>
    </nav>

    <div class="max-w-4xl mx-auto px-6 py-12">
      <!-- Header del perfil -->
      <div class="glass rounded-3xl p-10 mb-10">
        <div class="flex flex-col md:flex-row items-center gap-8">
          <div class="w-32 h-32 bg-kälm-lighter rounded-2xl flex items-center justify-center text-6xl">
            👤
          </div>
          <div class="flex-1">
            <h1 class="text-5xl font-bold text-kälm-dark">{{ user.name }}</h1>
            <p class="text-xl text-kälm-text mt-2">{{ user.email }}</p>
            
            <div class="flex items-center gap-4 mt-6">
              <span 
                class="px-6 py-2 rounded-full text-sm font-semibold"
                :class="{
                  'bg-green-100 text-green-700': auth.isPremium,
                  'bg-gray-100 text-gray-600': !auth.isPremium && user.role === 'free',
                  'bg-purple-100 text-purple-700': user.role === 'admin'
                }"
              >
                {{ auth.isPremium ? 'Premium' : user.role === 'admin' ? 'Administrador' : 'Gratuito' }}
              </span>
              
              <span v-if="auth.isPremium" class="text-kälm-light text-sm">
                Suscripción activa hasta {{ user.subscription?.expiresAt ? new Date(user.subscription.expiresAt).toLocaleDateString() : 'Indefinida' }}
              </span>
            </div>
          </div>

          <div class="flex flex-col gap-3">
            <router-link 
              to="/profile/edit" 
              class="btn btn-outline btn-sm w-full"
            >
              Editar perfil
            </router-link>
            <button 
              @click="deleteAccount"
              class="btn btn-error btn-sm w-full text-white"
            >
              Eliminar cuenta
            </button>
          </div>
        </div>
      </div>

      <!-- Secciones del perfil -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        <!-- Mis resultados -->
        <div class="glass rounded-3xl p-8">
          <h2 class="text-3xl font-semibold mb-6 flex items-center gap-3">
            📊 Mis Resultados
          </h2>
          <router-link 
            to="/profile/results" 
            class="btn btn-primary w-full py-4 text-lg"
          >
            Ver todos mis tests y resultados
          </router-link>
        </div>

        <!-- Mis favoritos -->
        <div class="glass rounded-3xl p-8">
          <h2 class="text-3xl font-semibold mb-6 flex items-center gap-3">
            ❤️ Mis Favoritos
          </h2>
          <router-link 
            to="/productos/mis-favoritos" 
            class="btn btn-primary w-full py-4 text-lg"
          >
            Ver productos favoritos
          </router-link>
        </div>

        <!-- Mis Rutinas -->
        <div class="glass rounded-3xl p-8 md:col-span-2">
          <h2 class="text-3xl font-semibold mb-6">🧴 Mis Rutinas</h2>
          <router-link 
            to="/routine" 
            class="btn btn-primary w-full py-4 text-lg"
          >
            Gestionar mis rutinas
          </router-link>
        </div>

      </div>

      <!-- Información adicional según rol -->
      <div v-if="auth.isAdmin" class="mt-12 glass rounded-3xl p-10 text-center">
        <h2 class="text-3xl font-bold text-purple-700 mb-4">🔧 Acceso de Administrador</h2>
        <router-link to="/admin" class="btn btn-secondary text-lg px-12 py-4">
          Ir al Panel de Administración
        </router-link>
      </div>

      <div v-else-if="auth.isPremium" class="mt-12 glass rounded-3xl p-10 text-center">
        <h2 class="text-3xl font-bold text-kälm-light mb-4">✨ Eres usuario Premium</h2>
        <p class="text-lg">Gracias por apoyar KÄLM. Tienes acceso completo a todos los blogs y funciones exclusivas.</p>
      </div>

    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';
import axios from 'axios';

const auth = useAuthStore();
const router = useRouter();
const user = ref({ name: '', email: '', subscription: {} });

onMounted(async () => {
  if (!auth.isLoggedIn) {
    router.push('/login');
    return;
  }
  
  try {
    const response = await axios.get('/profile');
    user.value = response.data;
  } catch (error) {
    console.error('Error al cargar perfil:', error);
    auth.logout();
    router.push('/login');
  }
});

const logout = () => {
  auth.logout();
  router.push('/');
};

const deleteAccount = async () => {
  if (!confirm('¿Estás seguro de que deseas eliminar tu cuenta? Esta acción no se puede deshacer.')) return;
  
  try {
    await axios.delete('/profile/delete');
    auth.logout();
    router.push('/');
    alert('Cuenta eliminada correctamente');
  } catch (error) {
    alert('Error al eliminar la cuenta');
  }
};
</script>

<style scoped>
.glass {
  background-color: color-mix(in srgb, var(--c-glass) 12%, transparent);
  backdrop-filter: blur(10px) saturate(1.8);
  box-shadow: 
    inset 0 0 0 1px color-mix(in srgb, var(--c-light) 10%, transparent),
    0 10px 30px -10px rgba(0, 0, 0, 0.2);
}
</style>