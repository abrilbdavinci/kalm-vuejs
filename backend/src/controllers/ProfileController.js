import User from '../models/User.js';

export const show = async (req, res) => {
  const user = await User.findById(req.user.id).select('-password');
  res.json(user);
};

export const update = async (req, res) => {
  const user = await User.findByIdAndUpdate(req.user.id, req.body, { new: true });
  res.json(user);
};

export const results = async (req, res) => {
  res.json({ message: 'Tus resultados' });
};