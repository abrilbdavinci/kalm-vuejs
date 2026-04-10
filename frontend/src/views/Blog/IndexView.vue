<template>
  <div class="min-h-screen bg-kälm-crema p-8">
    <div class="max-w-6xl mx-auto">
      <h1 class="text-5xl font-bold mb-10">Blog KÄLM</h1>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div v-for="blog in blogs" :key="blog._id" class="glass rounded-3xl overflow-hidden cursor-pointer" @click="goToBlog(blog)">
          <img :src="blog.image" class="w-full h-56 object-cover" />
          <div class="p-6">
            <h3 class="text-2xl font-semibold">{{ blog.title }}</h3>
            <p class="line-clamp-3 mt-3">{{ blog.description }}</p>
            <span v-if="blog.is_premium" class="badge badge-primary mt-4">PREMIUM</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import axios from 'axios';

const router = useRouter();
const blogs = ref([]);

onMounted(async () => {
  const res = await axios.get('/blogs');
  blogs.value = res.data;
});

const goToBlog = (blog) => {
  router.push(`/blogs/${blog._id}`);
};
</script>