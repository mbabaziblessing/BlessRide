import {
  FaMotorcycle,
  FaCarSide,
  FaBox,
  FaWallet,
  FaMapMarkerAlt,
  FaClock,
  FaUserCircle,
} from "react-icons/fa";

export default function PassengerDashboard() {
  return (
    <div className="min-h-screen bg-gray-100">

      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-2xl font-bold text-blue-600">
              BlessRide
            </h1>
            <p className="text-gray-500">
              Welcome back 👋
            </p>
          </div>

          <FaUserCircle className="text-4xl text-blue-600" />
        </div>
      </header>

      {/* Content */}
      <div className="max-w-7xl mx-auto p-6 space-y-8">

        {/* Wallet */}
        <div className="rounded-2xl bg-blue-600 p-6 text-white shadow-xl">
          <p className="text-blue-100">Wallet Balance</p>

          <h2 className="mt-2 text-4xl font-bold">
            UGX 0
          </h2>

          <button className="mt-6 rounded-lg bg-white px-5 py-3 font-semibold text-blue-600">
            Top Up Wallet
          </button>
        </div>

        {/* Services */}
        <div>

          <h2 className="mb-5 text-2xl font-bold">
            Book a Service
          </h2>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">

            <div className="rounded-2xl bg-white p-6 shadow hover:shadow-lg cursor-pointer">
              <FaMotorcycle className="text-4xl text-blue-600" />
              <h3 className="mt-4 text-xl font-bold">
                Boda Ride
              </h3>
              <p className="mt-2 text-gray-500">
                Fast motorcycle transport.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow hover:shadow-lg cursor-pointer">
              <FaCarSide className="text-4xl text-blue-600" />
              <h3 className="mt-4 text-xl font-bold">
                Taxi
              </h3>
              <p className="mt-2 text-gray-500">
                Comfortable city rides.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow hover:shadow-lg cursor-pointer">
              <FaBox className="text-4xl text-blue-600" />
              <h3 className="mt-4 text-xl font-bold">
                Delivery
              </h3>
              <p className="mt-2 text-gray-500">
                Send packages safely.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow hover:shadow-lg cursor-pointer">
              <FaWallet className="text-4xl text-blue-600" />
              <h3 className="mt-4 text-xl font-bold">
                Wallet
              </h3>
              <p className="mt-2 text-gray-500">
                Pay using BlessRide Wallet.
              </p>
            </div>

          </div>

        </div>

        {/* Recent Trips */}
        <div>

          <h2 className="mb-5 text-2xl font-bold">
            Recent Trips
          </h2>

          <div className="rounded-2xl bg-white p-6 shadow">

            <div className="flex items-center justify-between border-b pb-4">

              <div className="flex items-center gap-4">
                <FaMapMarkerAlt className="text-blue-600 text-2xl" />

                <div>
                  <h3 className="font-bold">
                    Makerere → Kampala Road
                  </h3>

                  <p className="text-gray-500">
                    UGX 8,000
                  </p>
                </div>

              </div>

              <div className="flex items-center gap-2 text-gray-500">
                <FaClock />
                Today
              </div>

            </div>

            <div className="mt-5 text-center text-gray-400">
              More trip history coming soon...
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}