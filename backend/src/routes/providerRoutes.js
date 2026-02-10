import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import {
  getMyProviderProfile,
  updateProviderProfile,
  getProviderByUserId
} from "../controllers/providerController.js";

const router = express.Router();

router.get("/me", protect, getMyProviderProfile);
router.post("/me", protect, updateProviderProfile);
router.get("/:userId", getProviderByUserId);

export default router;
