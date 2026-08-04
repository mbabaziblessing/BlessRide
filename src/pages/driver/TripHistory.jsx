import { useEffect, useState } from "react";
import { getDriverHistory } from "../../services/historyService";

export default function DriverTripHistory() {
  const driverId = localStorage.getItem("driverId");

  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTrips();
  }, []);

  async function loadTrips() {
    const { data, error } =
      await getDriverHistory(driverId);

    if (error) {
      console.error(error);
    } else {
      setTrips(data || []);
    }

    setLoading(false);
  }

  const totalEarnings = trips.reduce(
    (sum, trip) => sum + Number(trip.driver_earnings || 0),
    0
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-5xl mx-auto">

        <h1 className="text-3xl font-bold">
          Driver Trip History
        </h1>

        <div className="mt-6 rounded-2xl bg-green-600 p-6 text-white shadow">

          <h2 className="text-xl font-semibold">
            Total Earnings
          </h2>

          <p className="mt-2 text-4xl font-bold">
            UGX {totalEarnings.toLocaleString()}
          </p>

        </div>

        <div className="mt-8 space-y-4">

          {trips.map((trip) => (

            <div
              key={trip.id}
              className="rounded-2xl bg-white p-6 shadow"
            >

              <div className="flex justify-between">

                <div>

                  <h2 className="font-bold">
                    {trip.pickup_name}
                  </h2>

                  <p className="text-gray-400">
                    ↓
                  </p>

                  <h2 className="font-bold">
                    {trip.destination_name}
                  </h2>

                </div>

                <div className="text-right">

                  <p className="font-bold text-green-600">
                    UGX {Number(
                      trip.driver_earnings || 0
                    ).toLocaleString()}
                  </p>

                  <p className="text-sm text-gray-500">
                    {trip.status}
                  </p>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}