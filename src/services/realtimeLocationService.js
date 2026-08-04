import { supabase } from "../lib/supabase";

export function subscribeToDriverLocation(driverId, callback) {
  return supabase
    .channel(`driver-location-${driverId}`)
    .on(
      "postgres_changes",
      {
        event: "UPDATE",
        schema: "public",
        table: "drivers",
        filter: `id=eq.${driverId}`,
      },
      (payload) => {
        callback(payload.new);
      }
    )
    .subscribe();
}

export function unsubscribeDriverLocation(channel) {
  supabase.removeChannel(channel);
}