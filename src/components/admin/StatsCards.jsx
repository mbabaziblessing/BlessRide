import {
  FaMotorcycle,
  FaUsers,
  FaRoute,
  FaMoneyBillWave,
} from "react-icons/fa";

export default function StatsCards({
  drivers = 0,
  onlineDrivers = 0,
  passengers = 0,
  activePassengers = 0,
  trips = 0,
  todayTrips = 0,
  revenue = 0,
}) {
  const cards = [
    {
      title: "Drivers",
      value: drivers,
      subtitle: `${onlineDrivers} Online`,
      icon: <FaMotorcycle className="text-4xl text-white/80" />,
      bg: "from-blue-600 to-blue-500",
    },
    {
      title: "Passengers",
      value: passengers,
      subtitle: `${activePassengers} Active Riders`,
      icon: <FaUsers className="text-4xl text-white/80" />,
      bg: "from-green-600 to-green-500",
    },
    {
      title: "Total Trips",
      value: trips,
      subtitle: `${todayTrips} Today`,
      icon: <FaRoute className="text-4xl text-white/80" />,
      bg: "from-orange-500 to-orange-600",
    },
    {
      title: "Revenue",
      value: `UGX ${Number(revenue).toLocaleString()}`,
      subtitle: "Total Commission",
      icon: <FaMoneyBillWave className="text-4xl text-white/80" />,
      bg: "from-purple-600 to-fuchsia-500",
    },
  ];

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <div
          key={card.title}
          className={`rounded-3xl bg-gradient-to-r ${card.bg} p-6 text-white shadow-xl`}
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-lg">{card.title}</p>

              <h2 className="mt-3 text-5xl font-bold">
                {card.value}
              </h2>

              <p className="mt-3 text-white/80">
                {card.subtitle}
              </p>
            </div>

            {card.icon}
          </div>
        </div>
      ))}
    </div>
  );
}