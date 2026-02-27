import express from "express";
import { createFlow } from "../controllers/flow.controller.js";

const router = express.Router();

router.post("/", createFlow);

export default router;
