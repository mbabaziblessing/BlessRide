import {
  FaMoneyBillWave,
  FaWallet,
  FaMobileAlt,
  FaCheckCircle,
} from "react-icons/fa";

const METHODS = [
  {
    id: "cash",
    title: "Cash",
    icon: FaMoneyBillWave,
  },
  {
    id: "wallet",
    title: "BlessRide Wallet",
    icon: FaWallet,
  },
  {
    id: "mobile_money",
    title: "Mobile Money",
    icon: FaMobileAlt,
  },
];

export default function PaymentMethodModal({
  open,
  selected,
  onSelect,
  onClose,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40">

      <div className="w-full max-w-lg rounded-t-3xl bg-white p-6">

        <div className="mb-6 flex items-center justify-between">

          <h2 className="text-2xl font-bold">
            Payment Method
          </h2>

          <button
            onClick={onClose}
            className="text-2xl"
          >
            ✕
          </button>

        </div>

        <div className="space-y-4">

          {METHODS.map((method) => {
            const Icon = method.icon;

            return (
              <button
                key={method.id}
                onClick={() => {
                  onSelect(method.id);
                  onClose();
                }}
                className="flex w-full items-center justify-between rounded-2xl border p-4 hover:bg-gray-50"
              >
                <div className="flex items-center gap-4">

                  <Icon className="text-2xl text-blue-600" />

                  <span className="font-semibold">
                    {method.title}
                  </span>

                </div>

                {selected === method.id && (
                  <FaCheckCircle className="text-green-600 text-xl" />
                )}
              </button>
            );
          })}

        </div>

      </div>

    </div>
  );
}