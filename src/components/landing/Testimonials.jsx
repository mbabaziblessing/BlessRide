import { FaStar } from "react-icons/fa";

const testimonials = [
  {
    name: "Sarah N.",
    role: "Passenger",
    comment:
      "BlessRide makes moving around Kampala simple and reliable. Booking a ride takes only a few seconds.",
  },
  {
    name: "David K.",
    role: "Driver",
    comment:
      "The platform is easy to use and helps me get more customers every day.",
  },
  {
    name: "Grace A.",
    role: "Business Owner",
    comment:
      "Parcel delivery is fast, affordable and I can track every delivery in real time.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">
          <h2 className="text-4xl font-bold text-gray-900">
            What Our Users Say
          </h2>

          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Trusted by passengers, drivers and businesses across Uganda.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {testimonials.map((item) => (
            <div
              key={item.name}
              className="bg-gray-50 rounded-2xl p-8 shadow hover:shadow-xl transition"
            >
              <div className="flex text-yellow-400 mb-4">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>

              <p className="text-gray-600 italic">
                "{item.comment}"
              </p>

              <div className="mt-8">
                <h3 className="font-bold text-lg">
                  {item.name}
                </h3>

                <p className="text-blue-600">
                  {item.role}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}