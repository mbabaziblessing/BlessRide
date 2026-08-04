import MapView from "../../components/maps/MapView";
export default function Booking() {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-blue-600 text-white p-6">
        <h1 className="text-3xl font-bold">
          Book a Ride
        </h1>

        <p className="mt-2">
          Google Maps Test
        </p>
      </div>

      <div className="max-w-6xl mx-auto p-6">
        <div className="bg-white rounded-xl shadow overflow-hidden">
          <MapView />
        </div>
      </div>
    </div>
  );
}