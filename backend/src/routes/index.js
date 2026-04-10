import express from 'express';
import { authMiddleware } from '../middlewares/auth.js';
import { premiumMiddleware } from '../middlewares/premium.js';
import { adminMiddleware } from '../middlewares/admin.js';

const router = express.Router();

// RUTAS PÚBLICAS
router.get('/', (req, res) => res.json({ message: 'API KÄLM funcionando' }));

router.post('/login', (req, res) => res.json({ message: 'login route' }));
router.post('/register', (req, res) => res.json({ message: 'register route' }));

// Tests públicos
router.get('/tests/intro', (req, res) => res.json({ message: 'tests intro' }));
router.get('/tests', (req, res) => res.json({ message: 'tests index' }));
router.post('/tests/submit', (req, res) => res.json({ message: 'tests submit' }));
router.get('/tests/:type', (req, res) => res.json({ message: 'test show' }));

// RUTAS PROTEGIDAS
router.use(authMiddleware);

router.post('/cerrar-sesion', (req, res) => res.json({ message: 'logout' }));

// Perfil
router.get('/profile', (req, res) => res.json({ message: 'profile show' }));
router.get('/profile/edit', (req, res) => res.json({ message: 'profile edit' }));
router.patch('/profile', (req, res) => res.json({ message: 'profile update' }));
router.get('/profile/results', (req, res) => res.json({ message: 'profile results' }));

// Home
router.get('/home', (req, res) => res.json({ message: 'home' }));

// Brands
router.get('/brands/:brand', (req, res) => res.json({ message: 'brand show' }));

// Blogs
router.get('/blogs', (req, res) => res.json({ message: 'blog index' }));
router.get('/blogs/search', (req, res) => res.json({ message: 'blog search' }));
router.get('/blogs/:id', premiumMiddleware, (req, res) => res.json({ message: 'blog show' }));
router.post('/blogs/:id/like', (req, res) => res.json({ message: 'blog like' }));

// Productos
router.get('/productos/buscar', (req, res) => res.json({ message: 'products search' }));
router.get('/productos/mis-favoritos', (req, res) => res.json({ message: 'favorites' }));
router.get('/productos/type/:tipo', (req, res) => res.json({ message: 'products by type' }));
router.get('/productos/categorias/:category', (req, res) => res.json({ message: 'products by category' }));
router.get('/productos/:product', (req, res) => res.json({ message: 'product show' }));
router.post('/productos/:product/toggle-favorito', (req, res) => res.json({ message: 'toggle favorito' }));

// Suscripción
router.get('/premium', (req, res) => res.json({ message: 'subscription show' }));
router.post('/premium/process', (req, res) => res.json({ message: 'payment process' }));
router.get('/premium/checkout', (req, res) => res.json({ message: 'subscription checkout' }));
router.get('/premium/mercadopago', (req, res) => res.json({ message: 'mercadopago' }));
router.get('/premium/success', (req, res) => res.json({ message: 'payment success' }));
router.get('/premium/error', (req, res) => res.json({ message: 'payment error' }));

// Posts
router.post('/posts', (req, res) => res.json({ message: 'post store' }));
router.get('/posts/:post', (req, res) => res.json({ message: 'post show' }));
router.post('/posts/:post/like', (req, res) => res.json({ message: 'post like' }));
router.post('/posts/:post/save', (req, res) => res.json({ message: 'post save' }));
router.delete('/posts/:post', (req, res) => res.json({ message: 'post destroy' }));

// Routines
router.get('/routine', (req, res) => res.json({ message: 'routines index' }));
router.post('/routine', (req, res) => res.json({ message: 'routine store' }));
router.get('/routine/:routine_id', (req, res) => res.json({ message: 'routine show' }));
router.patch('/routine/:routine_id', (req, res) => res.json({ message: 'routine update' }));
router.delete('/routine/:routine', (req, res) => res.json({ message: 'routine destroy' }));

// ADMIN
router.use('/admin', adminMiddleware);

router.get('/admin', (req, res) => res.json({ message: 'admin home' }));
router.get('/admin/users', (req, res) => res.json({ message: 'admin users index' }));
router.get('/admin/users/:user', (req, res) => res.json({ message: 'admin user view' }));
router.get('/admin/products', (req, res) => res.json({ message: 'admin products index' }));
router.get('/admin/blogs', (req, res) => res.json({ message: 'admin blogs index' }));

export default router;