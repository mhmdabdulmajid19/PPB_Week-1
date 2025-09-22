import { MedicationModel } from "../models/medicationModel.js";

export const MedicationController = {
  async getAll(req, res) {
    try {
      const { page, limit, name } = req.query;
      
      if (page && limit) {
        const result = await MedicationModel.getAll(
          parseInt(page), 
          parseInt(limit), 
          name
        );
        res.json(result);
      } else {
        const meds = await MedicationModel.getAll(null, null, name);
        res.json(meds);
      }
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async getPaginated(req, res) {
    try {
      const { page = 1, limit = 2, name } = req.query;
      const result = await MedicationModel.getAll(
        parseInt(page), 
        parseInt(limit), 
        name
      );
      res.json(result);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async getById(req, res) {
    try {
      const med = await MedicationModel.getById(req.params.id);
      res.json(med);
    } catch (err) {
      res.status(404).json({ error: err.message });
    }
  },

  async create(req, res) {
    try {
      const { quantity, price } = req.body;
      
      if (quantity !== undefined && quantity < 0) {
        return res.status(400).json({ 
          error: "Validation failed: Quantity cannot be less than 0" 
        });
      }
      
      if (price !== undefined && price < 0) {
        return res.status(400).json({ 
          error: "Validation failed: Price cannot be less than 0" 
        });
      }

      const med = await MedicationModel.create(req.body);
      res.status(201).json(med);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  async update(req, res) {
    try {
      const { quantity, price } = req.body;
      
      if (quantity !== undefined && quantity < 0) {
        return res.status(400).json({ 
          error: "Validation failed: Quantity cannot be less than 0" 
        });
      }
      
      if (price !== undefined && price < 0) {
        return res.status(400).json({ 
          error: "Validation failed: Price cannot be less than 0" 
        });
      }

      const med = await MedicationModel.update(req.params.id, req.body);
      res.json(med);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  async remove(req, res) {
    try {
      await MedicationModel.remove(req.params.id);
      res.json({ message: "Deleted successfully" });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },
};