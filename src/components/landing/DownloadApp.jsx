import {
  FaGooglePlay,
  FaApple,
  FaMobileAlt,
} from "react-icons/fa";

export default function DownloadApp() {
  return (
    <section
      id="download"
      className="py-24 bg-gradient-to-r from-blue-700 to-indigo-700 text-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Side */}
          <div>

            <span className="inline-flex items-center rounded-full bg-white/20 px-4 py-2 font-medium">
              <FaMobileAlt className="mr-2" />
              Mobile App
            </span>

            <h2 className="mt-8 text-5xl font-bold leading-tight">
              Take BlessRide
              <br />
              Everywhere You Go
            </h2>

            <p className="mt-6 text-xl text-blue-100 leading-8">
              Book rides, request deliveries, pay with your wallet,
              and track every trip directly from your phone.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">

              <button className="flex items-center gap-3 rounded-xl bg-black px-6 py-4 hover:scale-105 transition">
                <FaApple className="text-3xl" />
                <div className="text-left">
                  <p className="text-xs">Download on the</p>
                  <h3 className="font-bold">App Store</h3>
                </div>
              </button>

              <button className="flex items-center gap-3 rounded-xl bg-green-600 px-6 py-4 hover:scale-105 transition">
                <FaGooglePlay className="text-3xl" />
                <div className="text-left">
                  <p className="text-xs">Get it on</p>
                  <h3 className="font-bold">Google Play</h3>
                </div>
              </button>

            </div>

          </div>

          {/* Right Side */}
          <div className="flex justify-center">

            <div className="w-80 rounded-[40px] bg-white p-4 shadow-2xl">

              <div className="rounded-[32px] bg-gray-100 h-[620px] flex flex-col justify-center items-center">

                <FaMobileAlt className="text-8xl text-blue-600" />

                <h3 className="mt-8 text-3xl font-bold text-gray-900">
                  BlessRide
                </h3>

                <p className="mt-4 text-center text-gray-600 px-8">
                  Ride • Deliver • Pay
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}