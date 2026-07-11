
import { useState } from "react";
import MapComponent from "../components/mapcomponent";
import { geocodeLocation } from "../services/geocode";
import { getRoute } from "../services/routeservice";
import { getWeather } from "../services/weatherservice";
import ChatBot from "../components/chatbot";

function Navigation() {
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [vehicle, setVehicle] = useState("car");
  const [routeInfo, setRouteInfo] = useState(null);

  const getWeatherCondition = () => {
    const conditions = [
      "Sunny",
      "Cloudy",
      "Rain",
      "Fog",
    ];

    return conditions[
      Math.floor(Math.random() * conditions.length)
    ];
  };

  const calculateScore = (
    distance,
    time,
    weather
  ) => {
    let score = 100;

    if (distance > 100) score -= 15;
    if (time > 180) score -= 20;
    if (weather === "Rain") score -= 15;
    if (weather === "Fog") score -= 10;

    return score;
  };

  const handleRoute = async () => {
    try {
      const start = await geocodeLocation(source);
      const end = await geocodeLocation(destination);

      const routeData = await getRoute(
        start,
        end,
        vehicle
      );

      const distance =
        routeData.paths[0].distance / 1000;

      const time =
        routeData.paths[0].time / 1000 / 60;

      
const weatherData = await getWeather(
  start.lat,
  start.lon
);

const weather =
  weatherData.weather[0].main;

const temperature =
  weatherData.main.temp;

const humidity =
  weatherData.main.humidity;

const windSpeed =
  weatherData.wind.speed;



      let recommendation = "Car";

      if (weather === "Sunny" && distance < 5)
        recommendation = "Walk";

      if (weather === "Rain")
        recommendation = "Car";

      if (weather === "Cloudy")
        recommendation = "Bike";

      let estimatedCost = 0;

      if (vehicle === "car") {
        estimatedCost = distance * 8;
      } else if (vehicle === "bike") {
        estimatedCost = distance * 3;
      }

      let transportSuggestion = "Car";

      if (distance < 2) {
        transportSuggestion = "Walk";
      } else if (distance < 10) {
        transportSuggestion = "Bike";
      } else if (distance < 300) {
        transportSuggestion = "Car";
      } else if (distance < 800) {
        transportSuggestion = "Train";
      } else {
        transportSuggestion = "Flight";
      }

      const score = calculateScore(
        distance,
        time,
        weather
      );

const history =
  JSON.parse(
    localStorage.getItem("routeHistory")
  ) || [];

history.push({
  source,
  destination,
  vehicle,
  distance: distance.toFixed(2),
  date: new Date().toLocaleString(),
});

localStorage.setItem(
  "routeHistory",
  JSON.stringify(history)
);


      
setRouteInfo({
  
  start,
  end,
  distance: distance.toFixed(2),
  time: time.toFixed(0),
  vehicle,
  weather,
  temperature,
  humidity,
  windSpeed,
  recommendation,
  score,
  estimatedCost:
    estimatedCost.toFixed(0),
  transportSuggestion,
});


    } catch (error) {
      console.error(error);
      alert("Unable to find route");
    }
  };

  const startVoiceNavigation = () => {
    if (!routeInfo) return;

    const speech =
      new SpeechSynthesisUtterance(
        `Starting navigation from ${source} to ${destination}`
      );

    window.speechSynthesis.speak(speech);
  };
  

  return (
    <div style={{ padding: "20px" }}>
      <h2>🧭 IntelliRoute Navigation</h2>

      <input
        type="text"
        placeholder="Source"
        value={source}
        onChange={(e) =>
          setSource(e.target.value)
        }
        style={{
          padding: "10px",
          marginRight: "10px",
        }}
      />

      <input
        type="text"
        placeholder="Destination"
        value={destination}
        onChange={(e) =>
          setDestination(e.target.value)
        }
        style={{
          padding: "10px",
          marginRight: "10px",
        }}
      />

      <select
        value={vehicle}
        onChange={(e) =>
          setVehicle(e.target.value)
        }
        style={{
          padding: "10px",
          marginRight: "10px",
        }}
      >
        <option value="car">🚗 Car</option>
        <option value="bike">🏍 Bike</option>
        <option value="foot">🚶 Walk</option>
      </select>

      <button onClick={handleRoute}>
        Find Route
      </button>

      {routeInfo && (
        <div
          style={{
            marginTop: "20px",
            padding: "15px",
            border: "1px solid #ddd",
            borderRadius: "10px",
          }}
        >
          <h3>Route Details</h3>

          <p>🚗 Vehicle: {routeInfo.vehicle}</p>

          <p>
            📏 Distance: {routeInfo.distance} km
          </p>

          <p>
            ⏱ Travel Time: {routeInfo.time} min
          </p>

         
<p>
  🌦 Weather: {routeInfo.weather}
</p>

<p>
  🌡 Temperature:
  {" "}
  {routeInfo.temperature} °C
</p>

<p>
  💧 Humidity:
  {" "}
  {routeInfo.humidity} %
</p>

<p>
  🌬 Wind Speed:
  {" "}
  {routeInfo.windSpeed} m/s
</p>



          <p>
            🚗 Recommended Vehicle:
            {" "}
            {routeInfo.recommendation}
          </p>

          <p>
            ⭐ Route Score:
            {" "}
            {routeInfo.score}/100
          </p>

          <p>
            💰 Estimated Cost:
            ₹{routeInfo.estimatedCost}
          </p>

          <p>
            🚆 Recommended Transport:
            {" "}
            {routeInfo.transportSuggestion}
          </p>

          <button
            onClick={startVoiceNavigation}
            style={{
              marginTop: "10px",
              padding: "10px",
            }}
          >
            🎤 Start Voice Navigation
          </button>
          
<button
  onClick={() => {
    const favorites =
      JSON.parse(
        localStorage.getItem("favorites")
      ) || [];

    favorites.push({
      source,
      destination,
      vehicle,
    });

    localStorage.setItem(
      "favorites",
      JSON.stringify(favorites)
    );

    alert("Added to Favorites ❤️");
  }}
  style={{
    marginLeft: "10px",
    padding: "10px",
  }}
>
  ❤️ Save Route
</button>


        </div>
      )}

      <br />
<ChatBot />
      <MapComponent
        start={routeInfo?.start}
        end={routeInfo?.end}
      />
    </div>
  );
}

export default Navigation;

