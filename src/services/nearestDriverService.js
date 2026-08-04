import { supabase } from "../lib/supabase";

function distance(lat1, lon1, lat2, lon2) {
  const R = 6371;

  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;

  const a =
    Math.sin(dLat / 2) *
      Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export async function assignNearestDriver(
  rideId,
  pickupLat,
  pickupLng
) {
  const { data: drivers, error } =
    await supabase
      .from("drivers")
      .select("*")
      .eq("is_online", true);

  if (error) throw error;

  if (!drivers.length) {
    return null;
  }

  let nearest = drivers[0];
  let shortest = Infinity;

  drivers.forEach((driver) => {
    const d = distance(
      pickupLat,
      pickupLng,
      driver.latitude,
      driver.longitude
    );

    if (d < shortest) {
      shortest = d;
      nearest = driver;
    }
  });

  await supabase
    .from("ride_requests")
    .update({
      driver_id: nearest.id,
    })
    .eq("id", rideId);

  return nearest;
}