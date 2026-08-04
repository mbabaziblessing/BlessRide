import { GoogleMap, Marker, useJsApiLoader } from "@react-google-maps/api";
import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

const containerStyle = {
  width: "100%",
  height: "500px",
};

const center = {
  lat: 0.347596,
  lng: 32.582520,
};

export default function LiveMapCard() {
  const [drivers, setDrivers] = useState([]);

  const { isLoaded } = useJsApiLoader({
    id: "google-map-script",
    googleMapsApiKey:
      import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
  });

  useEffect(() => {
    loadDrivers();

    const channel = supabase
      .channel("live-admin-map")
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "drivers",
        },
        () => {
          loadDrivers();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  async function loadDrivers() {
    const { data } = await supabase
      .from("drivers")
      .select("*")
      .eq("is_online", true);

    setDrivers(data || []);
  }

  if (!isLoaded) {
    return (
      <div className="rounded-3xl bg-white p-8 shadow">
        Loading Google Map...
      </div>
    );
  }

  return (
    <div className="rounded-3xl bg-white p-6 shadow">

      <h2 className="mb-6 text-2xl font-bold">
        Live Driver Map
      </h2>

      <GoogleMap
        mapContainerStyle={containerStyle}
        center={center}
        zoom={13}
      >
        {drivers.map((driver) => (
          <Marker
            key={driver.id}
            position={{
              lat: Number(driver.latitude),
              lng: Number(driver.longitude),
            }}
            title={driver.name}
          />
        ))}
      </GoogleMap>

    </div>
  );
}