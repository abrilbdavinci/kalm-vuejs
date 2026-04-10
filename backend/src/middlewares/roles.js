// middlewares/roles.js
const checkRole = (roles) => (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
        return res.status(403).json({ message: 'Acceso denegado. Permisos insuficientes.' });
    }
    next();
};

// Uso en rutas:
// router.get('/admin/users', auth, checkRole(['admin']), userController.index);
// router.get('/blogs/:id', auth, checkRole(['premium', 'admin']), blogController.show);