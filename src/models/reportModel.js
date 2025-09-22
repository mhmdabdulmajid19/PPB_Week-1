// src/models/reportModel.js
import { supabase } from "../config/supabaseClient.js";

export const ReportModel = {
  // FITUR REPORT: Menghitung total jumlah record medications
  async getTotalMedications() {
    const { data, error, count } = await supabase
      .from("medications")
      .select("*", { count: "exact", head: true });
    
    if (error) throw error;
    return count;
  },
  
  // FITUR REPORT: Menghitung total kuantitas dari semua obat
  async getTotalQuantity() {
    const { data, error } = await supabase
      .from("medications")
      .select("quantity");
    
    if (error) throw error;
    
    // Aggregasi manual untuk menghitung total quantity
    const totalQuantity = data.reduce((sum, item) => sum + (item.quantity || 0), 0);
    return totalQuantity;
  }
};