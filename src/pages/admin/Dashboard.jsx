import DashboardHeader from "../../components/admin/DashboardHeader";
import StatsCards from "../../components/admin/StatsCards";
import RideStatusCards from "../../components/admin/RideStatusCards";
import QuickActions from "../../components/admin/QuickActions";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-100">

      <DashboardHeader />

      <div className="mx-auto max-w-7xl p-8 space-y-8">

        <div className="bg-green-600 text-white p-6 rounded-xl">
          Dashboard Works
        </div>

        <StatsCards
          drivers={0}
          onlineDrivers={0}
          passengers={0}
          activePassengers={0}
          trips={0}
          todayTrips={0}
          revenue={0}
        />

      </div>
          <QuickActions /> 
    </div>
  );
}