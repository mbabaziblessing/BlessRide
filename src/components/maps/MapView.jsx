import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  APIProvider,
  Map,
  AdvancedMarker,
  useMap,
} from "@vis.gl/react-google-maps";

import { calculateFare } from "../../utils/fareCalculator";
import { createRideRequest } from "../../services/rideService";
import { assignNearestDriver } from "../../services/nearestDriverService";
import { getETA } from "../../services/mapsService";
import { getDistanceInMeters } from "../../utils/distance"; // ✅ ADDED THIS IMPORT

import { supabase } from "../../lib/supabase"; // ✅ ADDED THIS IMPORT (if not already present)
import {
  subscribeToDriverLocation,
  unsubscribeDriverLocation,
} from "../../services/realtimeLocationService";

import CurrentLocation from "./CurrentLocation";
import Directions from "./Directions";
import DriverMarker from "./DriverMarker";
import AutoZoom from "./AutoZoom";

import BookingCard from "../booking/BookingCard";
import BookingConfirmation from "../booking/BookingConfirmation";

const kampala = {
  lat: 0.347596,
  lng: 32.58252,
};

export default function MapView() {
  const navigate = useNavigate();

  const [location, setLocation] = useState(kampala);

  const [pickup, setPickup] = useState(null);
  const [destination, setDestination] = useState(null);

  const [route, setRoute] = useState(null);
  
  const [driverLocation, setDriverLocation] = useState(null);
  
  const [eta, setEta] = useState(null);

  const [rideType, setRideType] = useState("boda");

  const [showConfirmation, setShowConfirmation] =
    useState(false);

  // Calculate fare
  const fare = route
    ? calculateFare(
        rideType,
        route.distanceKm
      )
    : 0;

  useEffect(() => {
    const rideId = localStorage.getItem("currentRideId");

    if (!rideId) return;

    let channel;

    async function listenForDriver() {
      const { data: ride } = await supabase
        .from("ride_requests")
        .select("driver_id")
        .eq("id", rideId)
        .single();

      if (!ride?.driver_id) return;

      channel = subscribeToDriverLocation(
        ride.driver_id,
        (driver) => {
          setDriverLocation({
            lat: driver.latitude,
            lng: driver.longitude,
          });
        }
      );
    }

    listenForDriver();

    return () => {
      if (channel) {
        unsubscribeDriverLocation(channel);
      }
    };
  }, []);

  useEffect(() => {
    if (!driverLocation || !pickup) return;

    async function calculateETA() {
      try {
        const result = await getETA(
          driverLocation,
          {
            lat: pickup.lat,
            lng: pickup.lng,
          }
        );

        setEta(result);
      } catch (err) {
        console.error(err);
      }
    }

    calculateETA();

    const interval = setInterval(
      calculateETA,
      5000
    );

    return () => clearInterval(interval);
  }, [driverLocation, pickup]);

  // ✅ ADDED: Driver arrival detection
  useEffect(() => {
    if (!driverLocation || !pickup) return;

    const distance = getDistanceInMeters(
      driverLocation.lat,
      driverLocation.lng,
      pickup.lat,
      pickup.lng
    );

    if (distance <= 30) {
      const rideId = localStorage.getItem("currentRideId");

      if (!rideId) return;

      supabase
        .from("ride_requests")
        .update({
          status: "arrived",
        })
        .eq("id", rideId);
    }
  }, [driverLocation, pickup]);

  function handleBookRide() {
    if (!pickup || !destination) {
      alert(
        "Please select both pickup and destination."
      );
      return;
    }

    if (!route) {
      alert(
        "Please wait while the route is being calculated."
      );
      return;
    }

    setShowConfirmation(true);
  }

  async function confirmRide() {
    if (!pickup || !destination) {
      alert(
        "Pickup and destination are required."
      );
      return;
    }

    if (!route) {
      alert(
        "Route has not finished calculating."
      );
      return;
    }

    try {
      const rideData = {
        passenger_id: null,

        pickup_name: pickup.name,
        pickup_lat: pickup.lat,
        pickup_lng: pickup.lng,

        destination_name: destination.name,
        destination_lat: destination.lat,
        destination_lng: destination.lng,

        ride_type: rideType,

        distance: route.distanceKm,

        duration: route.durationText,

        fare: calculateFare(
          rideType,
          route.distanceKm
        ),

        payment_method: "cash",

        status: "waiting",
      };

      const { data, error } =
        await createRideRequest(rideData);

      if (error) throw error;

      await assignNearestDriver(
        data.id,
        pickup.lat,
        pickup.lng
      );

      console.log(
        "Ride Created Successfully",
        data
      );

      // Save current ride for realtime tracking
      localStorage.setItem(
        "currentRideId",
        data.id
      );

      alert(
        "Ride request sent successfully!"
      );

      setShowConfirmation(false);

      // Clear booking
      setPickup(null);
      setDestination(null);
      setRoute(null);
      setRideType("boda");

      // Go to Searching screen
      navigate("/passenger/searching");

    } catch (error) {
      console.error(error);

      alert(
        "Failed to request ride."
      );
    }
  }

  return (
    <APIProvider
      apiKey={
        import.meta.env
          .VITE_GOOGLE_MAPS_API_KEY
      }
      libraries={["places"]}
    >
      <CurrentLocation
        onLocationFound={setLocation}
      />

      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100vh",
        }}
      >
        {/* Booking Card */}

        <div
          style={{
            position: "absolute",
            top: 20,
            left: 20,
            zIndex: 100,
            width: 360,
            maxHeight: "92vh",
            overflowY: "auto",
            background: "#fff",
            padding: 20,
            borderRadius: 16,
            boxShadow: "0 10px 25px rgba(0,0,0,.15)",
          }}
        >
          <BookingCard
            pickup={pickup}
            destination={destination}
            onPickupSelect={setPickup}
            onDestinationSelect={
              setDestination
            }
            rideType={rideType}
            onRideTypeChange={
              setRideType
            }
            distance={
              route?.distanceText || "--"
            }
            duration={
              route?.durationText || "--"
            }
            fare={fare}
            onBookRide={
              handleBookRide
            }
          />

          {eta && (
            <div
              style={{
                marginTop: 12,
                padding: 12,
                background: "#EFF6FF",
                borderRadius: 12,
                fontWeight: "bold",
              }}
            >
              🚲 Driver ETA: {eta.durationText}
              <br />
              📍 Distance: {eta.distanceText}
            </div>
          )}
        </div>

        <Map
          center={
            pickup
              ? {
                  lat: pickup.lat,
                  lng: pickup.lng,
                }
              : location
          }
          zoom={16}
          mapId="DEMO_MAP_ID"
          gestureHandling="greedy"
        >
          {/* Current Location */}

          <AdvancedMarker
            position={location}
          />

          {/* Pickup */}

          {pickup && (
            <AdvancedMarker
              position={{
                lat: pickup.lat,
                lng: pickup.lng,
              }}
            />
          )}

          {/* Destination */}

          {destination && (
            <AdvancedMarker
              position={{
                lat: destination.lat,
                lng: destination.lng,
              }}
            />
          )}

          {/* Driver Location Marker */}
          {driverLocation && (
            <DriverMarker
              position={driverLocation}
            />
          )}

          {/* Route */}

          <Directions
            pickup={pickup}
            destination={destination}
            onRoute={setRoute}
          />

          <AutoZoom
            pickup={
              pickup
                ? {
                    lat: pickup.lat,
                    lng: pickup.lng,
                  }
                : null
            }
            destination={
              destination
                ? {
                    lat: destination.lat,
                    lng: destination.lng,
                  }
                : null
            }
            driver={driverLocation}
          />
        </Map>
      </div>

      <BookingConfirmation
        open={showConfirmation}
        pickup={pickup}
        destination={destination}
        rideType={rideType}
        distance={
          route?.distanceText || "--"
        }
        duration={
          route?.durationText || "--"
        }
        fare={fare}
        onCancel={() =>
          setShowConfirmation(false)
        }
        onConfirm={confirmRide}
      />
    </APIProvider>
  );
}