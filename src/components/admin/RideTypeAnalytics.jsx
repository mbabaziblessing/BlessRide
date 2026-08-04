import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const COLORS = [
  "#2563eb",
  "#16a34a",
  "#f97316",
  "#9333ea",
];

export default function RideTypeAnalytics() {
  const [data, setData] = useState([]);

  useEffect(() => {
    loadRideTypes();
  }, []);

  async function loadRideTypes() {
    const { data: rides, error } = await supabase
      .from("ride_requests")
      .select("ride_type");

    if (error) {
      console.error(error);
      return;
    }

    const counts = {};

    (rides || []).forEach((ride) => {
      const type = ride.ride_type || "Unknown";
      counts[type] = (counts[type] || 0) + 1;
    });

    const chartData = Object.entries(counts).map(
      ([name, value]) => ({
        name,
        value,
      })
    );

    setData(chartData);
  }

  return (
    <div className="rounded-3xl bg-white p-8 shadow">

      <h2 className="mb-6 text-2xl font-bold">
        Ride Type Analytics
      </h2>

      <ResponsiveContainer width="100%" height={350}>
        <PieChart>

          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            outerRadius={120}
            label
          >
            {data.map((entry, index) => (
              <Cell
                key={index}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>

          <Tooltip />

          <Legend />

        </PieChart>
      </ResponsiveContainer>

    </div>
  );
}