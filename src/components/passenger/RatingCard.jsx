import { useState } from "react";
import {
  FaStar,
  FaUserCircle,
  FaMotorcycle,
  FaCommentDots,
} from "react-icons/fa";

export default function RatingCard({
  driver = {
    name: "John Ssenfuma",
    vehicle: "Boda",
    plate: "UFX 123A",
  },
  onSubmit,
}) {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  function submitRating() {
    if (onSubmit) {
      onSubmit({
        rating,
        comment,
      });
    }
  }

  return (
    <div className="rounded-3xl bg-white shadow-lg p-6">

      {/* Header */}

      <div className="text-center">

        <FaUserCircle className="mx-auto text-6xl text-blue-600" />

        <h2 className="mt-4 text-3xl font-bold">
          Rate Your Driver
        </h2>

        <p className="mt-2 text-gray-500">
          Thank you for riding with BlessRide.
        </p>

      </div>

      {/* Driver */}

      <div className="mt-8 rounded-2xl border p-5">

        <div className="flex items-center gap-4">

          <FaMotorcycle className="text-4xl text-blue-600" />

          <div>

            <h3 className="text-xl font-bold">
              {driver.name}
            </h3>

            <p className="text-gray-500">
              {driver.vehicle}
            </p>

            <p className="text-sm text-gray-400">
              {driver.plate}
            </p>

          </div>

        </div>

      </div>

      {/* Stars */}

      <div className="mt-8">

        <h3 className="text-center text-lg font-semibold">
          How was your trip?
        </h3>

        <div className="mt-5 flex justify-center gap-4">

          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              onClick={() => setRating(star)}
            >
              <FaStar
                className={`text-5xl transition ${
                  star <= rating
                    ? "text-yellow-400"
                    : "text-gray-300"
                }`}
              />
            </button>
          ))}

        </div>

        <p className="mt-4 text-center text-lg font-semibold">

          {rating === 5 && "⭐⭐⭐⭐⭐ Excellent"}

          {rating === 4 && "⭐⭐⭐⭐ Very Good"}

          {rating === 3 && "⭐⭐⭐ Good"}

          {rating === 2 && "⭐⭐ Fair"}

          {rating === 1 && "⭐ Poor"}

        </p>

      </div>

      {/* Comment */}

      <div className="mt-8">

        <div className="mb-3 flex items-center gap-2">

          <FaCommentDots className="text-blue-600" />

          <span className="font-semibold">
            Leave a Comment
          </span>

        </div>

        <textarea
          rows={5}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Tell us about your ride..."
          className="w-full rounded-xl border p-4 outline-none focus:border-blue-600"
        />

      </div>

      {/* Submit */}

      <button
        onClick={submitRating}
        className="mt-8 w-full rounded-2xl bg-blue-600 py-4 text-lg font-bold text-white hover:bg-blue-700"
      >
        Submit Rating
      </button>

    </div>
  );
}