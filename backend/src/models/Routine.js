import mongoose from 'mongoose';

const routineSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: String,
  products: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Product' }],
  isRecommended: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model('Routine', routineSchema);