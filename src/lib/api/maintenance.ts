import { supabase } from '../supabase';

export interface MaintenanceMode {
  id: number;
  is_active: boolean;
  message: string;
  updated_at: string;
  updated_by: string | null;
}

export async function getMaintenanceStatus(): Promise<MaintenanceMode | null> {
  try {
    const { data, error } = await supabase
      .from('maintenance_mode')
      .select('*')
      .eq('id', 1)
      .single();

    if (error) {
      console.error('Error fetching maintenance status:', error);
      return null;
    }

    return data;
  } catch (error) {
    console.error('Error in getMaintenanceStatus:', error);
    return null;
  }
}

export async function isMaintenanceActive(): Promise<boolean> {
  const status = await getMaintenanceStatus();
  return status?.is_active || false;
}
