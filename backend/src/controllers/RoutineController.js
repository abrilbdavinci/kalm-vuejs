import Routine from '../models/Routine.js';

export const index = async (req, res) => {
  const routines = await Routine.find({ user: req.user.id }).populate('products');
  res.json(routines);
};

export const create = (req, res) => {
  res.json({ message: 'Formulario crear rutina' });
};

export const store = async (req, res) => {
  const routine = await Routine.create({ ...req.body, user: req.user.id });
  res.status(201).json(routine);
};

export const show = async (req, res) => {
  const routine = await Routine.findById(req.params.routine_id).populate('products');
  res.json(routine);
};

export const update = async (req, res) => {
  const routine = await Routine.findByIdAndUpdate(req.params.routine_id, req.body, { new: true });
  res.json(routine);
};

export const destroy = async (req, res) => {
  await Routine.findByIdAndDelete(req.params.routine);
  res.json({ message: 'Rutina eliminada' });
};