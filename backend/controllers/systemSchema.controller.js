import SystemSchema from '../models/SystemSchema.model.js';

export const createSystemSchemaField = async (req, res) => {
    try {
        const {
            fieldName,
            dataType,
            system_id,
            type,
            is_required,
            default_value,
        } = req.body;

        // Check if field already exists for this system
        const existingField = await SystemSchema.findOne({
            system_id,
            fieldName,
            type
        });

        if (existingField) {
            return res.status(400).json({
                message: 'Field with this name already exists for this system',
                success: false
            });
        }

        const newField = await SystemSchema.create({
            fieldName,
            dataType,
            system_id,
            type,
            is_required,
            default_value,

        });

        res.status(201).json({
            message: 'System schema field created successfully',
            success: true,
            data: newField
        });

    } catch (error) {
        console.error('Error creating system schema field:', error);
        res.status(500).json({
            message: 'Error creating system schema field',
            error: error.message,
            success: false
        });
    }
};

export const getSystemSchemaFields = async (req, res) => {
    try {
        const { systemId } = req.params;
        let query = { system_id: systemId };
        const fields = await SystemSchema.find(query).sort({ order: 1, createdAt: -1 });

        res.status(200).json({
            message: 'System schema fields retrieved successfully',
            success: true,
            data: fields
        });

    } catch (error) {
        console.error('Error retrieving system schema fields:', error);
        res.status(500).json({
            message: 'Error retrieving system schema fields',
            error: error.message,
            success: false
        });
    }
};


export const getSystemSchemaFieldById = async (req, res) => {
    try {
        const { fieldId } = req.params;

        const field = await SystemSchema.findById(fieldId);

        if (!field) {
            return res.status(404).json({
                message: 'Schema field not found',
                success: false
            });
        }

        res.status(200).json({
            message: 'Schema field retrieved successfully',
            success: true,
            data: field
        });

    } catch (error) {
        console.error('Error retrieving schema field:', error);
        res.status(500).json({
            message: 'Error retrieving schema field',
            error: error.message,
            success: false
        });
    }
};


export const updateSystemSchemaField = async (req, res) => {
    try {
        const { fieldId } = req.params;
        const updates = req.body;

        delete updates._id;
        delete updates.createdAt;
        delete updates.__v;

        const updatedField = await SystemSchema.findByIdAndUpdate(
            fieldId,
            { $set: updates },
            { new: true, runValidators: true }
        );

        if (!updatedField) {
            return res.status(404).json({
                message: 'Schema field not found',
                success: false
            });
        }

        res.status(200).json({
            message: 'System schema field updated successfully',
            success: true,
            data: updatedField
        });

    } catch (error) {
        console.error('Error updating system schema field:', error);
        res.status(500).json({
            message: 'Error updating system schema field',
            error: error.message,
            success: false
        });
    }
};


export const deleteSystemSchemaField = async (req, res) => {
    try {
        const { fieldId } = req.params;

        const deletedField = await SystemSchema.findByIdAndDelete(fieldId);

        if (!deletedField) {
            return res.status(404).json({
                message: 'Schema field not found',
                success: false
            });
        }

        res.status(200).json({
            message: 'System schema field deleted successfully',
            success: true,
            data: deletedField
        });

    } catch (error) {
        console.error('Error deleting system schema field:', error);
        res.status(500).json({
            message: 'Error deleting system schema field',
            error: error.message,
            success: false
        });
    }
};

