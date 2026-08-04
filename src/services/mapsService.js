// Get ETA using Distance Matrix
export async function getETA(origin, destination) {
  if (!window.google) return null;

  return new Promise((resolve, reject) => {
    const service = new window.google.maps.DistanceMatrixService();

    service.getDistanceMatrix(
      {
        origins: [origin],
        destinations: [destination],
        travelMode: window.google.maps.TravelMode.DRIVING,
      },
      (response, status) => {
        if (status !== "OK") {
          reject(status);
          return;
        }

        const result = response.rows[0].elements[0];

        resolve({
          distanceText: result.distance.text,
          distanceValue: result.distance.value,
          durationText: result.duration.text,
          durationValue: result.duration.value,
        });
      }
    );
  });
}

// Get Google Route
export async function getRoute(origin, destination) {
  if (!window.google) return null;

  return new Promise((resolve, reject) => {
    const directionsService =
      new window.google.maps.DirectionsService();

    directionsService.route(
      {
        origin,
        destination,
        travelMode: window.google.maps.TravelMode.DRIVING,
      },
      (result, status) => {
        if (status !== "OK") {
          reject(status);
          return;
        }

        const leg = result.routes[0].legs[0];

        resolve({
          directions: result,
          distanceText: leg.distance.text,
          distanceValue: leg.distance.value,
          durationText: leg.duration.text,
          durationValue: leg.duration.value,
          polyline: result.routes[0].overview_path,
        });
      }
    );
  });
}