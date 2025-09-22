import { supabase } from "../config/supabaseClient.js";

export const MedicationModel = {
  async getAll(page = null, limit = null, name = null) {
    let query = supabase
      .from("medications")
      .select(
        "id, sku, name, description, price, quantity, category_id, supplier_id"
      )
      .order('id');

    if (name) {
      query = query.ilike('name', `%${name}%`);
    }

    if (page === null || limit === null) {
      const { data, error } = await query;
      if (error) throw error;
      return data;
    }

    const offset = (page - 1) * limit;

    let countQuery = supabase
      .from("medications")
      .select("*", { count: 'exact', head: true });
    
    if (name) {
      countQuery = countQuery.ilike('name', `%${name}%`);
    }

    const { count, error: countError } = await countQuery;
    if (countError) throw countError;

    const { data, error } = await query.range(offset, offset + limit - 1);
    if (error) throw error;

    const totalPages = Math.ceil(count / limit);

    return {
      data,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: count,
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1
      }
    };
  },

  async getById(id) {
    const { data, error } = await supabase
      .from("medications")
      .select(
        `
        id, sku, name, description, price, quantity,
        categories ( id, name ),
        suppliers ( id, name, email, phone )
      `
      )
      .eq("id", id)
      .single();
    if (error) throw error;
    return data;
  },

  async create(payload) {
    if (payload.quantity !== undefined && payload.quantity < 0) {
      throw new Error("Quantity cannot be less than 0");
    }
    if (payload.price !== undefined && payload.price < 0) {
      throw new Error("Price cannot be less than 0");
    }

    const { data, error } = await supabase
      .from("medications")
      .insert([payload])
      .select();
    if (error) throw error;
    return data[0];
  },

  async update(id, payload) {
    if (payload.quantity !== undefined && payload.quantity < 0) {
      throw new Error("Quantity cannot be less than 0");
    }
    if (payload.price !== undefined && payload.price < 0) {
      throw new Error("Price cannot be less than 0");
    }

    const { data, error } = await supabase
      .from("medications")
      .update(payload)
      .eq("id", id)
      .select();
    if (error) throw error;
    return data[0];
  },

  async remove(id) {
    const { error } = await supabase.from("medications").delete().eq("id", id);
    if (error) throw error;
    return { success: true };
  },

  async getTotalCount() {
    const { count, error } = await supabase
      .from("medications")
      .select("*", { count: 'exact', head: true });
    
    if (error) throw error;
    return count;
  },
};