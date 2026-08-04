export default function RideRequestCard({
  ride,
  onAccept,
}) {
  return (
    <div className="bg-white rounded-2xl shadow p-5 mb-5">

      <div className="mb-4">
        <p className="text-gray-500 text-sm">
          Pickup
        </p>

        <h3 className="font-semibold">
          {ride.pickup_name}
        </h3>
      </div>

      <div className="mb-4">
        <p className="text-gray-500 text-sm">
          Destination
        </p>

        <h3 className="font-semibold">
          {ride.destination_name}
        </h3>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-5">

        <div>
          <p className="text-gray-500 text-sm">
            Ride
          </p>

          <p className="font-semibold capitalize">
            {ride.ride_type}
          </p>
        </div>

        <div>
          <p className="text-gray-500 text-sm">
            Distance
          </p>

          <p className="font-semibold">
            {ride.distance} km
          </p>
        </div>

        <div>
          <p className="text-gray-500 text-sm">
            Fare
          </p>

          <p className="font-bold text-blue-600">
            UGX {Number(ride.fare).toLocaleString()}
          </p>
        </div>

      </div>

      <button
        onClick={() => onAccept(ride)}
        className="w-full bg-blue-600 text-white rounded-xl py-3 font-semibold"
      >
        Accept Ride
      </button>

    </div>
  );
}