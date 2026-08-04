import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FaCheckCircle,
  FaMoneyBillWave,
  FaMotorcycle,
  FaHome,
} from "react-icons/fa";

import { supabase } from "../../lib/supabase";

export default function TripCompleted() {
  const navigate = useNavigate();

  const rideId = localStorage.getItem("currentDriverRide");

  const [ride, setRide] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!rideId) {
      navigate("/driver");
      return;
    }

    loadRide();
  }, [rideId, navigate]);

  async function loadRide() {
    const { data, error } = await supabase
      .from("ride_requests")
      .select("*")
      .eq("id", rideId)
      .single();

    if (error) {
      console.error(error);
      alert("Unable to load trip.");
      return;
    }

    setRide(data);
    setLoading(false);
  }

  function backToDashboard() {
    localStorage.removeItem("currentDriverRide");

    // Keep driver online
    localStorage.setItem("driverOnline", "true");

    navigate("/driver");
  }

  function goOnlineAgain() {
    localStorage.removeItem("currentDriverRide");

    localStorage.setItem("driverOnline", "true");

    navigate("/driver");
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading trip...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">

      <div className="w-full max-w-xl rounded-3xl bg-white p-8 shadow-xl">

        <div className="text-center">

          <FaCheckCircle className="mx-auto text-7xl text-green-600" />

          <h1 className="mt-6 text-3xl font-bold">
            Trip Completed
          </h1>

          <p className="mt-3 text-gray-500">
            Great job! The trip has been completed successfully.
          </p>

        </div>

        {/* Earnings */}

        <div className="mt-10 rounded-2xl bg-green-50 p-6">

          <div className="flex items-center gap-4">

            <FaMoneyBillWave className="text-5xl text-green-600" />

            <div>

              <p className="text-gray-500">
                Trip Earnings
              </p>

              <h2 className="text-3xl font-bold text-green-700">
                UGX {Number(ride?.fare || 0).toLocaleString()}
              </h2>

            </div>

          </div>

        </div>

        {/* Summary */}

        <div className="mt-8 rounded-2xl border p-6 space-y-5">

          <div className="flex justify-between">
            <span className="text-gray-500">Ride Type</span>
            <strong>{ride?.ride_type}</strong>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">Pickup</span>
            <strong>{ride?.pickup_name}</strong>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">Destination</span>
            <strong>{ride?.destination_name}</strong>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">Distance</span>
            <strong>{ride?.distance} km</strong>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">Duration</span>
            <strong>{ride?.duration}</strong>
          </div>

        </div>

        {/* Buttons */}

        <button
          onClick={backToDashboard}
          className="mt-10 flex w-full items-center justify-center gap-3 rounded-2xl bg-blue-600 py-4 text-lg font-bold text-white hover:bg-blue-700"
        >
          <FaHome />
          Back to Dashboard
        </button>

        <button
          onClick={goOnlineAgain}
          className="mt-4 flex w-full items-center justify-center gap-3 rounded-2xl border border-gray-300 py-4 text-lg font-bold hover:bg-gray-100"
        >
          <FaMotorcycle />
          Go Online Again
        </button>

      </div>

    </div>
  );
}