import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SearchForm({ initial = "" }) {
  const [city, setCity] = useState(initial);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) navigate(`/forecast/${encodeURIComponent(city.trim())}`);
  };

  return (
    <form onSubmit={handleSubmit} className="flex justify-center mt-10">
      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter city name..."
        className="border p-2 rounded-l-md w-64"
      />
      <button className="bg-blue-600 text-white px-4 rounded-r-md hover:bg-blue-700">
        Search
      </button>
    </form>
  );
}
