
import express from "express";
import { ReportController } from "../controllers/reportController.js";

const router = express.Router();

router.get("/total", ReportController.getTotalMedications);
router.get("/total-quantity", ReportController.getTotalQuantity);

export default router;