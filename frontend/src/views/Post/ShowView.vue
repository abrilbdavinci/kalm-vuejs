<template>
  <div class="min-h-screen p-8">
    <div v-if="post" class="max-w-2xl mx-auto glass rounded-3xl p-10">
      <h1 class="text-3xl">{{ post.content }}</h1>
      <button @click="likePost" class="btn btn-outline mt-8">❤️ Like</button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import axios from 'axios';

const route = useRoute();
const post = ref(null);

onMounted(async () => {
  const res = await axios.get(`/posts/${route.params.post}`);
  post.value = res.data;
});

const likePost = () => axios.post(`/posts/${route.params.post}/like`);
</script>