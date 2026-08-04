import { useNavigate } from "react-router-dom";
import ReceiptCard from "../../components/passenger/ReceiptCard";

export default function Receipt() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-lg">
        <ReceiptCard
          onContinue={() =>
            navigate("/passenger/rating")
          }
        />
      </div>
    </div>
  );
}