import { Router } from "express";
import * as reviewController from "../controllers/ReviewController.js";
import { asyncHandler } from "../asyncHandler.js";
import { requireLogin } from "../middleware/requireLogin.js";

const router = Router();
router.get("/", asyncHandler(reviewController.list));
router.post("/", requireLogin, asyncHandler(reviewController.create));
router.get("/:id/edit", requireLogin, asyncHandler(reviewController.editForm));
router.get("/:id/row", requireLogin, asyncHandler(reviewController.row));
router.put("/:id", requireLogin, asyncHandler(reviewController.update));
router.delete("/:id", requireLogin, asyncHandler(reviewController.remove));
export default router;
