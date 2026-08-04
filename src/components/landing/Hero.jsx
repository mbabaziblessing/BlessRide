import { Link } from "react-router-dom";
import {
  FaMotorcycle,
  FaCarSide,
  FaBox,
  FaWallet,
  FaArrowRight,
} from "react-icons/fa";

export default function Hero() {
  return (
    <section
      id="home"
      className="bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 text-white"
    >
      <div className="max-w-7xl mx-auto px-6 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-flex items-center rounded-full bg-white/20 px-4 py-2 text-sm font-semibold backdrop-blur">
              🇺🇬 Uganda's Smart Mobility Platform
            </span>

            <h1 className="mt-8 text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
              Ride.
              <br />
              Deliver.
              <br />
              Pay.
            </h1>

            <p className="mt-6 text-xl text-blue-100 leading-8 max-w-xl">
              Book boda rides, taxis, deliveries and make secure digital
              payments from one powerful app.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/register"
                className="flex items-center gap-2 rounded-xl bg-white px-7 py-4 font-semibold text-blue-700"
              >
                Get Started <FaArrowRight />
              </Link>

              <Link
                to="/driver"
                className="rounded-xl border border-white px-7 py-4 font-semibold"
              >
                Become a Driver
              </Link>
            </div>
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-2xl text-gray-900">
            <h2 className="text-3xl font-bold mb-8">Our Services</h2>

            <div className="grid grid-cols-2 gap-5">
              <div className="rounded-2xl border p-6 text-center">
                <FaMotorcycle className="mx-auto text-4xl text-blue-600" />
                <h3 className="mt-4 font-bold">Boda Ride</h3>
              </div>

              <div className="rounded-2xl border p-6 text-center">
                <FaCarSide className="mx-auto text-4xl text-blue-600" />
                <h3 className="mt-4 font-bold">Taxi</h3>
              </div>

              <div className="rounded-2xl border p-6 text-center">
                <FaBox className="mx-auto text-4xl text-blue-600" />
                <h3 className="mt-4 font-bold">Delivery</h3>
              </div>

              <div className="rounded-2xl border p-6 text-center">
                <FaWallet className="mx-auto text-4xl text-blue-600" />
                <h3 className="mt-4 font-bold">Wallet</h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}