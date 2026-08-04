const rides = [
  {
    id: "boda",
    name: "Boda",
    icon: "🏍️",
    time: "2 min",
  },
  {
    id: "taxi",
    name: "Taxi",
    icon: "🚕",
    time: "5 min",
  },
  {
    id: "xl",
    name: "XL",
    icon: "🚐",
    time: "7 min",
  },
  {
    id: "delivery",
    name: "Delivery",
    icon: "📦",
    time: "4 min",
  },
];

export default function RideOptions({
  rideType,
  onRideTypeChange,
}) {
  return (
    <div>
      <h3 className="font-semibold mb-3">
        Choose Ride
      </h3>

      <div className="space-y-3">
        {rides.map((ride) => (
          <button
            key={ride.id}
            onClick={() => onRideTypeChange(ride.id)}
            className={`w-full flex items-center justify-between rounded-xl border p-4 transition ${
              rideType === ride.id
                ? "border-blue-600 bg-blue-50"
                : "border-gray-200 hover:bg-gray-50"
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">
                {ride.icon}
              </span>

              <div className="text-left">
                <p className="font-semibold">
                  {ride.name}
                </p>

                <p className="text-sm text-gray-500">
                  Arrives in {ride.time}
                </p>
              </div>
            </div>

            {rideType === ride.id && (
              <span className="text-blue-600 font-bold">
                ✓
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}