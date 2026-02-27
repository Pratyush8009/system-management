import express from 'express';
import {
    createSystemSchemaField,
    getSystemSchemaFields,
    getSystemSchemaFieldById,
    updateSystemSchemaField,
    deleteSystemSchemaField,
} from '../controllers/systemSchema.controller.js';

const router = express.Router();

router.post('/create', createSystemSchemaField);

router.get('/system/:systemId', getSystemSchemaFields);

router.get('/:fieldId', getSystemSchemaFieldById);

// Update a field
router.put('/:fieldId', updateSystemSchemaField);

// Delete a field
router.delete('/:fieldId', deleteSystemSchemaField);

export default router;