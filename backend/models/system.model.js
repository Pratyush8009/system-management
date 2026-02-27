import mongoose from "mongoose";

const systemSchema = new mongoose.Schema({
    name: String,
    description: String,
    version: {
        type: String,
        default: "v0"
    },
    status: {
        type: String,
        default: "inactive"
    },
    unit_id: String,
    user_id: String,
    flowcount: {
        type: Number,
        default: 0
    },
    subsystemcount: {
        type: Number,
        default: 0
    }
}, { timestamps: true });

export default mongoose.model("System", systemSchema);
