<template>
  <div class="header-bg min-h-screen flex items-center justify-center">
    <div class="glass max-w-2xl mx-auto p-16 rounded-3xl text-center">
      <h1 class="logo-text text-7xl mb-6">KÄLM Premium</h1>
      <p class="text-3xl mb-12">Accede a blogs exclusivos, rutinas avanzadas y más.</p>
      
      <div class="text-6xl font-bold mb-8">$9.99 <span class="text-2xl">/mes</span></div>
      
      <button @click="goToCheckout" class="btn btn-primary btn-lg w-full py-8 text-2xl">Suscribirme ahora</button>
      
      <div class="mt-12 text-sm opacity-70">
        Pago seguro con MercadoPago • Cancela cuando quieras
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router';
const router = useRouter();
const goToCheckout = () => router.push('/premium/checkout');
</script>