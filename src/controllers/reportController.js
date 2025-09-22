// src/controllers/reportController.js
import { ReportModel } from "../models/reportModel.js";

export const ReportController = {
  // FITUR REPORT: Handler untuk mendapatkan total medications
  async getTotalMedications(req, res) {
    try {
      const total = await ReportModel.getTotalMedications();
      res.json({
        total: total,
        message: "Total number of medications retrieved successfully"
      });
    } catch (err) {
      res.status(500).json({ 
        error: err.message,
        message: "Failed to retrieve total medications"
      });
    }
  },

  // FITUR REPORT: Handler untuk mendapatkan total quantity
  async getTotalQuantity(req, res) {
    try {
      const totalQuantity = await ReportModel.getTotalQuantity();
      res.json({
        totalQuantity: totalQuantity,
        message: "Total quantity of all medications retrieved successfully"
      });
    } catch (err) {
      res.status(500).json({ 
        error: err.message,
        message: "Failed to retrieve total quantity"
      });
    }
  }
};