import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../lib/supabase";

export default function DriverArriving() {
  const navigate = useNavigate();

  const rideId = localStorage.getItem("currentRideId");

  const [ride, setRide] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!rideId) {
      navigate("/booking");
      return;
    }

    loadRide();

    const channel = supabase
      .channel(`ride-${rideId}`)
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "ride_requests",
          filter: `id=eq.${rideId}`,
        },
        (payload) => {
          const updatedRide = payload.new;

          setRide(updatedRide);

          if (updatedRide.status === "in_progress") {
            navigate("/passenger/trip");
          }

          if (updatedRide.status === "completed") {
            navigate("/passenger/completed");
          }

          if (updatedRide.status === "cancelled") {
            alert("Ride has been cancelled.");
            navigate("/booking");
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  async function loadRide() {
    try {
      const { data, error } = await supabase
        .from("ride_requests")
        .select("*")
        .eq("id", rideId)
        .single();

      if (error) throw error;

      setRide(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl">
        Loading ride...
      </div>
    );
  }

  if (!ride) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl">
        Ride not found.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-blue-50 flex items-center justify-center p-6">
      <div className="bg-white rounded-3xl shadow-xl p-8 w-full max-w-lg">

        <h1 className="text-3xl font-bold text-blue-600">
          Driver Has Arrived
        </h1>

        <p className="mt-3 text-gray-600">
          Please meet your driver at the pickup location.
        </p>

        <div className="mt-8 space-y-4">

          <div className="flex justify-between">
            <span>Pickup</span>
            <strong>{ride.pickup_name}</strong>
          </div>

          <div className="flex justify-between">
            <span>Destination</span>
            <strong>{ride.destination_name}</strong>
          </div>

          <div className="flex justify-between">
            <span>Driver</span>
            <strong>{ride.driver_name}</strong>
          </div>

          <div className="flex justify-between">
            <span>Vehicle</span>
            <strong>{ride.vehicle_type}</strong>
          </div>

          <div className="flex justify-between">
            <span>Plate Number</span>
            <strong>{ride.plate_number}</strong>
          </div>

          <div className="flex justify-between">
            <span>Status</span>
            <strong className="text-green-600 capitalize">
              {ride.status}
            </strong>
          </div>

        </div>

        <div className="mt-8 rounded-xl bg-blue-100 p-4 text-center">
          <p className="font-semibold text-blue-700">
            Waiting for the driver to start the trip...
          </p>
        </div>

      </div>
    </div>
  );
}