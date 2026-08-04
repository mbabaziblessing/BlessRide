import { useEffect, useRef } from "react";
import { useMap } from "@vis.gl/react-google-maps";

export default function Directions({
  pickup,
  destination,
  onRoute,
}) {
  const map = useMap();

  const rendererRef = useRef(null);
  const serviceRef = useRef(null);

  useEffect(() => {
    if (!map) return;
    if (!window.google?.maps) return;

    // Create renderer once
    if (!rendererRef.current) {
      rendererRef.current = new google.maps.DirectionsRenderer({
        suppressMarkers: true,
        preserveViewport: false,
        polylineOptions: {
          strokeColor: "#2563eb",
          strokeWeight: 6,
        },
      });

      rendererRef.current.setMap(map);
    }

    // Create service once
    if (!serviceRef.current) {
      serviceRef.current = new google.maps.DirectionsService();
    }

    // No pickup or destination
    if (!pickup || !destination) {
      rendererRef.current.setDirections({
        routes: [],
      });

      onRoute?.(null);

      return;
    }

    serviceRef.current.route(
      {
        origin: pickup,
        destination: destination,
        travelMode: google.maps.TravelMode.DRIVING,
        provideRouteAlternatives: false,
      },
      (result, status) => {
        if (status === google.maps.DirectionsStatus.OK) {
          rendererRef.current.setDirections(result);

          const route = result.routes[0];
          const leg = route.legs[0];

          map.fitBounds(route.bounds);

          onRoute?.({
            result,

            distanceMeters: leg.distance.value,
            distanceKm: leg.distance.value / 1000,
            distanceText: leg.distance.text,

            durationSeconds: leg.duration.value,
            durationText: leg.duration.text,
          });

          return;
        }

        console.error("Directions Error:", status);

        rendererRef.current.setDirections({
          routes: [],
        });

        onRoute?.(null);

        switch (status) {
          case "REQUEST_DENIED":
            alert(
              "Google Maps rejected the request. Check Billing and API Key restrictions."
            );
            break;

          case "ZERO_RESULTS":
            alert("No driving route found.");
            break;

          case "OVER_QUERY_LIMIT":
            alert("Google Maps quota exceeded.");
            break;

          default:
            alert("Unable to calculate route.");
        }
      }
    );
  }, [pickup, destination, map, onRoute]);

  useEffect(() => {
    return () => {
      rendererRef.current?.setMap(null);
    };
  }, []);

  return null;
}