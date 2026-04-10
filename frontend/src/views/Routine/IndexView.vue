<template>
  <div class="min-h-screen bg-kälm-crema p-8">
    <h1 class="text-5xl font-bold mb-10">Mis Rutinas</h1>
    <div v-for="r in routines" :key="r._id" class="glass rounded-3xl p-8 mb-6">
      <h3 class="text-3xl">{{ r.name }}</h3>
      <router-link :to="`/routine/${r._id}`" class="btn btn-primary mt-6">Ver Rutina</router-link>
    </div>
    <router-link to="/routine/create" class="btn btn-primary btn-lg">+ Nueva Rutina</router-link>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';

const routines = ref([]);

onMounted(async () => {
  const res = await axios.get('/routine');
  routines.value = res.data;
});
</script>