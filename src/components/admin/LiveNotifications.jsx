import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

export default function LiveNotifications() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const channel = supabase
      .channel("admin-notifications")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "ride_requests",
        },
        (payload) => {
          let message = "";

          switch (payload.new?.status) {
            case "waiting":
              message = "🚖 New ride request received.";
              break;

            case "accepted":
              message = `✅ ${payload.new.driver_name || "A driver"} accepted a ride.`;
              break;

            case "arriving":
              message = "📍 Driver arrived at pickup.";
              break;

            case "in_progress":
              message = "🛣️ Trip started.";
              break;

            case "completed":
              message = "🏁 Trip completed.";
              break;

            case "cancelled":
              message = "❌ Ride cancelled.";
              break;

            default:
              return;
          }

          setNotifications((prev) => [
            {
              id: Date.now(),
              message,
              time: new Date().toLocaleTimeString(),
            },
            ...prev,
          ]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return (
    <div className="rounded-3xl bg-white p-8 shadow">
      <h2 className="mb-6 text-2xl font-bold">
        Live Notifications
      </h2>

      {notifications.length === 0 ? (
        <p className="text-gray-500">
          Waiting for activity...
        </p>
      ) : (
        <div className="space-y-3">
          {notifications.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border bg-gray-50 p-4"
            >
              <p className="font-medium">
                {item.message}
              </p>

              <p className="mt-1 text-sm text-gray-500">
                {item.time}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}