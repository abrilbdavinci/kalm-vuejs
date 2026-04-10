<template>
  <div class="min-h-screen bg-kälm-crema p-8">
    <div class="max-w-4xl mx-auto">
      <h1 class="text-5xl font-bold mb-8">Tests Disponibles</h1>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div @click="$router.push('/tests/piel-grasa')" class="glass p-8 rounded-3xl cursor-pointer hover:scale-105 transition">
          <h3 class="text-2xl">Piel Grasa / Acné</h3>
          <p class="mt-4">12 preguntas • 3 min</p>
        </div>
        <!-- Agrega más cards si quieres -->
      </div>
    </div>
  </div>
</template>