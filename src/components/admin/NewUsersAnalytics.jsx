import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

export default function NewUsersAnalytics() {
  const [stats, setStats] = useState({
    todayDrivers: 0,
    todayPassengers: 0,
    weekDrivers: 0,
    weekPassengers: 0,
  });

  useEffect(() => {
    loadAnalytics();
  }, []);

  async function loadAnalytics() {
    const today = new Date().toDateString();

    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);

    const [
      { data: drivers },
      { data: passengers },
    ] = await Promise.all([
      supabase
        .from("drivers")
        .select("created_at"),

      supabase
        .from("passengers")
        .select("created_at"),
    ]);

    const todayDrivers =
      (drivers || []).filter(
        (d) =>
          new Date(d.created_at).toDateString() === today
      ).length;

    const todayPassengers =
      (passengers || []).filter(
        (p) =>
          new Date(p.created_at).toDateString() === today
      ).length;

    const weekDrivers =
      (drivers || []).filter(
        (d) => new Date(d.created_at) >= weekAgo
      ).length;

    const weekPassengers =
      (passengers || []).filter(
        (p) => new Date(p.created_at) >= weekAgo
      ).length;

    setStats({
      todayDrivers,
      todayPassengers,
      weekDrivers,
      weekPassengers,
    });
  }

  return (
    <div className="rounded-3xl bg-white p-8 shadow">

      <h2 className="mb-6 text-2xl font-bold">
        New Users Analytics
      </h2>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

        <div className="rounded-2xl bg-blue-50 p-6">
          <p className="text-gray-500">
            Drivers Today
          </p>

          <h3 className="mt-2 text-3xl font-bold text-blue-700">
            {stats.todayDrivers}
          </h3>
        </div>

        <div className="rounded-2xl bg-green-50 p-6">
          <p className="text-gray-500">
            Passengers Today
          </p>

          <h3 className="mt-2 text-3xl font-bold text-green-700">
            {stats.todayPassengers}
          </h3>
        </div>

        <div className="rounded-2xl bg-purple-50 p-6">
          <p className="text-gray-500">
            Drivers This Week
          </p>

          <h3 className="mt-2 text-3xl font-bold text-purple-700">
            {stats.weekDrivers}
          </h3>
        </div>

        <div className="rounded-2xl bg-orange-50 p-6">
          <p className="text-gray-500">
            Passengers This Week
          </p>

          <h3 className="mt-2 text-3xl font-bold text-orange-700">
            {stats.weekPassengers}
          </h3>
        </div>

      </div>

    </div>
  );
}