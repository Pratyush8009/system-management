import Subsystem from "../models/subsystem.model.js";

// Create a new subsystem
export const createSubsystem = async (req, res) => {
  try {
    const { subsystem_name, description, is_top, is_bottom, system_id } = req.body;

    if (!subsystem_name || !system_id) {
      return res.status(400).json({
        message: "subsystem_name and system_id are required"
      });
    }

    let source = false;
    let target = false;

    if (is_top === true) {
      source = true;
    } else if (is_bottom === true) {
      target = true;
    } else if (!is_top && !is_bottom) {
      source = true;
      target = true;
    }

    if (is_top === true && is_bottom === true) {
      return res.status(400).json({
        message: "You can't create a subsystem as top and bottom both true.",
      });
    }

    // Calculate position based on existing subsystems
    const position = await calculatePosition(system_id);

    const newSubsystem = new Subsystem({
      subsystem_name,
      system_id,
      description: description || "",
      is_top: is_top || false,
      is_bottom: is_bottom || false,
      position,
      source,
      target,
      is_configured: false,
      flowcount: 0
    });

    const savedSubsystem = await newSubsystem.save();
    res.status(201).json({
      message: "Subsystem created successfully",
      subsystem: savedSubsystem
    });

  } catch (error) {
    res.status(500).json({
      message: "Error creating subsystem",
      error: error.message
    });
  }
};

// Helper function to calculate position
const calculatePosition = async (system_id) => {
  try {
    // Find all subsystems in the same system, sorted by creation date
    const existingSubsystems = await Subsystem.find({ system_id })
      .sort({ createdAt: 1 }); // Sort by creation date (oldest first)

    // Default position for first subsystem
    if (existingSubsystems.length === 0) {
      return { x: 300, y: 150 };
    }

    // Get the last subsystem's position
    const lastSubsystem = existingSubsystems[existingSubsystems.length - 1];

    // Calculate new x position: last x + 300
    const newX = lastSubsystem.position.x + 300;

    return {
      x: newX,
      y: 150 // Keep y constant at 150
    };

  } catch (error) {
    console.error("Error calculating position:", error);
    // Fallback to default position if there's an error
    return { x: 300, y: 150 };
  }
};

// Get all subsystems by system_id
export const getSubsystemsBySystemId = async (req, res) => {
  try {
    const { system_id } = req.params;

    if (!system_id) {
      return res.status(400).json({
        message: "system_id is required"
      });
    }

    const subsystems = await Subsystem.find({ system_id }).sort({ createdAt: -1 });

    res.status(200).json({
      count: subsystems.length,
      subsystems
    });

  } catch (error) {
    res.status(500).json({
      message: "Error fetching subsystems",
      error: error.message
    });
  }
};

// Get single subsystem by ID
export const getSubsystemById = async (req, res) => {
  try {
    const { id } = req.params;

    const subsystem = await Subsystem.findById(id);

    if (!subsystem) {
      return res.status(404).json({
        message: "Subsystem not found"
      });
    }

    res.status(200).json({
      subsystem
    });

  } catch (error) {
    res.status(500).json({
      message: "Error fetching subsystem",
      error: error.message
    });
  }
};

// Update subsystem
export const updateSubsystem = async (req, res) => {
  try {
    const { id } = req.params;
    const { subsystem_name, description, is_top, is_bottom } = req.body;

    // Find the subsystem
    const subsystem = await Subsystem.findById(id);

    if (!subsystem) {
      return res.status(404).json({
        message: "Subsystem not found"
      });
    }

    // Update only allowed fields
    const updateData = {};

    if (subsystem_name) updateData.subsystem_name = subsystem_name;
    if (description !== undefined) updateData.description = description;

    // Handle is_top and is_bottom updates with source/target logic
    if (is_top !== undefined || is_bottom !== undefined) {
      const newIsTop = is_top !== undefined ? is_top : subsystem.is_top;
      const newIsBottom = is_bottom !== undefined ? is_bottom : subsystem.is_bottom;

      updateData.is_top = newIsTop;
      updateData.is_bottom = newIsBottom;

      // Update source and target based on new values
      if (newIsTop === true) {
        updateData.source = true;
        updateData.target = false;
      } else if (newIsBottom === true) {
        updateData.source = false;
        updateData.target = true;
      } else if (!newIsTop && !newIsBottom) {
        updateData.source = true;
        updateData.target = true;
      }
    }

    const updatedSubsystem = await Subsystem.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    );

    res.status(200).json({
      message: "Subsystem updated successfully",
      subsystem: updatedSubsystem
    });

  } catch (error) {
    res.status(500).json({
      message: "Error updating subsystem",
      error: error.message
    });
  }
};

// Delete subsystem
export const deleteSubsystem = async (req, res) => {
  try {
    const { id } = req.params;

    // Find the subsystem
    const subsystem = await Subsystem.findById(id);

    if (!subsystem) {
      return res.status(404).json({
        message: "Subsystem not found"
      });
    }

    // Check if subsystem is configured
    if (subsystem.is_configured) {
      return res.status(400).json({
        message: "Subsystem is configured. It may affect the flow. Cannot delete."
      });
    }

    // Delete the subsystem
    await Subsystem.findByIdAndDelete(id);

    res.status(200).json({
      message: "Subsystem deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: "Error deleting subsystem",
      error: error.message
    });
  }
};