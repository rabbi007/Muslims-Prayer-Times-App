import React, { useState, useEffect } from "react";
import axios from "axios";

const PrayerTimes = () => {
  const [prayerTimes, setPrayerTimes] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Define API parameters
  const apiKey = "CZ5Mpa7hXYOSqEJxfCF02JrOSgWFbtM2YeH1VFoEhzLIl6kJ"; // Your actual API key
  const lat = "23.8103"; // Latitude for Dhaka, Bangladesh
  const lon = "90.4125"; // Longitude for Dhaka, Bangladesh
  const method = "3"; // MWL method for prayer time calculation
  const school = "1"; // Hanafi school of thought

  const url = `https://islamicapi.com/api/v1/prayer-time/?lat=${lat}&lon=${lon}&method=${method}&school=${school}&api_key=${apiKey}`;

  // Fetch prayer times using useEffect
  useEffect(() => {
    axios
      .get(url)
      .then((response) => {
        console.log("API Response:", response); // Log the full response for troubleshooting

        // Ensure the response has the expected structure
        if (
          response.data.status === "success" &&
          response.data.data &&
          response.data.data.times
        ) {
          setPrayerTimes(response.data.data.times); // Correct access to times data
        } else {
          setError("Failed to fetch prayer times");
        }
        setLoading(false);
      })
      .catch((error) => {
        setError("Error fetching prayer times: " + error.message);
        setLoading(false);
      });
  }, []);

  // If loading, show loading message
  if (loading) {
    return <div>Loading prayer times...</div>;
  }

  // If there's an error, show the error message
  if (error) {
    return <div>{error}</div>;
  }

  // Ensure prayerTimes data is available before trying to access it
  if (!prayerTimes) {
    return <div>Prayer times data is unavailable.</div>;
  }

  // Display prayer times when data is fetched
  return (
    <div>
      <h2>Prayer Times</h2>
      <ul>
        <li>
          <strong>Fajr:</strong> {prayerTimes.Fajr}
        </li>
        <li>
          <strong>Dhuhr:</strong> {prayerTimes.Dhuhr}
        </li>
        <li>
          <strong>Asr:</strong> {prayerTimes.Asr}
        </li>
        <li>
          <strong>Maghrib:</strong> {prayerTimes.Maghrib}
        </li>
        <li>
          <strong>Isha:</strong> {prayerTimes.Isha}
        </li>
      </ul>
    </div>
  );
};

export default PrayerTimes;
