import express from "express";

import {
  createProject,
  getProjects,
} from "../controllers/projectController.js";

import { protect } from "../middleware/authMiddleware.js";

import adminOnly from "../middleware/roleMiddleware.js";

const router = express.Router();

router
  .route("/")
  .post(
    protect,
    adminOnly,
    createProject
  )
  .get(
    protect,
    getProjects
  );

export default router;