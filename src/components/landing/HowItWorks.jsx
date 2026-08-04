import { FaMapMarkerAlt, FaCarSide, FaCheckCircle } from "react-icons/fa";

const steps = [
  {
    icon: <FaMapMarkerAlt className="text-5xl text-blue-600" />,
    title: "Choose Your Destination",
    description:
      "Enter your pickup and drop-off locations in seconds.",
  },
  {
    icon: <FaCarSide className="text-5xl text-blue-600" />,
    title: "Get Matched",
    description:
      "We'll connect you with the nearest verified driver instantly.",
  },
  {
    icon: <FaCheckCircle className="text-5xl text-blue-600" />,
    title: "Enjoy Your Ride",
    description:
      "Track your trip in real time and pay securely when you arrive.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-gray-900">
            How BlessRide Works
          </h2>

          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Book a ride in three simple steps.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10 mt-16">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="rounded-2xl border p-8 text-center hover:shadow-xl transition"
            >
              <div className="flex justify-center">{step.icon}</div>

              <div className="mt-6 w-10 h-10 mx-auto rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                {index + 1}
              </div>

              <h3 className="mt-6 text-2xl font-bold">
                {step.title}
              </h3>

              <p className="mt-4 text-gray-600">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}