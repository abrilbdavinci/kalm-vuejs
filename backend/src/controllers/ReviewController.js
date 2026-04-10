import Review from '../models/Review.js';

export const create = (req, res) => {
  res.json({ message: 'Formulario crear review' });
};

export const store = async (req, res) => {
  const review = await Review.create({ ...req.body, user: req.user.id, product: req.params.product });
  res.status(201).json(review);
};

export const show = async (req, res) => {
  const review = await Review.findOne({ product: req.params.product, user: req.user.id });
  res.json(review);
};

export const destroy = async (req, res) => {
  await Review.findByIdAndDelete(req.params.review);
  res.json({ message: 'Review eliminada' });
};