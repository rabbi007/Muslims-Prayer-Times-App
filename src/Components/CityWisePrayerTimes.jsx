import React, { useState, useEffect } from 'react';
import axios from 'axios';
// import './CityWisePrayerTimes.css'; // Optional: add your custom styles

const CityWisePrayerTimes = () => {
  const [city, setCity] = useState('');
  const [prayerTimes, setPrayerTimes] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // List of cities with their latitude and longitude
  const cities = [
    { name: 'Dhaka', lat: '23.8103', lon: '90.4125' },
    { name: 'London', lat: '51.5194682', lon: '-0.1360365' },
    { name: 'New York', lat: '40.7128', lon: '-74.0060' },
    { name: 'Paris', lat: '48.8566', lon: '2.3522' },
    { name: 'Sydney', lat: '-33.8688', lon: '151.2093' },
    // Add more cities as needed
  ];

  // Handle city selection change
  const handleCityChange = (event) => {
    setCity(event.target.value);
  };

  useEffect(() => {
    if (!city) return;

    // Get selected city data (latitude and longitude)
    const selectedCity = cities.find((cityObj) => cityObj.name === city);
    if (!selectedCity) return;

    const { lat, lon } = selectedCity;
    
    // Set loading state to true while fetching
    setLoading(true);
    setError(null);

    // Define API parameters
    const apiKey = 'CZ5Mpa7hXYOSqEJxfCF02JrOSgWFbtM2YeH1VFoEhzLIl6kJ'; // Your API key
    const method = '3'; // MWL method for prayer time calculation
    const school = '1'; // Hanafi school of thought

    const url = `https://islamicapi.com/api/v1/prayer-time/?lat=${lat}&lon=${lon}&method=${method}&school=${school}&api_key=${apiKey}`;

    // Fetch prayer times for the selected city
    axios
      .get(url)
      .then((response) => {
        if (response.data.status === 'success' && response.data.data) {
          setPrayerTimes(response.data.data.times); // Set prayer times
        } else {
          setError('Failed to fetch prayer times');
        }
        setLoading(false);
      })
      .catch((error) => {
        setError('Error fetching prayer times: ' + error.message);
        setLoading(false);
      });
  }, [city]); // Run effect when city changes

  return (
    <div className="city-wise-prayer-times-container">
      <h2>City Wise Prayer Times</h2>

      {/* Dropdown to select a city */}
      <div>
        <label htmlFor="city">Select City: </label>
        <select id="city" value={city} onChange={handleCityChange}>
          <option value="">--Select City--</option>
          {cities.map((cityObj) => (
            <option key={cityObj.name} value={cityObj.name}>
              {cityObj.name}
            </option>
          ))}
        </select>
      </div>

      {/* If loading, show loading message */}
      {loading && <p>Loading prayer times...</p>}

      {/* If there's an error, show the error message */}
      {error && <p>{error}</p>}

      {/* If prayer times are fetched, display them */}
      {prayerTimes && (
        <div className="prayer-times">
          <p><strong>Fajr:</strong> {prayerTimes.Fajr}</p>
          <p><strong>Dhuhr:</strong> {prayerTimes.Dhuhr}</p>
          <p><strong>Asr:</strong> {prayerTimes.Asr}</p>
          <p><strong>Maghrib:</strong> {prayerTimes.Maghrib}</p>
          <p><strong>Isha:</strong> {prayerTimes.Isha}</p>
        </div>
      )}
    </div>
  );
};

export default CityWisePrayerTimes;
