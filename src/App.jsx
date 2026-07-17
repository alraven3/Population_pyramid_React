import { useState, useEffect } from "react";
import PyramidChart from "./components/PyramidChart";
import Controls from "./components/Controls";
import { YEARS } from "./data/populationData";
import "./index.css";

export default function App() {
  const [region, setRegion] = useState("Europe");
  const [year, setYear] = useState(2000);
  const [isPlaying, setIsPlaying] = useState(false);

  // Cycle through the four available years while "Play" is active
  useEffect(() => {
    if (!isPlaying) return;
    const id = setInterval(() => {
      setYear((y) => YEARS[(YEARS.indexOf(y) + 1) % YEARS.length]);
    }, 1400);
    return () => clearInterval(id);
  }, [isPlaying]);

  return (
    <div className="pyramid-app">
      <PyramidChart region={region} year={year} />
      <Controls
        year={year}
        onYearSelect={(y) => {
          setIsPlaying(false);
          setYear(y);
        }}
        // isPlaying={isPlaying}
        // onTogglePlay={() => setIsPlaying((p) => !p)}
        region={region}
        onRegionChange={setRegion}
      />
      <p className="caption">
        Data is from the UN&rsquo;s World Population Prospects 2024
      </p>
    </div>
  );
}
