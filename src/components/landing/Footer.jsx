import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
  FaPhone,
  FaEnvelope,
  FaLocationDot,
} from "react-icons/fa6";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">

          {/* Company */}
          <div>
            <h2 className="text-3xl font-bold text-white">
              BlessRide
            </h2>

            <p className="mt-4 leading-7">
              Uganda's smart mobility platform for rides,
              deliveries and digital payments.
            </p>

            <div className="flex gap-4 mt-6 text-xl">
              <a href="#" className="hover:text-white">
                <FaFacebookF />
              </a>

              <a href="#" className="hover:text-white">
                <FaInstagram />
              </a>

              <a href="#" className="hover:text-white">
                <FaXTwitter />
              </a>

              <a href="#" className="hover:text-white">
                <FaLinkedinIn />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-4">
              Services
            </h3>

            <ul className="space-y-3">
              <li>Boda Ride</li>
              <li>Taxi</li>
              <li>Package Delivery</li>
              <li>BlessRide Wallet</li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-4">
              Company
            </h3>

            <ul className="space-y-3">
              <li>About Us</li>
              <li>Careers</li>
              <li>Privacy Policy</li>
              <li>Terms & Conditions</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-4">
              Contact
            </h3>

            <div className="space-y-4">

              <div className="flex items-center gap-3">
                <FaPhone />
                <span>+256 XXX XXX XXX</span>
              </div>

              <div className="flex items-center gap-3">
                <FaEnvelope />
                <span>support@blessride.com</span>
              </div>

              <div className="flex items-center gap-3">
                <FaLocationDot />
                <span>Kampala, Uganda</span>
              </div>

            </div>
          </div>

        </div>

        <hr className="my-10 border-gray-700" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">

          <p>
            © {year} BlessRide. All rights reserved.
          </p>

          <p className="text-gray-400">
            Ride • Deliver • Pay
          </p>

        </div>

      </div>
    </footer>
  );
}