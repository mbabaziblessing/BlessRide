import {
  FaCheckCircle,
  FaReceipt,
} from "react-icons/fa";

export default function TripCompletedCard({
  onViewReceipt,
}) {
  return (
    <div className="rounded-3xl bg-white p-8 shadow-lg">

      <div className="text-center">

        <FaCheckCircle className="mx-auto text-7xl text-green-500" />

        <h2 className="mt-6 text-3xl font-bold">
          Trip Completed
        </h2>

        <p className="mt-3 text-gray-500">
          Thank you for riding with BlessRide.
        </p>

      </div>

      <button
        onClick={onViewReceipt}
        className="mt-10 flex w-full items-center justify-center gap-3 rounded-2xl bg-blue-600 py-4 text-lg font-bold text-white transition hover:bg-blue-700"
      >
        <FaReceipt />
        View Receipt
      </button>

    </div>
  );
}