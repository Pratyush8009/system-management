import Unit from "../models/unit.model.js";


export const getUnitsByUserId = async (req, res) => {
  try {
    const { userId } = req.params;

    const units = await Unit.find({ user_id: userId }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: units.length,
      data: units
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching units",
      error: error.message
    });
  }
};


export const getUnitById = async (req, res) => {
  try {
    const { unitId } = req.params;

    if (!unitId) {
      return res.status(400).json({
        success: false,
        message: "Unit id required"
      });
    }

    const unit = await Unit.findById(unitId);

    if (!unit) {
      return res.status(404).json({
        success: false,
        message: "Unit not found"
      });
    }

    res.status(200).json({
      success: true,
      data: unit
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching unit",
      error: error.message
    });
  }
};


export const createUnit = async (req, res) => {
  try {
    const { name, description, user_id } = req.body;

    if (!name || !user_id) {
      return res.status(400).json({
        success: false,
        message: "Name and user_id are required fields"
      });
    }

    const unit = new Unit({
      name,
      description: description || "",
      user_id,
      system_count: 0
    });

    await unit.save();

    res.status(201).json({
      success: true,
      message: "Unit created successfully",
      data: unit
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating unit",
      error: error.message
    });
  }
};


export const updateUnit = async (req, res) => {
  try {
    const { unitId } = req.params;
    const { name, description } = req.body;

    if (!unitId) {
      return res.status(400).json({
        success: false,
        message: "Unit id required"
      });
    }

    if (!name && !description) {
      return res.status(400).json({
        success: false,
        message: "Please provide name or description to update"
      });
    }

    const updateData = {};
    if (name) updateData.name = name;
    if (description !== undefined) updateData.description = description;

    const unit = await Unit.findByIdAndUpdate(
      unitId,
      updateData,
      { new: true, runValidators: true }
    );

    if (!unit) {
      return res.status(404).json({
        success: false,
        message: "Unit not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Unit updated successfully",
      data: unit
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error updating unit",
      error: error.message
    });
  }
};


export const deleteUnit = async (req, res) => {
  try {
    const { unitId } = req.params;

    if (!unitId) {
      return res.status(400).json({
        success: false,
        message: "Unit id is required"
      });
    }

    const unit = await Unit.findByIdAndDelete(unitId);

    if (!unit) {
      return res.status(404).json({
        success: false,
        message: "Unit not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Unit deleted successfully",
      data: {}
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error deleting unit",
      error: error.message
    });
  }
};
