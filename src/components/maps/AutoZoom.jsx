import { useEffect } from "react";
import { useMap } from "@vis.gl/react-google-maps";

export default function AutoZoom({
  pickup,
  destination,
  driver,
}) {
  const map = useMap();

  useEffect(() => {
    if (!map) return;

    const bounds = new google.maps.LatLngBounds();

    let points = 0;

    if (pickup) {
      bounds.extend({
        lat: pickup.lat,
        lng: pickup.lng,
      });
      points++;
    }

    if (destination) {
      bounds.extend({
        lat: destination.lat,
        lng: destination.lng,
      });
      points++;
    }

    if (driver) {
      bounds.extend(driver);
      points++;
    }

    if (points >= 2) {
      map.fitBounds(bounds, 120);
    }

  }, [map, pickup, destination, driver]);

  return null;
}