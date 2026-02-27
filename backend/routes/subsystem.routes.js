// routes/subsystemRoutes.js
import express from "express";
import {
    createSubsystem,
    getSubsystemsBySystemId,
    getSubsystemById,
    updateSubsystem,
    deleteSubsystem
} from "../controllers/subsystem.controller.js";

const router = express.Router();

router.post("/create", createSubsystem);
router.get("/system/:system_id", getSubsystemsBySystemId);
router.get("/:id", getSubsystemById);
router.put("/:id", updateSubsystem);
router.delete("/:id", deleteSubsystem);

export default router;