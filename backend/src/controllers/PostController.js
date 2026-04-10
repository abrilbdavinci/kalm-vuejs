import Post from '../models/Post.js';

export const create = (req, res) => {
  res.json({ message: 'Formulario crear post' });
};

export const store = async (req, res) => {
  const post = await Post.create({ ...req.body, user: req.user.id });
  res.status(201).json(post);
};

export const show = async (req, res) => {
  const post = await Post.findById(req.params.post).populate('user');
  res.json(post);
};

export const like = async (req, res) => {
  res.json({ message: 'Like en post' });
};

export const save = async (req, res) => {
  res.json({ message: 'Post guardado' });
};

export const destroy = async (req, res) => {
  await Post.findByIdAndDelete(req.params.post);
  res.json({ message: 'Post eliminado' });
};