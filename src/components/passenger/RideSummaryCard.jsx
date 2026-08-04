import {
  FaMapMarkerAlt,
  FaMotorcycle,
  FaCarSide,
  FaTruck,
  FaMoneyBillWave,
  FaChevronRight,
} from "react-icons/fa";

function getRideIcon(type) {
  switch (type) {
    case "boda":
      return <FaMotorcycle className="text-blue-600 text-xl" />;

    case "taxi":
      return <FaCarSide className="text-blue-600 text-xl" />;

    case "xl":
      return <FaCarSide className="text-blue-600 text-xl" />;

    case "delivery":
      return <FaTruck className="text-blue-600 text-xl" />;

    default:
      return <FaMotorcycle className="text-blue-600 text-xl" />;
  }
}

function getRideName(type) {
  switch (type) {
    case "boda":
      return "Boda";

    case "taxi":
      return "Taxi";

    case "xl":
      return "XL";

    case "delivery":
      return "Delivery";

    default:
      return "Boda";
  }
}

export default function RideSummaryCard({
  pickup,
  destination,
  rideType,
  distance,
  duration,
  fare,
  paymentMethod = "Cash",
  onChangePayment,
  onBookRide,
}) {
  return (
    <div className="w-full rounded-3xl bg-white shadow-xl p-6">

      <h2 className="text-2xl font-bold mb-6">
        Ride Summary
      </h2>

      {/* Pickup */}
      <div className="flex gap-4 mb-5">

        <FaMapMarkerAlt className="text-green-600 mt-1" />

        <div>
          <p className="text-sm text-gray-500">
            Pickup
          </p>

          <p className="font-semibold">
            {pickup?.name || "Select pickup"}
          </p>
        </div>

      </div>

      {/* Destination */}
      <div className="flex gap-4 mb-6">

        <FaMapMarkerAlt className="text-red-600 mt-1" />

        <div>
          <p className="text-sm text-gray-500">
            Destination
          </p>

          <p className="font-semibold">
            {destination?.name ||
              "Select destination"}
          </p>
        </div>

      </div>

      <hr className="my-4" />

      {/* Ride */}
      <div className="flex justify-between items-center py-3">

        <div className="flex items-center gap-3">

          {getRideIcon(rideType)}

          <span className="font-medium">
            Ride Type
          </span>

        </div>

        <span className="font-bold capitalize">
          {getRideName(rideType)}
        </span>

      </div>

      {/* Distance */}
      <div className="flex justify-between py-3">

        <span className="text-gray-600">
          Distance
        </span>

        <span className="font-semibold">
          {distance || "--"}
        </span>

      </div>

      {/* Duration */}
      <div className="flex justify-between py-3">

        <span className="text-gray-600">
          Duration
        </span>

        <span className="font-semibold">
          {duration || "--"}
        </span>

      </div>

      <hr className="my-4" />

      {/* Fare */}
      <div className="flex justify-between items-center py-2">

        <span className="text-lg font-semibold">
          Estimated Fare
        </span>

        <span className="text-2xl font-bold text-blue-600">
          UGX {(fare || 0).toLocaleString()}
        </span>

      </div>

      {/* Payment */}
      <button
        onClick={onChangePayment}
        className="w-full mt-6 border rounded-2xl p-4 flex items-center justify-between hover:bg-gray-50 transition"
      >
        <div className="flex items-center gap-3">

          <FaMoneyBillWave className="text-green-600 text-xl" />

          <div className="text-left">

            <p className="text-sm text-gray-500">
              Payment Method
            </p>

            <p className="font-semibold">
              {paymentMethod}
            </p>

          </div>

        </div>

        <FaChevronRight className="text-gray-400" />

      </button>

      {/* Book Button */}
      <button
        onClick={onBookRide}
        disabled={!pickup || !destination}
        className={`w-full mt-6 py-4 rounded-2xl text-lg font-bold transition
          ${
            pickup && destination
              ? "bg-blue-600 text-white hover:bg-blue-700"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }`}
      >
        Book Ride
      </button>

    </div>
  );
}