import {
  APIProvider,
  Map,
  AdvancedMarker,
  DirectionsRenderer,
} from "@vis.gl/react-google-maps";

import { useEffect, useState } from "react";
import { getRoute } from "../../services/mapsService";
import CameraFollow from "./CameraFollow";

export default function TripMap({
  driver,
  destination,
}) {
  const [route, setRoute] = useState(null);

  useEffect(() => {
    if (!driver || !destination) return;

    async function loadRoute() {
      try {
        const result = await getRoute(
          {
            lat: driver.latitude,
            lng: driver.longitude,
          },
          destination
        );

        setRoute(result.directions);
      } catch (err) {
        console.error(err);
      }
    }

    loadRoute();
  }, [driver, destination]);

  if (!driver || !destination) return null;

  return (
    <APIProvider
      apiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY}
      libraries={["geometry"]}
    >
      <div
        style={{
          width: "100%",
          height: 450,
          borderRadius: 20,
          overflow: "hidden",
        }}
      >
        <Map
          defaultZoom={17}
          defaultTilt={60}
          defaultHeading={0}
          gestureHandling="greedy"
          mapId="DEMO_MAP_ID"
          disableDefaultUI={true} // ✅ ADDED: Hides default Google Maps UI
          center={{
            lat: driver.latitude,
            lng: driver.longitude,
          }}
        >
          <AdvancedMarker
            position={{
              lat: driver.latitude,
              lng: driver.longitude,
            }}
          />

          <AdvancedMarker
            position={destination}
          />

          {route && (
            <DirectionsRenderer
              directions={route}
            />
          )}

          {/* ✅ UPDATED: CameraFollow with additional props */}
          <CameraFollow
            driver={driver}
            destination={destination}
            remainingDistance={
              route?.distanceValue || 0
            }
          />
        </Map>
      </div>
    </APIProvider>
  );
}