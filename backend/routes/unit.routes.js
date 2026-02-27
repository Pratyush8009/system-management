import express from "express";
import {
  getUnitsByUserId,
  getUnitById,
  createUnit,
  updateUnit,
  deleteUnit,
} from "../controllers/unit.controller.js";

const router = express.Router();

router.post("/create", createUnit);
router.get("/user/:userId", getUnitsByUserId);
router.get("/:unitId", getUnitById);
router.put("/:unitId", updateUnit);
router.delete("/:unitId", deleteUnit);


export default router;