<template>
  <div class="min-h-screen bg-kälm-crema p-8">
    <div v-if="product" class="max-w-5xl mx-auto grid md:grid-cols-2 gap-12">
      <img :src="product.image" class="rounded-3xl" />
      <div>
        <h1 class="text-5xl font-bold">{{ product.name }}</h1>
        <p class="text-3xl text-kälm-light mt-4">${{ product.price }}</p>
        
        <button @click="toggleFavorite" class="btn btn-primary mt-8 w-full py-6 text-xl">
          {{ isFavorite ? '❤️ Quitar de favoritos' : '❤️ Agregar a favoritos' }}
        </button>

        <div class="mt-12">
          <h3 class="text-2xl mb-6">Reseñas</h3>
          <button @click="createReview" class="btn btn-outline">Escribir reseña</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { useRoute } from 'vue-router';
import { useAuthStore } from '@/stores/auth';
import axios from 'axios';

const route = useRoute();
const auth = useAuthStore();
const product = ref(null);
const isFavorite = computed(() => auth.user?.favorites?.includes(route.params.product));

onMounted(async () => {
  const res = await axios.get(`/productos/${route.params.product}`);
  product.value = res.data;
});

const toggleFavorite = async () => {
  await axios.post(`/productos/${route.params.product}/toggle-favorito`);
};

const createReview = () => {
  // abre modal o redirige a reviews/create
  alert('Modal de reseña (implementar si necesitas)');
};
</script>