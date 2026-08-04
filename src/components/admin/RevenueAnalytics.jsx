import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

export default function RevenueAnalytics() {
  const [stats, setStats] = useState({
    todayRevenue: 0,
    weeklyRevenue: 0, // ✅ ADDED weeklyRevenue
    totalRevenue: 0,
    completedTrips: 0,
    averageFare: 0,
  });

  useEffect(() => {
    loadRevenue();
  }, []);

  async function loadRevenue() {
    const { data, error } = await supabase
      .from("ride_requests")
      .select("fare, status, completed_at");

    if (error) {
      console.error(error);
      return;
    }

    const completed = data.filter(
      (trip) => trip.status === "completed"
    );

    const today = new Date().toDateString();

    // ✅ ADDED: Calculate date 7 days ago
    const todayDate = new Date();
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(todayDate.getDate() - 7);

    const todayCompleted = completed.filter(
      (trip) =>
        trip.completed_at &&
        new Date(trip.completed_at).toDateString() === today
    );

    // ✅ ADDED: Filter trips from last 7 days
    const weeklyCompleted = completed.filter((trip) => {
      if (!trip.completed_at) return false;
      return new Date(trip.completed_at) >= sevenDaysAgo;
    });

    const totalRevenue = completed.reduce(
      (sum, trip) => sum + Number(trip.fare || 0),
      0
    );

    const todayRevenue = todayCompleted.reduce(
      (sum, trip) => sum + Number(trip.fare || 0),
      0
    );

    // ✅ ADDED: Calculate weekly revenue
    const weeklyRevenue = weeklyCompleted.reduce(
      (sum, trip) => sum + Number(trip.fare || 0),
      0
    );

    const averageFare =
      completed.length > 0
        ? totalRevenue / completed.length
        : 0;

    // ✅ UPDATED: Include weeklyRevenue in setStats
    setStats({
      todayRevenue,
      weeklyRevenue,
      totalRevenue,
      completedTrips: completed.length,
      averageFare,
    });
  }

  return (
    <div className="rounded-3xl bg-white p-8 shadow">

      <h2 className="mb-6 text-2xl font-bold">
        Revenue Analytics
      </h2>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-5">

        <div className="rounded-2xl bg-green-50 p-6">
          <p className="text-gray-500">
            Today's Revenue
          </p>
          <h3 className="mt-2 text-3xl font-bold text-green-700">
            UGX {stats.todayRevenue.toLocaleString()}
          </h3>
        </div>

        {/* ✅ ADDED: Weekly Revenue Card */}
        <div className="rounded-2xl bg-cyan-50 p-6">
          <p className="text-gray-500">
            Weekly Revenue
          </p>
          <h3 className="mt-2 text-3xl font-bold text-cyan-700">
            UGX {stats.weeklyRevenue.toLocaleString()}
          </h3>
        </div>

        <div className="rounded-2xl bg-blue-50 p-6">
          <p className="text-gray-500">
            Total Revenue
          </p>
          <h3 className="mt-2 text-3xl font-bold text-blue-700">
            UGX {stats.totalRevenue.toLocaleString()}
          </h3>
        </div>

        <div className="rounded-2xl bg-yellow-50 p-6">
          <p className="text-gray-500">
            Completed Trips
          </p>
          <h3 className="mt-2 text-3xl font-bold text-yellow-700">
            {stats.completedTrips}
          </h3>
        </div>

        <div className="rounded-2xl bg-purple-50 p-6">
          <p className="text-gray-500">
            Average Fare
          </p>
          <h3 className="mt-2 text-3xl font-bold text-purple-700">
            UGX {Math.round(stats.averageFare).toLocaleString()}
          </h3>
        </div>

      </div>

    </div>
  );
}