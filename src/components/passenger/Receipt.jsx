import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { supabase } from "../../lib/supabase";
import { generateReceipt } from "../../services/receiptService";

export default function Receipt() {
  const navigate = useNavigate();

  const rideId = localStorage.getItem("currentRideId");

  const [receipt, setReceipt] = useState(null);

  useEffect(() => {
    loadReceipt();
  }, []);

  async function loadReceipt() {
    const { data, error } = await supabase
      .from("ride_requests")
      .select("*")
      .eq("id", rideId)
      .single();

    if (error) {
      console.error(error);
      return;
    }

    setReceipt(generateReceipt(data));
  }

  if (!receipt) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading Receipt...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center p-6">

      <div className="w-full max-w-xl rounded-3xl bg-white shadow-xl p-8">

        <h1 className="text-3xl font-bold text-center text-blue-600">
          BlessRide Receipt
        </h1>

        <div className="mt-8 space-y-4">

          <div className="flex justify-between">
            <span>Receipt No.</span>
            <strong>{receipt.receiptNumber}</strong>
          </div>

          <div className="flex justify-between">
            <span>Trip ID</span>
            <strong>{receipt.tripId}</strong>
          </div>

          <div className="flex justify-between">
            <span>Driver</span>
            <strong>{receipt.driver}</strong>
          </div>

          <div className="flex justify-between">
            <span>Vehicle</span>
            <strong>{receipt.vehicle}</strong>
          </div>

          <div className="flex justify-between">
            <span>Plate</span>
            <strong>{receipt.plate}</strong>
          </div>

          <hr />

          <div className="flex justify-between">
            <span>Pickup</span>
            <strong>{receipt.pickup}</strong>
          </div>

          <div className="flex justify-between">
            <span>Destination</span>
            <strong>{receipt.destination}</strong>
          </div>

          <div className="flex justify-between">
            <span>Distance</span>
            <strong>{receipt.distance} km</strong>
          </div>

          <div className="flex justify-between">
            <span>Duration</span>
            <strong>{receipt.duration}</strong>
          </div>

          <hr />

          <div className="flex justify-between">
            <span>Payment Method</span>
            <strong>{receipt.paymentMethod}</strong>
          </div>

          <div className="flex justify-between">
            <span>Fare</span>
            <strong>UGX {receipt.fare.toLocaleString()}</strong>
          </div>

          <div className="flex justify-between">
            <span>Date</span>
            <strong>{receipt.date}</strong>
          </div>

        </div>

        <button
          onClick={() => navigate("/passenger/rating")}
          className="mt-10 w-full rounded-2xl bg-blue-600 py-4 font-bold text-white hover:bg-blue-700"
        >
          Continue to Rating
        </button>

      </div>

    </div>
  );
}