import { supabase } from "../lib/supabase";

// Driver accepts ride
export async function acceptRide(rideId, driverId) {
  return await supabase
    .from("ride_requests")
    .update({
      status: "accepted",
      driver_id: driverId,
      accepted_at: new Date().toISOString(),
    })
    .eq("id", rideId)
    .select()
    .single();
}

// Driver rejects ride
export async function rejectRide(rideId) {
  return await supabase
    .from("ride_requests")
    .update({
      status: "waiting",
      driver_id: null,
      accepted_at: null,
    })
    .eq("id", rideId)
    .select()
    .single();
}