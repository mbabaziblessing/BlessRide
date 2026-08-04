import { AdvancedMarker } from "@vis.gl/react-google-maps";
import { FaMotorcycle } from "react-icons/fa";

export default function DriverMarker({ position }) {
  if (!position) return null;

  return (
    <AdvancedMarker position={position}>
      <div
        style={{
          background: "#2563eb",
          color: "white",
          width: 42,
          height: 42,
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          border: "3px solid white",
          boxShadow: "0 4px 10px rgba(0,0,0,.35)",
        }}
      >
        <FaMotorcycle size={20} />
      </div>
    </AdvancedMarker>
  );
}