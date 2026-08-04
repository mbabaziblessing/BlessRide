import { useState } from "react";

export default function SearchBox({
  placeholder,
  onSelect,
}) {
  const [value, setValue] = useState("");

  function handleBlur() {
    if (!value.trim()) return;

    onSelect({
      name: value,
      lat: 0.347596,
      lng: 32.58252,
    });
  }

  return (
    <input
      type="text"
      value={value}
      placeholder={placeholder}
      className="w-full border rounded-xl p-4"
      onChange={(e) => setValue(e.target.value)}
      onBlur={handleBlur}
    />
  );
}