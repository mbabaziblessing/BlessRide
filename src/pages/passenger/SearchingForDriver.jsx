import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../lib/supabase";

export default function SearchingForDriver() {
  const navigate = useNavigate();

  const rideId = localStorage.getItem("currentRideId");

  useEffect(() => {
    if (!rideId) {
      navigate("/booking");
      return;
    }

    loadRide();

    const channel = supabase
      .channel("passenger-searching")
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "ride_requests",
          filter: `id=eq.${rideId}`,
        },
        (payload) => {
          const ride = payload.new;

          if (ride.status === "accepted") {
            navigate("/passenger/driver-found");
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

    if (data?.status === "accepted") {
      navigate("/passenger/driver-found");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-50">

      <div className="bg-white p-10 rounded-3xl shadow-xl text-center">

        <div className="animate-spin rounded-full h-20 w-20 border-b-4 border-blue-600 mx-auto"></div>

        <h1 className="text-3xl font-bold mt-8">
          Searching for Driver...
        </h1>

        <p className="mt-3 text-gray-500">
          Please wait while we find the nearest driver.
        </p>

      </div>

    </div>
  );
}