import Flow from "../models/flow.model.js";
import System from "../models/system.model.js";
import Subsystem from "../models/subsystem.model.js";

export const createFlow = async (req, res) => {
  try {
    const { system_id, subsystem_id } = req.body;

    if (!system_id && !subsystem_id) {
      return res.status(400).json({
        message: "Provide system_id or subsystem_id"
      });
    }

    const flow = await Flow.create(req.body);

    if (subsystem_id) {
      await Subsystem.findByIdAndUpdate(
        subsystem_id,
        { $inc: { flowcount: 1 } }
      );
    } else {
      await System.findByIdAndUpdate(
        system_id,
        { $inc: { flowcount: 1 } }
      );
    }

    res.status(201).json(flow);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
