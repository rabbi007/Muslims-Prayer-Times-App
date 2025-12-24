import React, { useState, useEffect } from "react";
import axios from "axios";
// import './HijriCalendar.css'; // Import the CSS file

const HijriCalendar = () => {
  const [calendarData, setCalendarData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Define API parameters for getting the date and calendar info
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
        console.log("API Response for Hijri Calendar:", response);

        if (response.data.status === "success" && response.data.data) {
          setCalendarData(response.data.data.date); // Store Hijri and Gregorian data
        } else {
          setError("Failed to fetch calendar data");
        }
        setLoading(false);
      })
      .catch((error) => {
        setError("Error fetching calendar data: " + error.message);
        setLoading(false);
      });
  }, []);

  // If loading, show a loading message
  if (loading) {
    return <div>Loading calendar data...</div>;
  }

  // If there's an error, show the error message
  if (error) {
    return <div>{error}</div>;
  }

  // Ensure calendarData is available before trying to access it
  if (!calendarData) {
    return <div>Calendar data is unavailable.</div>;
  }

  // Display Hijri and Gregorian calendar
  return (
    <div>
      <h2>Hijri Calendar</h2>
      <p>
        <strong>Gregorian Date:</strong> {calendarData.gregorian.date} (
        {calendarData.gregorian.weekday.en}, {calendarData.gregorian.month.en}{" "}
        {calendarData.gregorian.year})
      </p>
      <p>
        <strong>Hijri Date:</strong> {calendarData.hijri.date} (
        {calendarData.hijri.weekday.en}, {calendarData.hijri.month.en}{" "}
        {calendarData.hijri.year} AH)
      </p>
    </div>
  );
};

export default HijriCalendar;
