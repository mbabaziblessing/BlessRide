import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

export default function RecentTrips() {
  const [trips, setTrips] = useState([]);

  useEffect(() => {
    loadTrips();
  }, []);

  async function loadTrips() {
    const { data } = await supabase
      .from("ride_requests")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(8);

    setTrips(data || []);
  }

  return (
    <div className="rounded-3xl bg-white p-8 shadow">

      <h2 className="mb-6 text-2xl font-bold">
        Recent Trips
      </h2>

      {trips.length === 0 ? (
        <div className="rounded-xl bg-gray-50 p-10 text-center text-gray-500">
          No recent trips
        </div>
      ) : (
        <div className="overflow-x-auto">

          <table className="w-full">

            <thead>

              <tr className="border-b">

                <th className="py-3 text-left">Passenger</th>

                <th className="py-3 text-left">Pickup</th>

                <th className="py-3 text-left">Destination</th>

                <th className="py-3 text-left">Fare</th>

                <th className="py-3 text-left">Status</th>

              </tr>

            </thead>

            <tbody>

              {trips.map((trip) => (

                <tr
                  key={trip.id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="py-4">
                    {trip.passenger_name || "Passenger"}
                  </td>

                  <td>{trip.pickup_name}</td>

                  <td>{trip.destination_name}</td>

                  <td>
                    UGX {Number(trip.fare || 0).toLocaleString()}
                  </td>

                  <td>

                    <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">

                      {trip.status}

                    </span>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>
      )}

    </div>
  );
}