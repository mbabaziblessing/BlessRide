import { useEffect, useState } from "react";

import DriverHeader from "../../components/driver/DriverHeader";
import OnlineSwitch from "../../components/driver/OnlineSwitch";
import RideRequestCard from "../../components/driver/RideRequestCard";

import {
  getWaitingRides,
  acceptRide,
} from "../../services/driverService";

import { supabase } from "../../lib/supabase";

export default function Home() {
  const [online, setOnline] = useState(true);
  const [rides, setRides] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load waiting rides
  async function loadRides() {
    setLoading(true);

    const { data, error } = await getWaitingRides();

    console.log("=================================");
    console.log("Driver fetched rides:");
    console.log(data);
    console.log("Driver fetch error:");
    console.log(error);
    console.log("=================================");

    if (error) {
      console.error(error);
    } else {
      setRides(data || []);
    }

    setLoading(false);
  }

  // Realtime subscription
  useEffect(() => {
    loadRides();

    const channel = supabase
      .channel("driver-ride-requests")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "ride_requests",
        },
        (payload) => {
          console.log("Realtime update received:");
          console.log(payload);
          loadRides();
        }
      )
      .subscribe((status) => {
        console.log("Realtime Status:", status);
      });

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  // Accept ride
  async function handleAcceptRide(ride) {
    const { error } = await acceptRide(ride.id);

    if (error) {
      console.error(error);
      alert("Failed to accept ride.");
      return;
    }

    alert("Ride Accepted!");

    loadRides();
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <DriverHeader />

      <OnlineSwitch
        online={online}
        onChange={setOnline}
      />

      {!online ? (
        <div className="bg-white rounded-2xl shadow p-8 text-center">
          <h2 className="text-xl font-bold">
            You are Offline
          </h2>

          <p className="text-gray-500 mt-2">
            Turn Online to start receiving ride requests.
          </p>
        </div>
      ) : loading ? (
        <div className="bg-white rounded-2xl shadow p-8 text-center">
          <p className="text-lg font-semibold">
            Loading ride requests...
          </p>
        </div>
      ) : rides.length === 0 ? (
        <div className="bg-white rounded-2xl shadow p-8 text-center">
          <h2 className="text-xl font-bold">
            No Ride Requests
          </h2>

          <p className="text-gray-500 mt-2">
            Waiting for passengers...
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {rides.map((ride) => (
            <RideRequestCard
              key={ride.id}
              ride={ride}
              onAccept={handleAcceptRide}
            />
          ))}
        </div>
      )}
    </div>
  );
}