import { supabase } from './supabase';

export async function checkMaintenanceMode(): Promise<boolean> {
  try {
    const { data, error } = await supabase
      .from('maintenance_mode')
      .select('is_active')
      .eq('id', 1)
      .single();

    if (error) {
      console.error('Error checking maintenance:', error);
      return false;
    }

    return data?.is_active || false;
  } catch (error) {
    console.error('Error in checkMaintenanceMode:', error);
    return false;
  }
}
