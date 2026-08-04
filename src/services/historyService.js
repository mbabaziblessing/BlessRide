import { supabase } from "../lib/supabase";

export async function getPassengerHistory(passengerId) {
  return await supabase
    .from("ride_requests")
    .select("*")
    .eq("passenger_id", passengerId)
    .order("created_at", {
      ascending: false,
    });
}

export async function getDriverHistory(driverId) {
  return await supabase
    .from("ride_requests")
    .select("*")
    .eq("driver_id", driverId)
    .order("created_at", {
      ascending: false,
    });
}

export async function getAllTrips() {
  return await supabase
    .from("ride_requests")
    .select("*")
    .order("created_at", {
      ascending: false,
    });
}