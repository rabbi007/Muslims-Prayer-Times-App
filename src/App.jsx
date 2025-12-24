import CityWisePrayerTimes from "./Components/CityWisePrayerTimes";
import FastingTimes from "./Components/FastingTimes";
import HijriCalendar from "./Components/HijriCalendar";
import PrayerTimes from "./Components/PrayerTimes";
import "./index.css";

function App() {
  return (
    <div>
      <h1>Islamic Prayer & Ramadan Times</h1>
      <PrayerTimes />
      <br />
      <hr />
      <br />
      <HijriCalendar />
      <br />
      <hr />
      <br />
      <FastingTimes />
      <br />
      <hr />
      <br />
      <CityWisePrayerTimes/>
    </div>
  );
}

export default App;
