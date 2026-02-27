import System from "../models/system.model.js";

export const createSystem = async (req, res) => {
    try {
        const { name, description, unit_id, user_id } = req.body;

        // Basic validation
        if (!name || !description || !unit_id || !user_id) {
            return res.status(400).json({
                message: "name, description, unit_id and user_id are required"
            });
        }

        const system = await System.create({
            name,
            description,
            unit_id,
            user_id,
        });

        res.status(201).json({
            message: "System Created Successfully",
            data: system
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getSystemsByUnit = async (req, res) => {
    try {
        const { unit_id } = req.body;

        const systems = await System.find({ unit_id });

        res.json({
            message: "Systems retrieved successfully",
            data: systems
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const updateSystem = async (req, res) => {
    try {
        const { id } = req.params;   // system id from URL
        const { name, description, status } = req.body;

        const system = await System.findById(id);

        if (!system) {
            return res.status(404).json({ message: "System not found" });
        }

        // Update only provided fields
        if (name !== undefined) system.name = name;
        if (description !== undefined) system.description = description;
        if (status !== undefined) system.status = status;

        await system.save();

        res.json({
            message: "System updated successfully",
            data: system
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getSystemDetails = async (req, res) => {
    try {
        const { id } = req.params;
        const system = await System.findById(id);
        if (!system) {
            return res.status(404).json({ message: "System not found" });
        }
        res.json({
            message: "System found successfully",
            data: system
        });

    } catch (error) {
        res.status(500).json({ message: error.message });

    }
}