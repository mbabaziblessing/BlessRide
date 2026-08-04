import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { supabase } from "../../lib/supabase";
import RideRequestCard from "../../components/driver/RideRequestCard";

export default function RideRequest() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [ride, setRide] = useState(null);

  // Current driver
  const driverId = localStorage.getItem("driverId");

  useEffect(() => {
    loadRide();

    const channel = supabase
      .channel("driver-waiting-rides")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "ride_requests",
        },
        () => {
          loadRide();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  async function loadRide() {
    const { data, error } = await supabase
      .from("ride_requests")
      .select("*")
      .eq("status", "waiting")
      .order("created_at", { ascending: true })
      .limit(1)
      .maybeSingle();

    if (error) {
      console.error(error);
      return;
    }

    setRide(data);
    setLoading(false);
  }

  async function acceptRide() {
    if (!ride) return;

    const { error } = await supabase
      .from("ride_requests")
      .update({
        status: "accepted",
        driver_id: driverId,
        accepted_at: new Date().toISOString(),
      })
      .eq("id", ride.id);

    if (error) {
      console.error(error);
      alert("Failed to accept ride.");
      return;
    }

    localStorage.setItem("currentDriverRide", ride.id);

    navigate("/driver/navigating");
  }

  async function rejectRide() {
    setRide(null);

    setTimeout(() => {
      loadRide();
    }, 1000);
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading ride...
      </div>
    );
  }

  if (!ride) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="rounded-3xl bg-white p-10 shadow-lg text-center">
          <h2 className="text-3xl font-bold">
            No Ride Requests
          </h2>

          <p className="mt-4 text-gray-500">
            Waiting for passengers...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-xl">

        <RideRequestCard
          ride={{
            passenger: "Passenger",
            pickup: ride.pickup_name,
            destination: ride.destination_name,
            rideType: ride.ride_type,
            distance: `${ride.distance} km`,
            duration: ride.duration,
            fare: ride.fare,
          }}
          onAccept={acceptRide}
          onReject={rejectRide}
        />

      </div>
    </div>
  );
}