import { useState } from "react";

const methods = [
  {
    id: "mtn",
    name: "MTN MoMo",
    icon: "🟡",
  },
  {
    id: "airtel",
    name: "Airtel Money",
    icon: "🔴",
  },
  {
    id: "cash",
    name: "Cash",
    icon: "💵",
  },
  {
    id: "card",
    name: "Card",
    icon: "💳",
  },
];

export default function PaymentSelector() {
  const [selected, setSelected] = useState("mtn");

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm">

      <h2 className="text-lg font-bold mb-4">
        Payment Method
      </h2>

      <div className="grid grid-cols-2 gap-3">

        {methods.map((method) => (
          <button
            key={method.id}
            onClick={() => setSelected(method.id)}
            className={`rounded-xl border p-4 transition
            ${
              selected === method.id
                ? "border-blue-600 bg-blue-50"
                : "border-gray-200 hover:border-blue-300"
            }`}
          >
            <div className="text-2xl mb-2">
              {method.icon}
            </div>

            <div className="font-medium">
              {method.name}
            </div>

          </button>
        ))}

      </div>

    </div>
  );
}