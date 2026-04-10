<template>
  <div class="min-h-screen bg-white p-8">
    <div v-if="blog" class="max-w-4xl mx-auto">
      <img :src="blog.image" class="w-full rounded-3xl mb-10" />
      <h1 class="text-5xl font-bold">{{ blog.title }}</h1>
      <p class="text-kälm-text mt-4">{{ blog.author }} • {{ blog.credentials }}</p>
      
      <div class="prose mt-12 text-lg" v-html="blog.content"></div>

      <button @click="toggleLike" class="btn btn-outline mt-12">❤️ Me gusta ({{ blog.likes }})</button>
    </div>
    <div v-else class="text-center py-20 text-2xl">Cargando blog...</div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import axios from 'axios';

const route = useRoute();
const blog = ref(null);

onMounted(async () => {
  const res = await axios.get(`/blogs/${route.params.id}`);
  blog.value = res.data;
});

const toggleLike = () => axios.post(`/blogs/${route.params.id}/like`);
</script>