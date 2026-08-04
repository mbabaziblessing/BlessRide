import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { updateDriverLocation } from "../../services/locationService";

import {
  FaMotorcycle,
  FaWallet,
  FaRoute,
  FaToggleOn,
  FaToggleOff,
  FaUserCircle,
  FaBell,
  FaMapMarkedAlt,
} from "react-icons/fa";

import {
  goOnline,
  goOffline,
} from "../../services/driverService";

import {
  subscribeToRideRequests,
  unsubscribeRideRequests,
} from "../../services/realtimeRideService";

export default function DriverDashboard() {
  const navigate = useNavigate();

  const [online, setOnline] = useState(false);
  const [loading, setLoading] = useState(false);

  const todayEarnings = 0;
  const completedTrips = 0;
  const walletBalance = 0;

  async function updateCurrentLocation() {
    if (!navigator.geolocation) return;

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const driverId = localStorage.getItem("driverId");

          if (!driverId) return;

          await updateDriverLocation(
            driverId,
            position.coords.latitude,
            position.coords.longitude,
            true
          );
        } catch (err) {
          console.error(err);
        }
      },
      (err) => {
        console.error(err);
      },
      {
        enableHighAccuracy: true,
      }
    );
  }

  useEffect(() => {
    const savedStatus = localStorage.getItem("driverOnline");
    setOnline(savedStatus === "true");
  }, []);

  useEffect(() => {
    if (!online) return;

    updateCurrentLocation();

    const interval = setInterval(() => {
      updateCurrentLocation();
    }, 5000);

    return () => {
      clearInterval(interval);
    };
  }, [online]);

  // ✅ UPDATED: Added driverId to subscribeToRideRequests
  useEffect(() => {
    if (!online) return;

    const driverId = localStorage.getItem("driverId");

    const channel = subscribeToRideRequests(
      driverId,
      (ride) => {
        console.log("New Ride:", ride);

        localStorage.setItem(
          "currentDriverRide",
          ride.id
        );

        navigate("/driver/ride-request");
      }
    );

    return () => {
      unsubscribeRideRequests(channel);
    };
  }, [online, navigate]);

  async function toggleOnlineStatus() {
    try {
      setLoading(true);

      if (online) {
        const { error } = await goOffline();

        if (error) throw error;

        setOnline(false);

        localStorage.setItem(
          "driverOnline",
          "false"
        );
      } else {
        const { error } = await goOnline();

        if (error) throw error;

        setOnline(true);

        localStorage.setItem(
          "driverOnline",
          "true"
        );
      }
    } catch (error) {
      console.error(error);
      alert("Failed to update status.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Header */}

      <div className="bg-blue-600 px-6 py-8 text-white shadow-lg">

        <div className="flex items-center justify-between">

          <div className="flex items-center gap-4">

            <FaUserCircle className="text-6xl" />

            <div>

              <h1 className="text-2xl font-bold">
                Welcome Driver
              </h1>

              <p className="text-blue-100">
                Ready to start earning today?
              </p>

            </div>

          </div>

          <button>

            <FaBell className="text-2xl" />

          </button>

        </div>

      </div>

      <div className="mx-auto max-w-6xl p-6">

        {/* Driver Status */}

        <div className="rounded-3xl bg-white p-6 shadow-md">

          <div className="flex items-center justify-between">

            <div>

              <h2 className="text-2xl font-bold">
                Driver Status
              </h2>

              <p className="mt-2 text-gray-500">
                {online
                  ? "You are online and waiting for ride requests."
                  : "You are offline."}
              </p>

            </div>

            <button
              disabled={loading}
              onClick={toggleOnlineStatus}
              className={`flex items-center gap-3 rounded-full px-6 py-3 font-bold text-white ${
                online
                  ? "bg-green-600"
                  : "bg-gray-600"
              }`}
            >
              {online ? (
                <>
                  <FaToggleOn className="text-3xl" />
                  Online
                </>
              ) : (
                <>
                  <FaToggleOff className="text-3xl" />
                  Offline
                </>
              )}
            </button>

          </div>

        </div>

        {/* Statistics */}

        <div className="mt-6 grid gap-6 md:grid-cols-3">

          <div className="rounded-3xl bg-white p-6 shadow-md">

            <FaWallet className="text-4xl text-green-600" />

            <h3 className="mt-4 text-lg font-semibold">
              Wallet Balance
            </h3>

            <p className="mt-2 text-3xl font-bold">
              UGX {walletBalance.toLocaleString()}
            </p>

          </div>

          <div className="rounded-3xl bg-white p-6 shadow-md">

            <FaRoute className="text-4xl text-blue-600" />

            <h3 className="mt-4 text-lg font-semibold">
              Trips Today
            </h3>

            <p className="mt-2 text-3xl font-bold">
              {completedTrips}
            </p>

          </div>

          <div className="rounded-3xl bg-white p-6 shadow-md">

            <FaMotorcycle className="text-4xl text-orange-500" />

            <h3 className="mt-4 text-lg font-semibold">
              Earnings Today
            </h3>

            <p className="mt-2 text-3xl font-bold">
              UGX {todayEarnings.toLocaleString()}
            </p>

          </div>

        </div>

        {/* Current Ride */}

        <div className="mt-6 rounded-3xl bg-white p-6 shadow-md">

          <div className="flex items-center gap-4">

            <FaMapMarkedAlt className="text-5xl text-blue-600" />

            <div>

              <h2 className="text-2xl font-bold">
                Current Ride
              </h2>

              <p className="mt-2 text-gray-500">
                {online
                  ? "Listening for ride requests..."
                  : "Go online to receive ride requests."}
              </p>

            </div>

          </div>

        </div>

        {/* Quick Actions */}

        <div className="mt-6 grid gap-4 md:grid-cols-2">

          <button
            onClick={() =>
              navigate("/driver/ride-request")
            }
            className="rounded-2xl bg-blue-600 py-4 text-lg font-bold text-white hover:bg-blue-700"
          >
            View Ride Requests
          </button>

          <button className="rounded-2xl bg-green-600 py-4 text-lg font-bold text-white hover:bg-green-700">
            View Earnings
          </button>

        </div>

      </div>

    </div>
  );
}