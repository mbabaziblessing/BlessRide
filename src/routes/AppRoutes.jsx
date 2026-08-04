import { BrowserRouter, Routes, Route } from "react-router-dom";

// Home
import Home from "../pages/Home";

// Authentication
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

// Booking
import Booking from "../pages/booking/Booking";

// Passenger
import PassengerDashboard from "../pages/passenger/Dashboard";
import SearchingForDriver from "../pages/passenger/SearchingForDriver";
import DriverFound from "../pages/passenger/DriverFound";
import DriverArriving from "../pages/passenger/DriverArriving";
import TripInProgress from "../pages/passenger/TripInProgress";
import TripCompleted from "../pages/passenger/TripCompleted";
import Receipt from "../pages/passenger/Receipt";
import Rating from "../pages/passenger/Rating";
import TripHistory from "../pages/passenger/TripHistory";

// Driver
import DriverDashboard from "../pages/driver/Dashboard";
import RideRequest from "../pages/driver/RideRequest";
import NavigatingToPassenger from "../pages/driver/NavigatingToPassenger";
import DriverTripInProgress from "../pages/driver/TripInProgress";
import DriverTripCompleted from "../pages/driver/TripCompleted";

// Rider
import RiderDashboard from "../pages/rider/Dashboard";

// Admin
import AdminDashboard from "../pages/admin/Dashboard";
import Drivers from "../pages/admin/Drivers";
import Passengers from "../pages/admin/Passengers";
import Trips from "../pages/admin/Trips";
import Payments from "../pages/admin/Payments";
import Analytics from "../pages/admin/Analytics";
import LiveMap from "../pages/admin/LiveMap";

// 404
import NotFound from "../pages/NotFound";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Booking */}
        <Route path="/booking" element={<Booking />} />

        {/* Passenger */}
        <Route path="/passenger" element={<PassengerDashboard />} />
        <Route
          path="/passenger/searching"
          element={<SearchingForDriver />}
        />
        <Route
          path="/passenger/driver-found"
          element={<DriverFound />}
        />
        <Route
          path="/passenger/driver-arriving"
          element={<DriverArriving />}
        />
        <Route
          path="/passenger/trip"
          element={<TripInProgress />}
        />
        <Route
          path="/passenger/completed"
          element={<TripCompleted />}
        />
        <Route
          path="/passenger/receipt"
          element={<Receipt />}
        />
        <Route
          path="/passenger/rating"
          element={<Rating />}
        />
        <Route
          path="/passenger/history"
          element={<TripHistory />}
        />

        {/* Driver */}
        <Route
          path="/driver"
          element={<DriverDashboard />}
        />
        <Route
          path="/driver/ride-request"
          element={<RideRequest />}
        />
        <Route
          path="/driver/navigating"
          element={<NavigatingToPassenger />}
        />
        <Route
          path="/driver/trip"
          element={<DriverTripInProgress />}
        />
        <Route
          path="/driver/completed"
          element={<DriverTripCompleted />}
        />

        {/* Rider */}
        <Route
          path="/rider"
          element={<RiderDashboard />}
        />

        {/* Admin */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/drivers" element={<Drivers />} />
        <Route path="/admin/passengers" element={<Passengers />} />
        <Route path="/admin/trips" element={<Trips />} />
        <Route path="/admin/payments" element={<Payments />} />
        <Route path="/admin/analytics" element={<Analytics />} />
        <Route path="/admin/map" element={<LiveMap />} />

        {/* 404 */}
        <Route path="*" element={<NotFound />} />

      </Routes>
    </BrowserRouter>
  );
}