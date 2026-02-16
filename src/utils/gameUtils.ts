import { supabase } from '../supabase-client';

async function getProfile() {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  const { data } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single();

  return { user, data };
}

export const recordLevelWin = async () => {
  const profile = await getProfile();
  if (!profile) return;
  
  await supabase
    .from('profiles')
    .update({ level_wins: (profile.data.level_wins || 0) + 1 })
    .eq('id', profile.user.id);
};

export const recordCharWin = async () => {
  const profile = await getProfile();
  if (!profile) return;

  await supabase
    .from('profiles')
    .update({ char_wins: (profile.data.char_wins || 0) + 1 })
    .eq('id', profile.user.id);
};

export const recordVehicleWin = async () => {
  const profile = await getProfile();
  if (!profile) return;

  await supabase
    .from('profiles')
    .update({ vehicle_wins: (profile.data.vehicle_wins || 0) + 1 })
    .eq('id', profile.user.id);
};