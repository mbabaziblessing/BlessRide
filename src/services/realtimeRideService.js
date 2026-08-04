import { supabase } from "../lib/supabase";

/* ===========================
   Passenger Realtime
=========================== */

export function subscribeToRide(rideId, callback) {
  const channel = supabase
    .channel(`ride-${rideId}`)
    .on(
      "postgres_changes",
      {
        event: "UPDATE",
        schema: "public",
        table: "ride_requests",
        filter: `id=eq.${rideId}`,
      },
      (payload) => {
        callback(payload.new);
      }
    )
    .subscribe();

  return channel;
}

export function unsubscribeRide(channel) {
  if (channel) {
    supabase.removeChannel(channel);
  }
}

/* ===========================
   Driver Realtime
=========================== */

export function subscribeToRideRequests(onNewRide) {
  const channel = supabase
    .channel("driver-ride-requests")
    .on(
      "postgres_changes",
      {
        event: "INSERT",
        schema: "public",
        table: "ride_requests",
      },
      (payload) => {
        const ride = payload.new;

        if (ride.status === "waiting") {
          onNewRide(ride);
        }
      }
    )
    .subscribe();

  return channel;
}

export function unsubscribeRideRequests(channel) {
  if (channel) {
    supabase.removeChannel(channel);
  }
}