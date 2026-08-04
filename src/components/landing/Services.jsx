import {
  FaMotorcycle,
  FaCarSide,
  FaBox,
  FaWallet,
} from "react-icons/fa";

const services = [
  {
    icon: <FaMotorcycle className="text-5xl text-blue-600" />,
    title: "Boda Ride",
    description: "Affordable and fast motorcycle rides across Uganda.",
  },
  {
    icon: <FaCarSide className="text-5xl text-blue-600" />,
    title: "Taxi",
    description: "Comfortable car rides for everyday travel.",
  },
  {
    icon: <FaBox className="text-5xl text-blue-600" />,
    title: "Delivery",
    description: "Send parcels, documents, and packages safely.",
  },
  {
    icon: <FaWallet className="text-5xl text-blue-600" />,
    title: "Wallet",
    description: "Pay securely with MTN, Airtel, or your BlessRide Wallet.",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">
          <h2 className="text-4xl font-bold text-gray-900">
            Our Services
          </h2>

          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Everything you need to move, deliver and pay—all in one app.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <div
              key={service.title}
              className="rounded-2xl bg-white p-8 shadow hover:shadow-xl transition"
            >
              {service.icon}

              <h3 className="mt-6 text-2xl font-bold">
                {service.title}
              </h3>

              <p className="mt-4 text-gray-600">
                {service.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}