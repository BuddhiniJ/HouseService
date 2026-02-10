import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get(
  "/provider-only",
  protect,
  allowRoles("provider"),
  (req, res) => {
    res.json({ message: "Provider access granted" });
  }
);

export default router;
