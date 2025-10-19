import React, { useMemo } from "react";

const ForecastCard = React.memo(({ dt_txt, main, weather }) => {
  const date = useMemo(() => new Date(dt_txt).toLocaleString(), [dt_txt]);
  return (
    <div className="p-4 bg-white rounded shadow text-center">
      <p className="text-sm text-gray-500">{date}</p>
      <img
        src={`https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`}
        alt={weather[0].description}
        className="mx-auto"
      />
      <p className="font-semibold">{Math.round(main.temp)}°C</p>
      <p className="text-gray-600">{weather[0].main}</p>
    </div>
  );
});

export default ForecastCard;
