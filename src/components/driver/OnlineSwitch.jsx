export default function OnlineSwitch({
  online,
  onChange,
}) {
  return (
    <div className="flex items-center justify-between bg-white rounded-2xl p-4 shadow mb-6">

      <div>
        <h2 className="font-semibold">
          Driver Status
        </h2>

        <p className="text-sm text-gray-500">
          {online
            ? "You are online"
            : "You are offline"}
        </p>
      </div>

      <button
        onClick={() => onChange(!online)}
        className={`px-5 py-2 rounded-full font-semibold text-white ${
          online
            ? "bg-green-600"
            : "bg-gray-400"
        }`}
      >
        {online ? "ONLINE" : "OFFLINE"}
      </button>

    </div>
  );
}