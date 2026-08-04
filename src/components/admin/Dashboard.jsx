import DashboardHeader from "../../components/admin/DashboardHeader";
import StatsCards from "../../components/admin/StatsCards";
import RideStatusCards from "../../components/admin/RideStatusCards";
import QuickActions from "../../components/admin/QuickActions";
import RecentTrips from "../../components/admin/RecentTrips";
import LiveMapCard from "../../components/admin/LiveMapCard";
import OnlineDriversTable from "../../components/admin/OnlineDriversTable";
import ActiveTripsTable from "../../components/admin/ActiveTripsTable";
import LiveNotifications from "../../components/admin/LiveNotifications";
import RevenueAnalytics from "../../components/admin/RevenueAnalytics";
import RevenueChart from "../../components/admin/RevenueChart";
import NewUsersAnalytics from "../../components/admin/NewUsersAnalytics";
import RideTypeAnalytics from "../../components/admin/RideTypeAnalytics"; // ✅ ADDED THIS IMPORT
import RecentTrips from "../../components/admin/RecentTrips";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-100">

      <DashboardHeader />

      <div className="mx-auto max-w-7xl space-y-8 p-8">

        <StatsCards
          drivers={0}
          onlineDrivers={0}
          passengers={0}
          activePassengers={0}
          trips={0}
          todayTrips={0}
          revenue={0}
        />

        <RideStatusCards
          waiting={0}
          progress={0}
          completed={0}
          cancelled={0}
        />

        <QuickActions />

        <RecentTrips />
        
        <RecentTrips />
        
        <LiveMapCard />

        <OnlineDriversTable />

        <ActiveTripsTable />

        <LiveNotifications />

        <RevenueAnalytics />

        <RevenueChart />

        <NewUsersAnalytics />

        {/* ✅ ADDED: RideTypeAnalytics Component */}
        <RideTypeAnalytics />

      </div>

    </div>
  );
}