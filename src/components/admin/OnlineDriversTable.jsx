import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

export default function OnlineDriversTable() {
  const [drivers, setDrivers] = useState([]);

  useEffect(() => {
    loadDrivers();

    const channel = supabase
      .channel("admin-online-drivers")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "drivers",
        },
        loadDrivers
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  async function loadDrivers() {
    const { data, error } = await supabase
      .from("drivers")
      .select("*")
      .eq("is_online", true)
      .order("last_seen", { ascending: false });

    if (!error) {
      setDrivers(data || []);
    }
  }

  return (
    <div className="rounded-3xl bg-white p-8 shadow">

      <h2 className="mb-6 text-2xl font-bold">
        Online Drivers
      </h2>

      {drivers.length === 0 ? (
        <div className="rounded-xl bg-gray-50 p-8 text-center text-gray-500">
          No drivers online.
        </div>
      ) : (
        <div className="overflow-x-auto">

          <table className="w-full">

            <thead>

              <tr className="border-b">

                <th className="py-3 text-left">Driver</th>

                <th className="py-3 text-left">Phone</th>

                <th className="py-3 text-left">Vehicle</th>

                <th className="py-3 text-left">Status</th>

                <th className="py-3 text-left">Latitude</th>

                <th className="py-3 text-left">Longitude</th>

              </tr>

            </thead>

            <tbody>

              {drivers.map((driver) => (

                <tr
                  key={driver.id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="py-4 font-semibold">
                    {driver.name}
                  </td>

                  <td>{driver.phone}</td>

                  <td>{driver.vehicle_type}</td>

                  <td>

                    <span className="rounded-full bg-green-100 px-3 py-1 text-green-700">

                      Online

                    </span>

                  </td>

                  <td>
                    {driver.latitude}
                  </td>

                  <td>
                    {driver.longitude}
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