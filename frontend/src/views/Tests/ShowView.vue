<template>
  <div class="min-h-screen bg-white p-8">
    <div class="max-w-2xl mx-auto">
      <h1 class="text-4xl font-bold mb-8">Test: {{ $route.params.type }}</h1>
      <p class="text-xl mb-8">Formulario del test en desarrollo. Guarda resultado cuando termines.</p>
      <button @click="submitTest" class="btn btn-primary w-full py-4 text-lg">Enviar Test y Ver Resultados</button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router';
const router = useRouter();
const submitTest = () => router.push('/tests/result');
</script>