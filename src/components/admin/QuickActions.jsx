import { Link } from "react-router-dom";

const actions = [
  {
    title: "Drivers",
    description: "Manage all drivers",
    route: "/admin/drivers",
  },
  {
    title: "Passengers",
    description: "Manage passengers",
    route: "/admin/passengers",
  },
  {
    title: "Trips",
    description: "View all trips",
    route: "/admin/trips",
  },
  {
    title: "Payments",
    description: "Revenue & commissions",
    route: "/admin/payments",
  },
  {
    title: "Analytics",
    description: "Business insights",
    route: "/admin/analytics",
  },
  {
    title: "Live Map",
    description: "Monitor live rides",
    route: "/admin/map",
  },
];

export default function QuickActions() {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {actions.map((item) => (
        <Link
          key={item.title}
          to={item.route}
          className="rounded-3xl bg-white p-8 shadow-md transition hover:-translate-y-1 hover:shadow-xl"
        >
          <h2 className="text-2xl font-bold">
            {item.title}
          </h2>

          <p className="mt-3 text-gray-500">
            {item.description}
          </p>
        </Link>
      ))}
    </div>
  );
}