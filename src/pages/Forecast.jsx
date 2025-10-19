import React from "react";
import { useParams } from "react-router-dom";
import useWeather from "../hooks/useWeather";
import Loader from "../components/Loader";
import ForecastCard from "../components/ForecastCard";
import SearchForm from "../components/SearchForm";

export default function Forecast() {
  const { city } = useParams();
  const decodedCity = decodeURIComponent(city);
  const { data, loading, error } = useWeather(decodedCity);

  if (loading) return <Loader />;
  if (error)
    return (
      <div className="text-center mt-10 text-red-600">
        <p>{error}</p>
        <SearchForm initial={decodedCity} />
      </div>
    );

  return (
    <div className="max-w-4xl mx-auto p-4">
      <SearchForm initial={decodedCity} />
      {data && (
        <>
          <div className="bg-blue-100 p-6 rounded mt-6 text-center">
            <h2 className="text-2xl font-bold">
              {data.current.name}, {data.current.sys.country}
            </h2>
            <p className="text-lg">
              {data.current.weather[0].description} —{" "}
              {Math.round(data.current.main.temp)}°C
            </p>
          </div>

          <h3 className="text-xl font-semibold mt-6 mb-2">5-Day Forecast</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {data.forecast.list.slice(0, 8).map((item) => (
              <ForecastCard
                key={item.dt}
                dt_txt={item.dt_txt}
                main={item.main}
                weather={item.weather}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
