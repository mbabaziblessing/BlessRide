import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../lib/supabase";
import { reachedDestination } from "../../services/tripCompletionService";
import { updateDriverLocation } from "../../services/driverService";
import { processTripPayment } from "../../services/paymentService"; // ✅ ADDED THIS IMPORT

export default function DriverTripInProgress() {
  const navigate = useNavigate();

  const rideId = localStorage.getItem("currentDriverRide");

  const [ride, setRide] = useState(null);
  const [driver, setDriver] = useState(null);

  useEffect(() => {
    loadRide();
  }, []);

  useEffect(() => {
    if (!ride?.driver_id) return;
    loadDriver();
  }, [ride]);

  useEffect(() => {
    if (!ride || ride.status !== "in_progress") return;
    if (!driver) return;

    updateCurrentLocation();

    const interval = setInterval(() => {
      updateCurrentLocation();
    }, 5000);

    return () => clearInterval(interval);
  }, [ride, driver]);

  async function loadRide() {
    const { data } = await supabase
      .from("ride_requests")
      .select("*")
      .eq("id", rideId)
      .single();

    setRide(data);
  }

  async function loadDriver() {
    const { data } = await supabase
      .from("drivers")
      .select("*")
      .eq("id", ride.driver_id)
      .single();

    setDriver(data);
  }

  async function updateCurrentLocation() {
    if (!navigator.geolocation) return;

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          await updateDriverLocation(
            ride.driver_id,
            position.coords.latitude,
            position.coords.longitude,
            true
          );

          setDriver(prev => ({
            ...prev,
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          }));

          if (
            reachedDestination(
              position.coords.latitude,
              position.coords.longitude,
              ride.destination_lat,
              ride.destination_lng
            )
          ) {
            // ✅ REPLACED: Updated completion logic with payment processing
            const { data: completedRide, error } = await supabase
              .from("ride_requests")
              .update({
                status: "completed",
                completed_at: new Date().toISOString(),
              })
              .eq("id", ride.id)
              .select()
              .single();

            if (!error && completedRide) {
              await processTripPayment(completedRide);
              navigate("/driver/completed");
            }
          }
        } catch (err) {
          console.error("Error updating location:", err);
        }
      },
      (err) => {
        console.error("Geolocation error:", err);
      },
      {
        enableHighAccuracy: true,
      }
    );
  }

  async function startTrip() {
    await supabase
      .from("ride_requests")
      .update({
        status: "in_progress",
        started_at: new Date().toISOString(),
      })
      .eq("id", rideId);

    loadRide();
  }

  if (!ride) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">

      <div className="bg-white rounded-3xl shadow-xl p-8 w-full max-w-lg">

        <h1 className="text-3xl font-bold">
          Trip In Progress
        </h1>

        <div className="mt-8 space-y-4">

          <div>
            <strong>Passenger</strong>
            <p>Passenger</p>
          </div>

          <div>
            <strong>Pickup</strong>
            <p>{ride.pickup_name}</p>
          </div>

          <div>
            <strong>Destination</strong>
            <p>{ride.destination_name}</p>
          </div>

        </div>

        {ride.status !== "in_progress" ? (
          <button
            onClick={startTrip}
            className="mt-10 w-full rounded-2xl bg-blue-600 py-4 text-white font-bold"
          >
            Start Trip
          </button>
        ) : (
          <div className="mt-10 rounded-2xl bg-green-100 p-5 text-center">
            <h2 className="text-xl font-bold text-green-700">
              Live GPS Tracking
            </h2>
            <p className="mt-2 text-gray-600">
              Trip will automatically finish when you arrive.
            </p>
          </div>
        )}

      </div>

    </div>
  );
}