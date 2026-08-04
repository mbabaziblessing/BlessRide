import {
  FaCheckCircle,
  FaMotorcycle,
  FaMapMarkerAlt,
  FaMoneyBillWave,
  FaClock,
  FaArrowRight,
} from "react-icons/fa";

export default function ReceiptCard({
  receipt,
  onContinue,
}) {
  return (
    <div className="bg-white rounded-3xl shadow-xl p-6">

      <div className="text-center">

        <FaCheckCircle className="mx-auto text-6xl text-green-500" />

        <h2 className="mt-4 text-3xl font-bold">
          Trip Completed
        </h2>

        <p className="text-gray-500 mt-2">
          Thank you for riding with BlessRide.
        </p>

      </div>

      <div className="mt-8 space-y-5">

        <div className="flex justify-between">
          <span className="font-semibold">
            Ride ID
          </span>

          <span>{receipt.rideId}</span>
        </div>

        <div className="flex justify-between">
          <span className="font-semibold">
            Date
          </span>

          <span>
            {receipt.date} {receipt.time}
          </span>
        </div>

        <hr />

        <div className="flex gap-3">

          <FaMapMarkerAlt className="text-blue-600 mt-1" />

          <div>

            <p className="font-semibold">
              Pickup
            </p>

            <p className="text-gray-500">
              {receipt.pickup}
            </p>

          </div>

        </div>

        <div className="flex gap-3">

          <FaMapMarkerAlt className="text-red-500 mt-1" />

          <div>

            <p className="font-semibold">
              Destination
            </p>

            <p className="text-gray-500">
              {receipt.destination}
            </p>

          </div>

        </div>

        <hr />

        <div className="flex justify-between">
          <span className="font-semibold">
            Ride Type
          </span>

          <span>{receipt.rideType}</span>
        </div>

        <div className="flex justify-between">
          <span className="font-semibold">
            Distance
          </span>

          <span>{receipt.distance}</span>
        </div>

        <div className="flex justify-between">
          <span className="font-semibold">
            Duration
          </span>

          <span>{receipt.duration}</span>
        </div>

        <hr />

        <div className="flex items-center gap-3">

          <FaMotorcycle className="text-blue-600" />

          <div>

            <p className="font-semibold">
              Driver
            </p>

            <p>
              {receipt.driver.name}
            </p>

            <p className="text-gray-500 text-sm">
              {receipt.driver.vehicle} • {receipt.driver.plate}
            </p>

          </div>

        </div>

        <hr />

        <div className="flex items-center justify-between">

          <div className="flex items-center gap-2">

            <FaMoneyBillWave className="text-green-600" />

            <span>Payment</span>

          </div>

          <span>{receipt.paymentMethod}</span>

        </div>

        <div className="flex items-center justify-between">

          <div className="flex items-center gap-2">

            <FaClock className="text-blue-600" />

            <span>Total Fare</span>

          </div>

          <span className="text-xl font-bold">
            UGX {receipt.fare.toLocaleString()}
          </span>

        </div>

      </div>

      <button
        onClick={onContinue}
        className="mt-8 w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-3"
      >
        Continue

        <FaArrowRight />
      </button>

    </div>
  );
}