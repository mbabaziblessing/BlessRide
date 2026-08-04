import { useNavigate } from "react-router-dom";
import RatingCard from "../../components/passenger/RatingCard";
import { submitRating } from "../../services/rideService";

export default function Rating() {
  const navigate = useNavigate();

  async function handleSubmit({
    rating,
    comment,
  }) {
    const rideId =
      localStorage.getItem("currentRideId");

    if (!rideId) {
      navigate("/passenger");
      return;
    }

    try {
      const { error } = await submitRating(
        rideId,
        rating,
        comment
      );

      if (error) throw error;

      localStorage.removeItem("currentRideId");

      alert("Thank you for your feedback!");

      navigate("/passenger");
    } catch (err) {
      console.error(err);
      alert("Unable to save rating.");
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-lg">
        <RatingCard
          onSubmit={handleSubmit}
        />
      </div>
    </div>
  );
}