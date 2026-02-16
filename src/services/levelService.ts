import { supabase } from '../supabase-client';

const levelService = {
  async getSearchList() {
    const { data, error } = await supabase.from('levels').select('name');
    if (error) return [];
    return data;
  },

  async getRandomLevel() {
    const { data, error } = await supabase.from('levels').select('*');
    if (error || !data) return null;
    const index = Math.floor(Math.random() * data.length);
    return data[index];
  }
};

export default levelService;