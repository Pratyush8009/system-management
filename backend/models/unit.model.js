import mongoose from "mongoose";

const unitSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  description: {
    type: String,
  },
  user_id: {
    type: String,
    required: true
  },
  system_count: {
    type: Number,
    default: 0
  }
}, { timestamps: true });

export default mongoose.model("Unit", unitSchema);
