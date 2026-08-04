import {
  FaRocket,
  FaCar,
  FaCheckSquare,
  FaTimesCircle,
} from "react-icons/fa";

export default function RideStatusCards({
  waiting = 0,
  progress = 0,
  completed = 0,
  cancelled = 0,
}) {
  const statuses = [
    {
      title: "Waiting",
      value: waiting,
      icon: <FaRocket />,
      bg: "bg-yellow-50",
      border: "border-yellow-300",
      color: "text-yellow-700",
    },
    {
      title: "In Progress",
      value: progress,
      icon: <FaCar />,
      bg: "bg-blue-50",
      border: "border-blue-300",
      color: "text-blue-700",
    },
    {
      title: "Completed",
      value: completed,
      icon: <FaCheckSquare />,
      bg: "bg-green-50",
      border: "border-green-300",
      color: "text-green-700",
    },
    {
      title: "Cancelled",
      value: cancelled,
      icon: <FaTimesCircle />,
      bg: "bg-red-50",
      border: "border-red-300",
      color: "text-red-700",
    },
  ];

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {statuses.map((item) => (
        <div
          key={item.title}
          className={`${item.bg} ${item.border} rounded-2xl border p-6 shadow-sm`}
        >
          <div className="flex items-center justify-between">

            <div>
              <h2 className={`text-4xl font-bold ${item.color}`}>
                {item.value}
              </h2>

              <p className="mt-2 text-gray-600">
                {item.title}
              </p>
            </div>

            <div className={`text-3xl ${item.color}`}>
              {item.icon}
            </div>

          </div>
        </div>
      ))}
    </div>
  );
}