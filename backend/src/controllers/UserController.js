import User from '../models/User.js';

export const index = async (req, res) => {
  const users = await User.find().select('-password');
  res.json(users);
};

export const view = async (req, res) => {
  const user = await User.findById(req.params.user).select('-password');
  res.json(user);
};

export const adminEdit = async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true }).select('-password');
  res.json(user);
};

export const adminUpdate = async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true }).select('-password');
  res.json(user);
};

export const adminDestroy = async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: 'Usuario eliminado' });
};