import {
  FaMotorcycle,
  FaPhone,
  FaCommentDots,
  FaMapMarkerAlt,
  FaClock,
} from "react-icons/fa";

export default function DriverArrivingCard({
  driver = {
    name: "John Ssenfuma",
    rating: 4.9,
    vehicle: "Boda",
    plate: "UFX 123A",
    phone: "+256700123456",
    eta: "3 mins",
  },

  onCall,
  onMessage,
}) {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-xl">

      {/* Header */}

      <div className="text-center">

        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-blue-100">

          <FaMotorcycle className="text-4xl text-blue-600" />

        </div>

        <h2 className="mt-4 text-3xl font-bold">
          Driver is Arriving
        </h2>

        <p className="mt-2 text-gray-500">
          Your driver is on the way to your pickup location.
        </p>

      </div>

      {/* Driver Information */}

      <div className="mt-8 rounded-2xl border p-5">

        <div className="flex items-center justify-between">

          <div>

            <h3 className="text-xl font-bold">
              {driver.name}
            </h3>

            <p className="text-gray-500">
              {driver.vehicle}
            </p>

            <p className="mt-1 text-sm text-gray-400">
              Plate: {driver.plate}
            </p>

            <p className="mt-1 text-yellow-500">
              ⭐ {driver.rating}
            </p>

          </div>

          <FaMotorcycle className="text-5xl text-blue-600" />

        </div>

      </div>

      {/* ETA */}

      <div className="mt-6 rounded-2xl bg-blue-50 p-5">

        <div className="flex items-center gap-3">

          <FaClock className="text-2xl text-blue-600" />

          <div>

            <p className="text-sm text-gray-500">
              Estimated Arrival
            </p>

            <h3 className="text-2xl font-bold text-blue-600">
              {driver.eta}
            </h3>

          </div>

        </div>

      </div>

      {/* Pickup */}

      <div className="mt-6 rounded-2xl border p-5">

        <div className="flex items-center gap-3">

          <FaMapMarkerAlt className="text-red-500 text-2xl" />

          <div>

            <p className="text-sm text-gray-500">
              Pickup Location
            </p>

            <h3 className="font-semibold">
              Waiting at your selected pickup point
            </h3>

          </div>

        </div>

      </div>

      {/* Action Buttons */}

      <div className="mt-8 grid grid-cols-2 gap-4">

        <button
          onClick={onCall}
          className="flex items-center justify-center gap-2 rounded-xl bg-green-600 py-4 font-semibold text-white hover:bg-green-700"
        >
          <FaPhone />
          Call Driver
        </button>

        <button
          onClick={onMessage}
          className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 py-4 font-semibold text-white hover:bg-blue-700"
        >
          <FaCommentDots />
          Message
        </button>

      </div>

    </div>
  );
}