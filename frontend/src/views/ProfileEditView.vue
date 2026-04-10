<template>
  <div class="min-h-screen bg-kälm-crema p-8">
    <div class="max-w-2xl mx-auto glass rounded-3xl p-10">
      <h1 class="text-4xl font-bold mb-8">Editar Perfil</h1>
      <form @submit.prevent="saveProfile" class="space-y-6">
        <div>
          <label class="block mb-2">Nombre</label>
          <input v-model="form.name" type="text" class="input input-bordered w-full" />
        </div>
        <div>
          <label class="block mb-2">Correo</label>
          <input v-model="form.email" type="email" class="input input-bordered w-full" />
        </div>
        <button type="submit" class="btn btn-primary w-full py-4">Guardar Cambios</button>
      </form>

      <div class="mt-12">
        <h2 class="text-2xl font-bold mb-4">Cambiar Contraseña</h2>
        <form @submit.prevent="changePassword" class="space-y-6">
          <input v-model="passwordForm.old" type="password" placeholder="Contraseña actual" class="input input-bordered w-full" />
          <input v-model="passwordForm.new" type="password" placeholder="Nueva contraseña" class="input input-bordered w-full" />
          <button type="submit" class="btn btn-primary w-full py-4">Actualizar Contraseña</button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';
import axios from 'axios';

const auth = useAuthStore();
const router = useRouter();
const form = ref({ name: '', email: '' });
const passwordForm = ref({ old: '', new: '' });

onMounted(async () => {
  const res = await axios.get('/profile');
  form.value = { name: res.data.name, email: res.data.email };
});

const saveProfile = async () => {
  await axios.patch('/profile', form.value);
  alert('Perfil actualizado');
};

const changePassword = async () => {
  await axios.patch('/profile/password', passwordForm.value);
  alert('Contraseña cambiada');
};
</script>