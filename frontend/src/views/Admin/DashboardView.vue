<template>
  <div class="min-h-screen bg-kälm-crema p-8">
    <h1 class="text-5xl font-bold mb-12">Panel de Administración</h1>
    <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
      <router-link to="/admin/users" class="glass rounded-3xl p-10 text-center">Usuarios</router-link>
      <router-link to="/admin/products" class="glass rounded-3xl p-10 text-center">Productos</router-link>
      <router-link to="/admin/blogs" class="glass rounded-3xl p-10 text-center">Blogs</router-link>
    </div>
  </div>
</template>