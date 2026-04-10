import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  brand: { type: mongoose.Schema.Types.ObjectId, ref: 'Brand' },
  type: String,
  category: String,
  description: String,
  image: String,
  price: Number,
  // ... agrega más campos según necesites
}, { timestamps: true });

export default mongoose.model('Product', productSchema);