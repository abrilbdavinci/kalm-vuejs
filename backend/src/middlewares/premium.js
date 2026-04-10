export const premiumMiddleware = (req, res, next) => {
  if (req.user.role !== 'premium' && req.user.subscription?.status !== 'active') {
    return res.status(403).json({ 
      message: 'Contenido exclusivo para usuarios Premium. Suscríbete para acceder.' 
    });
  }
  next();
};