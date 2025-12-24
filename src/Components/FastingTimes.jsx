import React, { useState, useEffect } from "react";
import axios from "axios";
// import './FastingTimes.css'; // Importing the CSS for styling

const FastingTimes = () => {
  const [fastingTimes, setFastingTimes] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Define API parameters for getting the fasting times
  const apiKey = "CZ5Mpa7hXYOSqEJxfCF02JrOSgWFbtM2YeH1VFoEhzLIl6kJ"; // Your API key
  const lat = "23.8103"; // Latitude for Dhaka, Bangladesh
  const lon = "90.4125"; // Longitude for Dhaka, Bangladesh
  const method = "3"; // MWL method for prayer time calculation
  const school = "1"; // Hanafi school of thought

  const url = `https://islamicapi.com/api/v1/prayer-time/?lat=${lat}&lon=${lon}&method=${method}&school=${school}&api_key=${apiKey}`;

  useEffect(() => {
    axios
      .get(url)
      .then((response) => {
        console.log("API Response for Fasting Times:", response);

        if (response.data.status === "success" && response.data.data) {
          setFastingTimes({
            sahur: response.data.data.times.Fajr, // Sahur time is the same as Fajr time
            iftar: response.data.data.times.Maghrib, // Iftar time is the same as Maghrib time
            date: response.data.data.date.gregorian.date, // Date
          });
        } else {
          setError("Failed to fetch fasting times");
        }
        setLoading(false);
      })
      .catch((error) => {
        setError("Error fetching fasting times: " + error.message);
        setLoading(false);
      });
  }, []);

  // If loading, show loading message
  if (loading) {
    return <div>Loading fasting times...</div>;
  }

  // If there's an error, show the error message
  if (error) {
    return <div>{error}</div>;
  }

  // Ensure fastingTimes data is available before trying to access it
  if (!fastingTimes) {
    return <div>Fasting times data is unavailable.</div>;
  }

  // Display Sahur and Iftar times when data is fetched
  return (
    <div className="fasting-times-container">
      <h2>Fasting Times</h2>
      <p>
        <strong>Date:</strong> {fastingTimes.date}
      </p>
      <p>
        <strong>Sahur (Fajr):</strong> {fastingTimes.sahur}
      </p>
      <p>
        <strong>Iftar (Maghrib):</strong> {fastingTimes.iftar}
      </p>
    </div>
  );
};

export default FastingTimes;
