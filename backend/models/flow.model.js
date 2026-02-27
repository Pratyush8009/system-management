import mongoose from "mongoose";

const flowSchema = new mongoose.Schema({
  name: String,
  description: String,
  system_id: String,      // if flow belongs to system
  subsystem_id: String    // if flow belongs to subsystem
}, { timestamps: true });

export default mongoose.model("Flow", flowSchema);
