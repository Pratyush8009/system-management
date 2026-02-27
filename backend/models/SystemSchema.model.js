import mongoose from "mongoose";

const systemFieldsSchema = new mongoose.Schema({
    fieldName: {
        type: String,
        required: true,
        trim: true
    },
    dataType: {
        type: String,
        required: true,
        enum: ['string', 'number', 'boolean', 'date', 'float', 'object', 'array', 'null']
    },
    system_id: {
        type: String,
        required: true,
        ref: 'System'
    },
    type: {
        type: String,
        required: true,
        enum: ['input', 'output']
    },
    is_required: {
        type: Boolean,
    },
    default_value: {
        type: mongoose.Schema.Types.Mixed,
        default: null
    }
}, {
    timestamps: true,
    collection: 'systemschemas'
});

systemFieldsSchema.index({ system_id: 1, fieldName: 1, type: 1 }, { unique: true });

export default mongoose.model("SystemSchema", systemFieldsSchema);