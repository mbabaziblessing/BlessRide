import { useEffect, useState } from "react";
import { getPassengerHistory } from "../../services/historyService";

export default function TripHistory() {
  const passengerId = localStorage.getItem("passengerId");

  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTrips();
  }, []);

  async function loadTrips() {
    const { data, error } =
      await getPassengerHistory(passengerId);

    if (error) {
      console.error(error);
    } else {
      setTrips(data || []);
    }

    setLoading(false);
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading trips...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-4xl mx-auto">

        <h1 className="text-3xl font-bold mb-6">
          My Trips
        </h1>

        {trips.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 shadow text-center">
            No trips yet.
          </div>
        ) : (
          <div className="space-y-4">

            {trips.map((trip) => (
              <div
                key={trip.id}
                className="bg-white rounded-2xl shadow p-6"
              >
                <div className="flex justify-between">

                  <div>
                    <h2 className="font-bold">
                      {trip.pickup_name}
                    </h2>

                    <p className="text-gray-500">
                      ↓
                    </p>

                    <h2 className="font-bold">
                      {trip.destination_name}
                    </h2>
                  </div>

                  <div className="text-right">

                    <p className="font-bold">
                      UGX {Number(trip.fare).toLocaleString()}
                    </p>

                    <p className="text-sm text-gray-500">
                      {trip.status}
                    </p>

                  </div>

                </div>
              </div>
            ))}

          </div>
        )}

      </div>

    </div>
  );
}