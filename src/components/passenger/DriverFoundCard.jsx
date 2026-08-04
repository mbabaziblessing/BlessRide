import {
  FaMotorcycle,
  FaPhone,
  FaCommentDots,
  FaStar,
  FaMapMarkerAlt,
  FaCheckCircle,
} from "react-icons/fa";

export default function DriverFoundCard({
  driver = {
    name: "John Ssenfuma",
    rating: 4.9,
    vehicle: "Boda",
    plate: "UFX 123A",
    phone: "+256700123456",
    pickup: "Makerere University",
    eta: "3 mins",
  },

  onCall,
  onMessage,
  onTrack,
}) {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-xl">

      {/* Header */}

      <div className="text-center">

        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100">

          <FaCheckCircle className="text-5xl text-green-600" />

        </div>

        <h2 className="mt-4 text-3xl font-bold text-green-600">
          Driver Found
        </h2>

        <p className="mt-2 text-gray-500">
          Your ride has been accepted.
        </p>

      </div>

      {/* Driver */}

      <div className="mt-8 rounded-2xl border p-5">

        <div className="flex items-center justify-between">

          <div>

            <h3 className="text-2xl font-bold">
              {driver.name}
            </h3>

            <p className="text-gray-500">
              {driver.vehicle}
            </p>

            <p className="mt-1 text-sm text-gray-400">
              Plate: {driver.plate}
            </p>

            <div className="mt-2 flex items-center gap-2">

              <FaStar className="text-yellow-500" />

              <span className="font-semibold">
                {driver.rating}
              </span>

            </div>

          </div>

          <FaMotorcycle className="text-6xl text-blue-600" />

        </div>

      </div>

      {/* Pickup */}

      <div className="mt-6 rounded-2xl bg-gray-50 p-5">

        <div className="flex items-start gap-3">

          <FaMapMarkerAlt className="mt-1 text-red-500 text-xl" />

          <div>

            <p className="text-sm text-gray-500">
              Pickup Location
            </p>

            <h3 className="font-semibold">
              {driver.pickup}
            </h3>

          </div>

        </div>

      </div>

      {/* ETA */}

      <div className="mt-6 rounded-2xl bg-blue-50 p-5 text-center">

        <p className="text-gray-500">
          Driver will arrive in
        </p>

        <h2 className="mt-2 text-4xl font-bold text-blue-600">
          {driver.eta}
        </h2>

      </div>

      {/* Actions */}

      <div className="mt-8 grid grid-cols-3 gap-3">

        <button
          onClick={onCall}
          className="rounded-xl bg-green-600 py-3 font-semibold text-white hover:bg-green-700"
        >
          <div className="flex flex-col items-center gap-2">

            <FaPhone />

            Call

          </div>
        </button>

        <button
          onClick={onMessage}
          className="rounded-xl bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700"
        >
          <div className="flex flex-col items-center gap-2">

            <FaCommentDots />

            Message

          </div>
        </button>

        <button
          onClick={onTrack}
          className="rounded-xl bg-orange-500 py-3 font-semibold text-white hover:bg-orange-600"
        >
          <div className="flex flex-col items-center gap-2">

            <FaMapMarkerAlt />

            Track

          </div>
        </button>

      </div>

    </div>
  );
}