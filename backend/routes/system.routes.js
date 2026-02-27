import express from "express";
import {
  createSystem,
  getSystemsByUnit,
   updateSystem,
   getSystemDetails
} from "../controllers/system.controller.js";

const router = express.Router();

router.post("/create", createSystem);
router.post("/list", getSystemsByUnit);
router.put("/:id", updateSystem);
router.get("/:id", getSystemDetails);

export default router;
