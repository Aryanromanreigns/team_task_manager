import express from "express";

import {
  createTask,
  getTasks,
  updateTask,
} from "../controllers/taskController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router
  .route("/")
  .post(
    protect,
    createTask
  )
  .get(
    protect,
    getTasks
  );

router.put(
  "/:id",
  protect,
  updateTask
);

export default router;