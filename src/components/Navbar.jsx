import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between">
      <Link to="/" className="font-bold text-xl">WeatherNow</Link>
      <p className="text-sm opacity-80">Get weather updates instantly</p>
    </nav>
  );
}
