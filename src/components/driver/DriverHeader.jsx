export default function DriverHeader() {
  return (
    <div className="flex items-center justify-between mb-6">
      <div>
        <h1 className="text-2xl font-bold">
          BlessRide Driver
        </h1>

        <p className="text-gray-500">
          Ready to receive ride requests
        </p>
      </div>

      <div className="bg-blue-600 text-white rounded-full px-4 py-2 font-semibold">
        Driver
      </div>
    </div>
  );
}