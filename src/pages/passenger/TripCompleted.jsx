import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../lib/supabase";

export default function TripCompleted() {
  const navigate = useNavigate();

  const rideId = localStorage.getItem("currentRideId");

  const [ride, setRide] = useState(null);

  useEffect(() => {
    loadRide();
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
    <div className="min-h-screen bg-green-50 flex items-center justify-center">

      <div className="bg-white rounded-3xl shadow-xl p-8 w-full max-w-lg">

        <h1 className="text-4xl font-bold text-green-600">
          Trip Completed
        </h1>

        <p className="mt-4 text-gray-600">
          Thank you for riding with BlessRide.
        </p>

        <div className="mt-8 space-y-4">

          <div className="flex justify-between">
            <span>Driver</span>
            <strong>{ride.driver_name}</strong>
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
            <span>Fare</span>
            <strong>
              UGX {Number(ride.fare).toLocaleString()}
            </strong>
          </div>

        </div>

        <button
          onClick={() => navigate("/passenger/receipt")}
          className="mt-10 w-full rounded-2xl bg-blue-600 py-4 text-white font-bold"
        >
          View Receipt
        </button>

      </div>

    </div>
  );
}