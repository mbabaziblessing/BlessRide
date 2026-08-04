import {
  FaMotorcycle,
  FaPhone,
  FaCommentDots,
  FaMapMarkerAlt,
  FaRoute,
  FaClock,
  FaMoneyBillWave,
  FaShieldAlt,
  FaStar,
} from "react-icons/fa";

export default function TripProgressCard({
  driver = {
    name: "John Ssenfuma",
    rating: 4.9,
    vehicle: "Bajaj Boxer",
    plate: "UFX 123A",
    photo: "https://i.pravatar.cc/300?img=12",
  },

  trip = {
    pickup: "Makerere University",
    destination: "Acacia Mall",
    distance: "4.8 km",
    duration: "12 mins",
    fare: 8500,
    status: "On Trip",
  },

  onCall,
  onChat,
  onSOS,
}) {
  return (
    <div className="space-y-6">

      {/* Live Status */}

      <div className="rounded-3xl bg-blue-600 p-6 text-white shadow-xl">

        <p className="text-blue-100">
          Trip Status
        </p>

        <h2 className="mt-2 text-3xl font-bold">
          {trip.status}
        </h2>

      </div>

      {/* Driver */}

      <div className="rounded-3xl bg-white p-6 shadow">

        <div className="flex items-center gap-4">

          <img
            src={driver.photo}
            alt={driver.name}
            className="h-20 w-20 rounded-full object-cover border-4 border-blue-600"
          />

          <div>

            <h2 className="text-2xl font-bold">
              {driver.name}
            </h2>

            <div className="mt-2 flex items-center gap-2">

              <FaStar className="text-yellow-500" />

              <span>{driver.rating}</span>

            </div>

            <p className="mt-2 text-gray-500">
              {driver.vehicle}
            </p>

            <p className="font-bold">
              {driver.plate}
            </p>

          </div>

        </div>

      </div>

      {/* Trip Details */}

      <div className="rounded-3xl bg-white p-6 shadow space-y-5">

        <div className="flex items-start gap-3">

          <FaMapMarkerAlt className="mt-1 text-green-600" />

          <div>

            <p className="text-gray-500 text-sm">
              Pickup
            </p>

            <p className="font-semibold">
              {trip.pickup}
            </p>

          </div>

        </div>

        <div className="flex items-start gap-3">

          <FaMapMarkerAlt className="mt-1 text-red-600" />

          <div>

            <p className="text-gray-500 text-sm">
              Destination
            </p>

            <p className="font-semibold">
              {trip.destination}
            </p>

          </div>

        </div>

        <div className="grid grid-cols-3 gap-4 pt-4">

          <div className="rounded-xl bg-gray-100 p-4 text-center">

            <FaRoute className="mx-auto text-blue-600 text-xl" />

            <p className="mt-2 text-xs text-gray-500">
              Distance
            </p>

            <h3 className="font-bold">
              {trip.distance}
            </h3>

          </div>

          <div className="rounded-xl bg-gray-100 p-4 text-center">

            <FaClock className="mx-auto text-blue-600 text-xl" />

            <p className="mt-2 text-xs text-gray-500">
              Time
            </p>

            <h3 className="font-bold">
              {trip.duration}
            </h3>

          </div>

          <div className="rounded-xl bg-gray-100 p-4 text-center">

            <FaMoneyBillWave className="mx-auto text-blue-600 text-xl" />

            <p className="mt-2 text-xs text-gray-500">
              Fare
            </p>

            <h3 className="font-bold">
              UGX {trip.fare.toLocaleString()}
            </h3>

          </div>

        </div>

      </div>

      {/* Actions */}

      <div className="grid grid-cols-2 gap-4">

        <button
          onClick={onCall}
          className="flex items-center justify-center gap-3 rounded-2xl bg-green-600 py-4 font-bold text-white hover:bg-green-700"
        >
          <FaPhone />
          Call Driver
        </button>

        <button
          onClick={onChat}
          className="flex items-center justify-center gap-3 rounded-2xl bg-blue-600 py-4 font-bold text-white hover:bg-blue-700"
        >
          <FaCommentDots />
          Chat
        </button>

      </div>

      <button
        onClick={onSOS}
        className="flex w-full items-center justify-center gap-3 rounded-2xl bg-red-600 py-4 font-bold text-white hover:bg-red-700"
      >
        <FaShieldAlt />
        Emergency (SOS)
      </button>

    </div>
  );
}