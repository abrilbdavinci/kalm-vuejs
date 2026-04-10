export const show = (req, res) => {
  res.json({ message: 'Página de suscripción premium' });
};

export const process = (req, res) => {
  res.json({ message: 'Procesando pago' });
};

export const checkout = (req, res) => {
  res.json({ message: 'Checkout de suscripción' });
};

export const mercadoPago = (req, res) => {
  res.json({ message: 'Redirección a MercadoPago' });
};

export const success = (req, res) => {
  res.json({ message: 'Pago exitoso' });
};

export const error = (req, res) => {
  res.json({ message: 'Error en el pago' });
};