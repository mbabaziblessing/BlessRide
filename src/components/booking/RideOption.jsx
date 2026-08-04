export default function RideOption({
  icon,
  title,
  subtitle,
  price,
  selected,
  onClick,
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full p-4 rounded-2xl border transition-all duration-200 text-left
      ${
        selected
          ? "border-blue-600 bg-blue-50 shadow-lg"
          : "border-gray-200 hover:border-blue-300 hover:shadow"
      }`}
    >
      <div className="flex items-center justify-between">

        <div className="flex items-center gap-4">

          <div className="text-3xl">
            {icon}
          </div>

          <div>
            <h3 className="font-semibold text-lg">
              {title}
            </h3>

            <p className="text-gray-500 text-sm">
              {subtitle}
            </p>
          </div>

        </div>

        <div className="text-right">

          <div className="font-bold text-blue-700">
            {price}
          </div>

        </div>

      </div>
    </button>
  );
}