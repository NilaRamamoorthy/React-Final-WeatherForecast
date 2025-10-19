import React from "react";
import SearchForm from "../components/SearchForm";

export default function Home() {
  return (
    <div className="text-center mt-10">
      <h1 className="text-3xl font-bold text-blue-600">WeatherNow App</h1>
      <p className="text-gray-600 mt-2">
        Find real-time weather updates for any city.
      </p>
      <SearchForm />
    </div>
  );
}
