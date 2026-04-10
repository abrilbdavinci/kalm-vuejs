import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '../stores/auth.js';

const routes = [
  // RUTAS PÚBLICAS
  { path: '/', name: 'auth.logreg', component: () => import('../views/Auth/LogOrRegView.vue') },
  { path: '/login', name: 'auth.login', component: () => import('../views/Auth/LoginView.vue') },
  { path: '/register', name: 'auth.register', component: () => import('../views/Auth/RegisterView.vue') },

  // Tests públicos
  { path: '/tests/intro', name: 'tests.intro', component: () => import('../views/Tests/IntroView.vue') },
  { path: '/tests', name: 'tests.index', component: () => import('../views/Tests/IndexView.vue') },
  { path: '/tests/:type', name: 'tests.show', component: () => import('../views/Tests/ShowView.vue') },

  // RUTAS PROTEGIDAS
  { 
    path: '/home', 
    name: 'home', 
    component: () => import('../views/HomeView.vue'), 
    meta: { requiresAuth: true } 
  },
  { 
    path: '/profile', 
    name: 'profile.show', 
    component: () => import('../views/ProfileView.vue'), 
    meta: { requiresAuth: true } 
  },
  { 
    path: '/profile/edit', 
    name: 'profile.edit', 
    component: () => import('../views/ProfileEditView.vue'), 
    meta: { requiresAuth: true } 
  },
  { 
    path: '/profile/results', 
    name: 'profile.results', 
    component: () => import('../views/ProfileResultsView.vue'), 
    meta: { requiresAuth: true } 
  },

  // Brands
  { 
    path: '/brands/:brand', 
    name: 'brands.show', 
    component: () => import('../views/BrandShowView.vue'), 
    meta: { requiresAuth: true } 
  },

  // Blogs
  { 
    path: '/blogs', 
    name: 'blog.index', 
    component: () => import('../views/Blog/IndexView.vue'), 
    meta: { requiresAuth: true } 
  },
  { 
    path: '/blogs/:id', 
    name: 'blog.show', 
    component: () => import('../views/Blog/ShowView.vue'), 
    meta: { requiresAuth: true, requiresPremium: true } 
  },

  // Productos
  { 
    path: '/productos/:product', 
    name: 'products.show', 
    component: () => import('../views/Product/ShowView.vue'), 
    meta: { requiresAuth: true } 
  },
  { 
    path: '/productos/mis-favoritos', 
    name: 'favorites', 
    component: () => import('../views/Product/FavoritesView.vue'), 
    meta: { requiresAuth: true } 
  },

  // Suscripción
  { 
    path: '/premium', 
    name: 'subscription.show', 
    component: () => import('../views/SubscriptionView.vue'), 
    meta: { requiresAuth: true } 
  },
  { 
    path: '/premium/checkout', 
    name: 'subscription.checkout', 
    component: () => import('../views/SubscriptionCheckoutView.vue'), 
    meta: { requiresAuth: true } 
  },

  // Posts
  { 
    path: '/posts/create', 
    name: 'posts.create', 
    component: () => import('../views/Post/CreateView.vue'), 
    meta: { requiresAuth: true } 
  },
  { 
    path: '/posts/:post', 
    name: 'posts.show', 
    component: () => import('../views/Post/ShowView.vue'), 
    meta: { requiresAuth: true } 
  },

  // Routines
  { 
    path: '/routine', 
    name: 'routines.index', 
    component: () => import('../views/Routine/IndexView.vue'), 
    meta: { requiresAuth: true } 
  },
  { 
    path: '/routine/create', 
    name: 'routines.create', 
    component: () => import('../views/Routine/CreateView.vue'), 
    meta: { requiresAuth: true } 
  },
  { 
    path: '/routine/:routine_id', 
    name: 'routines.show', 
    component: () => import('../views/Routine/ShowView.vue'), 
    meta: { requiresAuth: true } 
  },

  // ADMIN
  { 
    path: '/admin', 
    name: 'admin.home', 
    component: () => import('../views/Admin/DashboardView.vue'), 
    meta: { requiresAuth: true, requiresAdmin: true } 
  },
  { 
    path: '/admin/users', 
    name: 'admin.users.index', 
    component: () => import('../views/Admin/UsersView.vue'), 
    meta: { requiresAuth: true, requiresAdmin: true } 
  },
  { 
    path: '/admin/products', 
    name: 'admin.products.index', 
    component: () => import('../views/Admin/ProductsView.vue'), 
    meta: { requiresAuth: true, requiresAdmin: true } 
  },
  { 
    path: '/admin/blogs', 
    name: 'admin.blog.index', 
    component: () => import('../views/Admin/BlogsView.vue'), 
    meta: { requiresAuth: true, requiresAdmin: true } 
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

router.beforeEach((to, from, next) => {
  const auth = useAuthStore();

  if (to.meta.requiresAuth && !auth.isLoggedIn) {
    next({ name: 'auth.login' });
  } 
  else if (to.meta.requiresPremium && !auth.isPremium) {
    next({ name: 'subscription.show' });
  } 
  else if (to.meta.requiresAdmin && !auth.isAdmin) {
    next({ name: 'home' });
  } 
  else {
    next();
  }
});

export default router;