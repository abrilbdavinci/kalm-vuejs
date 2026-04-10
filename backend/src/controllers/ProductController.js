import Product from '../models/Product.js';
import User from '../models/User.js';

export const show = async (req, res) => {
  const product = await Product.findById(req.params.product);
  res.json(product);
};

export const toggleFavorito = async (req, res) => {
  const user = await User.findById(req.user.id);
  if (user.favorites.includes(req.params.product)) {
    user.favorites.pull(req.params.product);
  } else {
    user.favorites.push(req.params.product);
  }
  await user.save();
  res.json({ message: 'Favorito actualizado' });
};

export const favorites = async (req, res) => {
  const user = await User.findById(req.user.id).populate('favorites');
  res.json(user.favorites);
};