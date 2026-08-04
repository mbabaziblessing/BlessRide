export default function BookingConfirmation({
  open,
  pickup,
  destination,
  rideType,
  distance,
  duration,
  fare = 0,
  onConfirm,
  onCancel,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-end justify-center z-50">
      <div className="bg-white w-full max-w-md rounded-t-3xl p-6">

        <h2 className="text-2xl font-bold mb-6">
          Confirm Ride
        </h2>

        <div className="space-y-4">

          <div>
            <p className="text-gray-500 text-sm">
              Pickup
            </p>
            <p className="font-semibold">
              {pickup?.name || "--"}
            </p>
          </div>

          <div>
            <p className="text-gray-500 text-sm">
              Destination
            </p>
            <p className="font-semibold">
              {destination?.name || "--"}
            </p>
          </div>

          <div className="flex justify-between">
            <span>Ride</span>
            <span className="font-semibold capitalize">
              {rideType || "--"}
            </span>
          </div>

          <div className="flex justify-between">
            <span>Distance</span>
            <span>{distance || "--"}</span>
          </div>

          <div className="flex justify-between">
            <span>Duration</span>
            <span>{duration || "--"}</span>
          </div>

          <hr />

          <div className="flex justify-between text-xl font-bold">
            <span>Estimated Fare</span>
            <span className="text-blue-600">
              UGX {Number(fare).toLocaleString()}
            </span>
          </div>

        </div>

        <div className="flex gap-3 mt-8">

          <button
            onClick={onCancel}
            className="flex-1 border border-gray-300 rounded-xl py-3 hover:bg-gray-100 transition"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-3 transition"
          >
            Confirm Ride
          </button>

        </div>

      </div>
    </div>
  );
}