import { supabase } from '../supabase-client';

const characterService = {
  async getSearchList() {
    const { data, error } = await supabase.from('characters').select('name');
    return error ? [] : data;
  },

  async getRandomCharacter() {
    const { data, error } = await supabase.from('characters').select('*');
    if (error || !data) return null;
    return data[Math.floor(Math.random() * data.length)];
  }
};

export default characterService;