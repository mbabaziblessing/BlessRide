export function reverseGeocode(lat, lng) {
  return new Promise((resolve, reject) => {
    const geocoder = new window.google.maps.Geocoder();

    geocoder.geocode(
      {
        location: { lat, lng },
      },
      (results, status) => {
        if (
          status === "OK" &&
          results &&
          results.length > 0
        ) {
          resolve(results[0].formatted_address);
        } else {
          reject(status);
        }
      }
    );
  });
}

export function geocodeAddress(address) {
  return new Promise((resolve, reject) => {
    const geocoder = new window.google.maps.Geocoder();

    geocoder.geocode(
      {
        address,
      },
      (results, status) => {
        if (
          status === "OK" &&
          results &&
          results.length > 0
        ) {
          resolve({
            address: results[0].formatted_address,
            lat: results[0].geometry.location.lat(),
            lng: results[0].geometry.location.lng(),
          });
        } else {
          reject(status);
        }
      }
    );
  });
}