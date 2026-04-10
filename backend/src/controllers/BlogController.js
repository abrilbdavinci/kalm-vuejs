import Blog from '../models/Blog.js';

export const index = async (req, res) => {
  const blogs = await Blog.find();
  res.json(blogs);
};

export const show = async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  res.json(blog);
};

export const toggleLike = async (req, res) => {
  res.json({ message: 'Like toggled' });
};