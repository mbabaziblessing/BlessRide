export default function FareCard({
  distance = "--",
  duration = "--",
  fare = 0,
}) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm">
      <h2 className="text-lg font-bold mb-4">
        Estimated Fare
      </h2>

      <div className="space-y-3">

        <div className="flex justify-between">
          <span className="text-gray-500">
            Distance
          </span>

          <span className="font-semibold">
            {distance}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-500">
            Duration
          </span>

          <span className="font-semibold">
            {duration}
          </span>
        </div>

        <hr />

        <div className="flex justify-between items-center">
          <span className="text-lg font-bold">
            Estimated Fare
          </span>

          <span className="text-xl font-bold text-blue-600">
            {fare > 0
              ? `UGX ${fare.toLocaleString()}`
              : "UGX --"}
          </span>
        </div>

      </div>
    </div>
  );
}