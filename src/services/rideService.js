import { supabase } from "../lib/supabase";

export async function createRideRequest(data) {
  return await supabase
    .from("ride_requests")
    .insert(data)
    .select()
    .single();
}

export async function getRide(rideId) {
  return await supabase
    .from("ride_requests")
    .select("*")
    .eq("id", rideId)
    .single();
}

export async function updateRide(rideId, updates) {
  return await supabase
    .from("ride_requests")
    .update(updates)
    .eq("id", rideId)
    .select()
    .single();
}

export async function submitRating(
  rideId,
  rating,
  comment
) {
  return await supabase
    .from("ride_requests")
    .update({
      rating,
      comment,
      rated_at: new Date().toISOString(),
    })
    .eq("id", rideId)
    .select()
    .single();
}