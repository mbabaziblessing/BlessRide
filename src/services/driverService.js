import { supabase } from "../lib/supabase";

// Temporary driver ID
const DRIVER_ID = 1;

// Get Driver
export async function getDriver() {
  return await supabase
    .from("drivers")
    .select("*")
    .eq("id", DRIVER_ID)
    .single();
}

// Go Online
export async function goOnline() {
  localStorage.setItem("driverId", DRIVER_ID);

  return await supabase
    .from("drivers")
    .update({
      is_online: true,
      last_seen: new Date().toISOString(),
    })
    .eq("id", DRIVER_ID)
    .select()
    .single();
}

// Go Offline
export async function goOffline() {
  return await supabase
    .from("drivers")
    .update({
      is_online: false,
      last_seen: new Date().toISOString(),
    })
    .eq("id", DRIVER_ID)
    .select()
    .single();
}

// Update Driver Location
export async function updateDriverLocation(
  driverId,
  latitude,
  longitude,
  isOnline = true
) {
  return await supabase
    .from("drivers")
    .update({
      latitude,
      longitude,
      is_online: isOnline,
      last_seen: new Date().toISOString(),
    })
    .eq("id", driverId)
    .select()
    .single();
}