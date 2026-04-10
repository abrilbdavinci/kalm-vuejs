import Brand from '../models/Brand.js';

export const show = async (req, res) => {
  const brand = await Brand.findById(req.params.brand);
  res.json(brand);
};