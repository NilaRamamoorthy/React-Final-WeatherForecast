import React, { Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Loader from "./components/Loader";
import ErrorBoundary from "./components/ErrorBoundary";
import Home from "./pages/Home";

const Forecast = lazy(() => import("./pages/Forecast"));

export default function App() {
  return (
    <ErrorBoundary>
      <Navbar />
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/forecast/:city" element={<Forecast />} />
        </Routes>
      </Suspense>
    </ErrorBoundary>
  );
}
