import { useEffect, useRef } from "react";

export default function PlaceAutocomplete({
  placeholder,
  onPlaceSelect,
}) {
  const inputRef = useRef(null);

  useEffect(() => {
    if (
      !window.google ||
      !window.google.maps ||
      !window.google.maps.places
    ) {
      console.log("Places library not ready");
      return;
    }

    const autocomplete =
      new window.google.maps.places.Autocomplete(
        inputRef.current,
        {
          componentRestrictions: {
            country: "ug",
          },
          fields: [
            "formatted_address",
            "geometry",
            "name",
          ],
        }
      );

    autocomplete.addListener("place_changed", () => {
      const place = autocomplete.getPlace();

      if (!place.geometry) return;

      onPlaceSelect(place);
    });
  }, [onPlaceSelect]);

  return (
    <input
      ref={inputRef}
      placeholder={placeholder}
      className="w-full border rounded-xl p-4 mb-4"
    />
  );
}