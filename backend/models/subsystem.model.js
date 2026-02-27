// models/Subsystem.js
import mongoose from "mongoose";

const subsystemSchema = new mongoose.Schema({
  subsystem_name: {
    type: String,
    required: true
  },
  system_id: {
    type: String,
    required: true
  },
  description: {
    type: String,
    default: ""
  },
  is_configured: {
    type: Boolean,
    default: false
  },
  flowcount: {
    type: Number,
    default: 0
  },
  is_top: {
    type: Boolean,
    default: false
  },
  is_bottom: {
    type: Boolean,
    default: false
  },
  position: {
    x: {
      type: Number,
      default: 300
    },
    y: {
      type: Number,
      default: 150
    }
  },
  source: {
    type: Boolean,
    default: false
  },
  target: {
    type: Boolean,
    default: false
  }
}, { timestamps: true });

export default mongoose.model("Subsystem", subsystemSchema);