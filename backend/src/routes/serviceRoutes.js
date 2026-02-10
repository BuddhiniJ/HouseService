import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";
import { createService, updateService, deleteService, getMyServices, getAllServices, getService } from "../controllers/serviceController.js";

const router = express.Router();

// Only providers can manage their services
router.post("/", protect, allowRoles("provider"), createService);
router.get("/", protect, allowRoles("provider"), getMyServices);
router.get("/all", protect, allowRoles("customer"), getAllServices);
router.put("/:serviceId", protect, allowRoles("provider"), updateService);
router.delete("/:serviceId", protect, allowRoles("provider"), deleteService);
router.get("/:serviceId", getService);

export default router;
