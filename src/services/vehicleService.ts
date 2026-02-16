import { supabase } from '../supabase-client';

const vehicleService = {
  async getSearchList() {
    const { data, error } = await supabase.from('vehicles').select('name');
    return error ? [] : data;
  },

  async getRandomVehicle() {
    const { data, error } = await supabase.from('vehicles').select('*');
    if (error || !data) return null;
    return data[Math.floor(Math.random() * data.length)];
  }
};

export default vehicleService;