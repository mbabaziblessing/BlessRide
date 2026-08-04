import { useEffect, useRef } from "react";
import { useMap } from "@vis.gl/react-google-maps";

export default function CameraFollow({
  driver,
  destination,
  remainingDistance,
}) {
  const map = useMap();

  const previous = useRef(null);

  useEffect(() => {
    if (!map || !driver || !window.google) return;

    const current = new window.google.maps.LatLng(
      driver.latitude,
      driver.longitude
    );

    // Smooth camera animation
    map.panTo(current);

    // Dynamic zoom
    if (remainingDistance > 10000) {
      map.setZoom(14);
    } else if (remainingDistance > 5000) {
      map.setZoom(15);
    } else if (remainingDistance > 1000) {
      map.setZoom(16);
    } else {
      map.setZoom(18);
    }

    // Rotate towards travel direction
    if (previous.current) {
      const heading =
        window.google.maps.geometry.spherical.computeHeading(
          previous.current,
          current
        );

      map.setHeading(heading);
      map.setTilt(60);
    }

    previous.current = current;

  }, [driver, remainingDistance, map]);

  return null;
}