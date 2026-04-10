import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: {
      type: String,
      enum: ["free", "premium", "admin"],
      default: "free",
    },
    subscription: {
      status: {
        type: String,
        enum: ["none", "active", "expired"],
        default: "none",
      },
      expiresAt: Date,
      mercadopagoPaymentId: String,
    },
    favorites: [{ type: mongoose.Schema.Types.ObjectId, ref: "Product" }],
    results: [{ type: mongoose.Schema.Types.ObjectId, ref: "TestResult" }], // si usas tests
  },
  { timestamps: true },
);

export default mongoose.model("User", userSchema);
