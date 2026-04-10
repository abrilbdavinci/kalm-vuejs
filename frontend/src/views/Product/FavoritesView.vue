<template>
  <div class="min-h-screen bg-kälm-crema p-8">
    <h1 class="text-5xl font-bold mb-10">Mis Favoritos</h1>
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
      <div v-for="p in favorites" :key="p._id" class="glass rounded-3xl p-4 cursor-pointer" @click="$router.push(`/productos/${p._id}`)">
        <img :src="p.image" class="rounded-2xl mb-4" />
        <h4 class="font-semibold">{{ p.name }}</h4>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';

const favorites = ref([]);

onMounted(async () => {
  const res = await axios.get('/productos/mis-favoritos');
  favorites.value = res.data;
});
</script>