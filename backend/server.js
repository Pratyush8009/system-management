import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import userRoutes from "./routes/user.routes.js";
import unitRoutes from "./routes/unit.routes.js";
import systemRoutes from "./routes/system.routes.js";
import subsystemRoutes from "./routes/subsystem.routes.js";
import flowRoutes from "./routes/flow.routes.js";
import systemSchemaRoutes from './routes/systemSchema.routes.js';

import { connectDB } from "./lib/db.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());



// Routes
app.use("/api/users", userRoutes);
app.use("/api/unit", unitRoutes);
app.use("/api/system", systemRoutes);
app.use("/api/subsystem", subsystemRoutes);
app.use("/api/flow", flowRoutes);
app.use('/api/system-schema', systemSchemaRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  connectDB()
});
