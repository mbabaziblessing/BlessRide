import {
  FaMotorcycle,
  FaSearch,
  FaTimesCircle,
} from "react-icons/fa";

export default function SearchingDriver({
  rideType = "Boda Ride",
  pickup = "Current Location",
  destination = "Destination",
  fare = 0,
  onCancel,
}) {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-xl">

      {/* Header */}

      <div className="text-center">

        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-blue-100 animate-pulse">

          <FaSearch className="text-5xl text-blue-600" />

        </div>

        <h2 className="mt-6 text-3xl font-bold">
          Searching for Driver...
        </h2>

        <p className="mt-2 text-gray-500">
          Please wait while we find the nearest available driver.
        </p>

      </div>

      {/* Searching Animation */}

      <div className="mt-8 flex justify-center">

        <div className="flex items-center gap-4">

          <div className="h-4 w-4 animate-bounce rounded-full bg-blue-600"></div>

          <div
            className="h-4 w-4 animate-bounce rounded-full bg-blue-600"
            style={{ animationDelay: "0.2s" }}
          ></div>

          <div
            className="h-4 w-4 animate-bounce rounded-full bg-blue-600"
            style={{ animationDelay: "0.4s" }}
          ></div>

        </div>

      </div>

      {/* Ride Details */}

      <div className="mt-8 rounded-2xl border p-5">

        <div className="flex items-center gap-3">

          <FaMotorcycle className="text-3xl text-blue-600" />

          <div>

            <h3 className="text-xl font-bold">
              {rideType}
            </h3>

            <p className="text-gray-500">
              Finding the nearest driver...
            </p>

          </div>

        </div>

        <div className="mt-6 space-y-4">

          <div>

            <p className="text-sm text-gray-500">
              Pickup
            </p>

            <h4 className="font-semibold">
              {pickup}
            </h4>

          </div>

          <div>

            <p className="text-sm text-gray-500">
              Destination
            </p>

            <h4 className="font-semibold">
              {destination}
            </h4>

          </div>

          <div>

            <p className="text-sm text-gray-500">
              Estimated Fare
            </p>

            <h4 className="text-2xl font-bold text-blue-600">
              UGX {fare.toLocaleString()}
            </h4>

          </div>

        </div>

      </div>

      {/* Status */}

      <div className="mt-6 rounded-2xl bg-blue-50 p-5 text-center">

        <p className="text-gray-600">
          Looking for nearby drivers...
        </p>

        <p className="mt-2 text-sm text-gray-500">
          This usually takes less than 30 seconds.
        </p>

      </div>

      {/* Cancel */}

      <button
        onClick={onCancel}
        className="mt-8 flex w-full items-center justify-center gap-3 rounded-2xl bg-red-600 py-4 text-lg font-bold text-white hover:bg-red-700"
      >
        <FaTimesCircle />

        Cancel Request
      </button>

    </div>
  );
}