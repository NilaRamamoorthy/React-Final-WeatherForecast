import { useState, useEffect } from "react";
import axios from "axios";

const BASE = import.meta.env.VITE_OPENWEATHER_BASE;
const KEY = import.meta.env.VITE_OPENWEATHER_KEY;

export default function useWeather(city, units = "metric") {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!city) return;

    const fetchWeather = async () => {
      setLoading(true);
      try {
        const weatherRes = await axios.get(`${BASE}/weather`, {
          params: { q: city, appid: KEY, units },
        });
        const forecastRes = await axios.get(`${BASE}/forecast`, {
          params: { q: city, appid: KEY, units },
        });
        setData({ current: weatherRes.data, forecast: forecastRes.data });
      } catch (err) {
        setError(err.response?.data?.message || "Error fetching data");
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [city, units]);

  return { data, loading, error };
}
