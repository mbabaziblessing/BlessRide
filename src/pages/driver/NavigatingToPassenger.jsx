import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../lib/supabase";

export default function NavigatingToPassenger() {
  const navigate = useNavigate();

  const rideId = localStorage.getItem("currentDriverRide");

  const [ride, setRide] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadRide();

    if (!rideId) return;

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
          setRide(payload.new);

          if (payload.new.status === "in_progress") {
            navigate("/driver/trip");
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  async function loadRide() {
    if (!rideId) return;

    const { data, error } = await supabase
      .from("ride_requests")
      .select("*")
      .eq("id", rideId)
      .single();

    if (error) {
      console.error(error);
      return;
    }

    setRide(data);
  }

  async function startTrip() {
    try {
      setLoading(true);

      const { error } = await supabase
        .from("ride_requests")
        .update({
          status: "in_progress",
          trip_started_at: new Date().toISOString(),
        })
        .eq("id", rideId);

      if (error) throw error;

      navigate("/driver/trip");
    } catch (err) {
      console.error(err);
      alert("Failed to start trip.");
    } finally {
      setLoading(false);
    }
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

        <h1 className="text-3xl font-bold">
          Passenger Picked Up
        </h1>

        <p className="mt-2 text-gray-500">
          Start the trip when the passenger is safely on board.
        </p>

        <div className="mt-8 space-y-5">

          <div>
            <strong>Pickup</strong>
            <p>{ride.pickup_name}</p>
          </div>

          <div>
            <strong>Destination</strong>
            <p>{ride.destination_name}</p>
          </div>

          <div>
            <strong>Fare</strong>
            <p>UGX {Number(ride.fare).toLocaleString()}</p>
          </div>

          <div>
            <strong>Ride Type</strong>
            <p>{ride.ride_type}</p>
          </div>

        </div>

        <button
          onClick={startTrip}
          disabled={loading}
          className="mt-10 w-full rounded-2xl bg-blue-600 py-4 text-white font-bold hover:bg-blue-700 disabled:bg-gray-400"
        >
          {loading ? "Starting Trip..." : "Start Trip"}
        </button>

      </div>
    </div>
  );
}