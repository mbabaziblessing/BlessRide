import {
  FaMapMarkerAlt,
  FaLocationArrow,
  FaMotorcycle,
  FaRoad,
  FaMoneyBillWave,
  FaClock,
  FaCheck,
  FaTimes,
  FaUserCircle,
} from "react-icons/fa";

export default function RideRequestCard({
  ride = {
    passenger: "Passenger",
    pickup: "Current Location",
    destination: "Destination",
    rideType: "Boda",
    distance: "0 km",
    duration: "0 min",
    fare: 0,
  },
  onAccept,
  onReject,
}) {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-lg">

      {/* Header */}

      <div className="flex items-center gap-4">

        <FaUserCircle className="text-6xl text-blue-600" />

        <div>

          <h2 className="text-2xl font-bold">
            {ride.passenger}
          </h2>

          <p className="text-gray-500">
            New Ride Request
          </p>

        </div>

      </div>

      {/* Ride Details */}

      <div className="mt-8 space-y-5">

        <div className="flex items-start gap-3">

          <FaMapMarkerAlt className="mt-1 text-green-600" />

          <div>
            <p className="text-sm text-gray-500">
              Pickup
            </p>

            <h3 className="font-semibold">
              {ride.pickup}
            </h3>
          </div>

        </div>

        <div className="flex items-start gap-3">

          <FaLocationArrow className="mt-1 text-red-600" />

          <div>
            <p className="text-sm text-gray-500">
              Destination
            </p>

            <h3 className="font-semibold">
              {ride.destination}
            </h3>
          </div>

        </div>

      </div>

      {/* Ride Information */}

      <div className="mt-8 grid grid-cols-2 gap-4">

        <div className="rounded-2xl bg-gray-100 p-4">

          <FaMotorcycle className="text-2xl text-blue-600" />

          <p className="mt-2 text-sm text-gray-500">
            Ride Type
          </p>

          <h3 className="font-bold">
            {ride.rideType}
          </h3>

        </div>

        <div className="rounded-2xl bg-gray-100 p-4">

          <FaRoad className="text-2xl text-green-600" />

          <p className="mt-2 text-sm text-gray-500">
            Distance
          </p>

          <h3 className="font-bold">
            {ride.distance}
          </h3>

        </div>

        <div className="rounded-2xl bg-gray-100 p-4">

          <FaClock className="text-2xl text-orange-500" />

          <p className="mt-2 text-sm text-gray-500">
            Duration
          </p>

          <h3 className="font-bold">
            {ride.duration}
          </h3>

        </div>

        <div className="rounded-2xl bg-gray-100 p-4">

          <FaMoneyBillWave className="text-2xl text-green-600" />

          <p className="mt-2 text-sm text-gray-500">
            Fare
          </p>

          <h3 className="font-bold text-green-700">
            UGX {Number(ride.fare).toLocaleString()}
          </h3>

        </div>

      </div>

      {/* Buttons */}

      <div className="mt-8 grid grid-cols-2 gap-4">

        <button
          onClick={onReject}
          className="flex items-center justify-center gap-2 rounded-2xl bg-red-600 py-4 text-lg font-bold text-white transition hover:bg-red-700"
        >
          <FaTimes />
          Reject
        </button>

        <button
          onClick={onAccept}
          className="flex items-center justify-center gap-2 rounded-2xl bg-green-600 py-4 text-lg font-bold text-white transition hover:bg-green-700"
        >
          <FaCheck />
          Accept
        </button>

      </div>

    </div>
  );
}