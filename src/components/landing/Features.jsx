import {
  FaShieldAlt,
  FaClock,
  FaMoneyBillWave,
  FaMapMarkedAlt,
  FaHeadset,
  FaMobileAlt,
} from "react-icons/fa";

const features = [
  {
    icon: <FaShieldAlt className="text-5xl text-blue-600" />,
    title: "Safe & Secure",
    description:
      "All drivers are verified to provide safe and reliable transportation.",
  },
  {
    icon: <FaClock className="text-5xl text-blue-600" />,
    title: "24/7 Availability",
    description:
      "Book a ride any time, day or night, from anywhere in Uganda.",
  },
  {
    icon: <FaMoneyBillWave className="text-5xl text-blue-600" />,
    title: "Affordable Pricing",
    description:
      "Transparent pricing with no hidden charges.",
  },
  {
    icon: <FaMapMarkedAlt className="text-5xl text-blue-600" />,
    title: "Live GPS Tracking",
    description:
      "Track your driver and your trip in real time.",
  },
  {
    icon: <FaHeadset className="text-5xl text-blue-600" />,
    title: "24/7 Customer Support",
    description:
      "Our support team is always available to help.",
  },
  {
    icon: <FaMobileAlt className="text-5xl text-blue-600" />,
    title: "Easy Payments",
    description:
      "Pay using MTN MoMo, Airtel Money, Wallet or Bank Card.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">
          <h2 className="text-4xl font-bold text-gray-900">
            Why Choose BlessRide?
          </h2>

          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Designed to make transportation faster, safer and more convenient.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-white rounded-2xl p-8 shadow hover:shadow-xl transition"
            >
              {feature.icon}

              <h3 className="mt-6 text-2xl font-bold">
                {feature.title}
              </h3>

              <p className="mt-4 text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}