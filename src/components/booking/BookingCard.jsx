import SearchBox from "../maps/SearchBox";
import RideOptions from "./RideOptions";
import FareCard from "./FareCard";
import PaymentSelector from "./PaymentSelector";
import BookRideButton from "./BookRideButton";

export default function BookingCard({
  pickup,
  destination,
  onPickupSelect,
  onDestinationSelect,

  rideType,
  onRideTypeChange,

  distance,
  duration,
  fare,

  onBookRide,
}) {
  return (
    <div className="bg-white rounded-3xl shadow-2xl p-6 w-full max-w-md">
      <h1 className="text-2xl font-bold mb-6">
        Book a Ride
      </h1>

      {/* Pickup */}
      <div className="mb-4">
        <label className="block text-sm font-medium mb-2">
          Pickup Location
        </label>

        <SearchBox
          placeholder="Choose pickup location"
          onSelect={onPickupSelect}
        />

        {pickup && (
          <p className="text-sm text-green-600 mt-2">
            📍 {pickup.name}
          </p>
        )}
      </div>

      {/* Destination */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2">
          Destination
        </label>

        <SearchBox
          placeholder="Where are you going?"
          onSelect={onDestinationSelect}
        />

        {destination && (
          <p className="text-sm text-blue-600 mt-2">
            📍 {destination.name}
          </p>
        )}
      </div>

      <div className="space-y-6">
        {/* Ride Type */}
        <RideOptions
          rideType={rideType}
          onRideTypeChange={onRideTypeChange}
        />

        {/* Fare */}
        <FareCard
          distance={distance}
          duration={duration}
          fare={fare}
        />

        {/* Payment */}
        <PaymentSelector />

        {/* Book Ride */}
        <BookRideButton
          onClick={onBookRide}
        />
      </div>
    </div>
  );
}