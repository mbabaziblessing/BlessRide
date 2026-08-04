import { supabase } from "../lib/supabase";

export async function updateDriverLocation(
  driverId,
  latitude,
  longitude,
  isOnline = true
) {
  const { data, error } = await supabase
    .from("driver_locations")
    .upsert(
      {
        driver_id: driverId,
        latitude,
        longitude,
        is_online: isOnline,
        last_seen: new Date().toISOString(),
      },
      {
        onConflict: "driver_id",
      }
    );

  return { data, error };
}