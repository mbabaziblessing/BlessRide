import { useState } from "react";

import RideSummaryCard from "../../components/passenger/RideSummaryCard";
import PaymentMethodModal from "../../components/passenger/PaymentMethodModal";

export default function PassengerBookingPage() {
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  // Temporary booking data
  const booking = {
    pickup: "Current Location",
    destination: "Kampala Road",
    rideType: "Boda",
    distance: "5.4 km",
    duration: "12 mins",
    fare: 7500,
  };

  function getPaymentName() {
    switch (paymentMethod) {
      case "wallet":
        return "BlessRide Wallet";

      case "mobile_money":
        return "Mobile Money";

      default:
        return "Cash";
    }
  }

  function handleBookRide() {
    alert("Next: Searching for Driver...");
  }

  return (
    <div className="min-h-screen bg-gray-100">

      <div className="bg-blue-600 p-6 text-white">

        <h1 className="text-3xl font-bold">
          Confirm Ride
        </h1>

        <p className="mt-2 text-blue-100">
          Review your booking before requesting a driver.
        </p>

      </div>

      <div className="mx-auto max-w-3xl p-6">

        <RideSummaryCard
          pickup={booking.pickup}
          destination={booking.destination}
          rideType={booking.rideType}
          distance={booking.distance}
          duration={booking.duration}
          fare={booking.fare}
        />

        <div className="mt-6 rounded-2xl bg-white p-5 shadow">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-gray-500">
                Payment Method
              </p>

              <h3 className="mt-1 text-lg font-bold">
                {getPaymentName()}
              </h3>

            </div>

            <button
              onClick={() => setShowPaymentModal(true)}
              className="rounded-lg bg-blue-600 px-5 py-2 font-semibold text-white"
            >
              Change
            </button>

          </div>

        </div>

        <button
          onClick={handleBookRide}
          className="mt-8 w-full rounded-2xl bg-green-600 py-4 text-lg font-bold text-white hover:bg-green-700"
        >
          Request Driver
        </button>

      </div>

      <PaymentMethodModal
        open={showPaymentModal}
        selected={paymentMethod}
        onSelect={setPaymentMethod}
        onClose={() => setShowPaymentModal(false)}
      />

    </div>
  );
}