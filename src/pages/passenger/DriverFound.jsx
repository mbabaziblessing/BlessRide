import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../lib/supabase";

export default function DriverFound() {
  const navigate = useNavigate();

  const rideId = localStorage.getItem("currentRideId");

  const [ride, setRide] = useState(null);

  useEffect(() => {
    if (!rideId) {
      navigate("/booking");
      return;
    }

    loadRide();

    const channel = supabase
      .channel("driver-found")
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "ride_requests",
          filter: `id=eq.${rideId}`,
        },
        (payload) => {
          setRide(payload.new);

          if (payload.new.status === "arriving") {
            navigate("/passenger/driver-arriving");
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  async function loadRide() {
    const { data } = await supabase
      .from("ride_requests")
      .select("*")
      .eq("id", rideId)
      .single();

    setRide(data);
  }

  if (!ride) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">

      <div className="bg-white rounded-3xl shadow-xl p-8 w-full max-w-lg">

        <h1 className="text-3xl font-bold text-green-600">
          Driver Found
        </h1>

        <p className="mt-2 text-gray-500">
          Your driver has accepted your request.
        </p>

        <div className="mt-8 space-y-4">

          <div className="flex justify-between">
            <span>Driver ID</span>
            <strong>{ride.driver_id}</strong>
          </div>

          <div className="flex justify-between">
            <span>Pickup</span>
            <strong>{ride.pickup_name}</strong>
          </div>

          <div className="flex justify-between">
            <span>Destination</span>
            <strong>{ride.destination_name}</strong>
          </div>

          <div className="flex justify-between">
            <span>Ride Type</span>
            <strong>{ride.ride_type}</strong>
          </div>

          <div className="flex justify-between">
            <span>Fare</span>
            <strong>
              UGX {Number(ride.fare).toLocaleString()}
            </strong>
          </div>

        </div>

      </div>

    </div>
  );
}