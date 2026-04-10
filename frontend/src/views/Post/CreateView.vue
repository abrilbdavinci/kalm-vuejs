<template>
  <div class="min-h-screen bg-kälm-crema p-8">
    <div class="max-w-2xl mx-auto glass rounded-3xl p-12">
      <h1 class="text-4xl font-bold mb-8">Crear Post</h1>
      <textarea v-model="content" rows="8" class="textarea textarea-bordered w-full" placeholder="¿Qué quieres compartir?"></textarea>
      <button @click="createPost" class="btn btn-primary mt-8 w-full py-6">Publicar</button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import axios from 'axios';

const content = ref('');
const router = useRouter();

const createPost = async () => {
  await axios.post('/posts', { content: content.value });
  router.push('/home');
};
</script>