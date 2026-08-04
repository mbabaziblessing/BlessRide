import { FaCheckCircle } from "react-icons/fa";

export default function BookingSuccessModal({
  open,
  fare,
  rideType,
  paymentMethod,
  onContinue,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">

      <div className="w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-2xl">

        <FaCheckCircle className="mx-auto text-7xl text-green-500" />

        <h2 className="mt-6 text-3xl font-bold">
          Booking Confirmed
        </h2>

        <p className="mt-3 text-gray-500">
          Your ride request has been submitted successfully.
        </p>

        <div className="mt-8 rounded-2xl bg-gray-100 p-5 text-left">

          <div className="flex justify-between py-2">
            <span className="text-gray-500">
              Ride Type
            </span>

            <span className="font-semibold">
              {rideType}
            </span>
          </div>

          <div className="flex justify-between py-2">
            <span className="text-gray-500">
              Payment
            </span>

            <span className="font-semibold">
              {paymentMethod}
            </span>
          </div>

          <div className="flex justify-between py-2">
            <span className="text-gray-500">
              Estimated Fare
            </span>

            <span className="font-bold text-blue-600">
              UGX {fare.toLocaleString()}
            </span>
          </div>

        </div>

        <button
          onClick={onContinue}
          className="mt-8 w-full rounded-2xl bg-blue-600 py-4 text-lg font-bold text-white hover:bg-blue-700"
        >
          Find Driver
        </button>

      </div>

    </div>
  );
}