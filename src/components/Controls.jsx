import YearButtons from "./YearButtons";
import PlayButton from "./PlayButton";
import RegionSelect from "./RegionSelect";
import { YEARS, REGIONS } from "../data/populationData";

export default function Controls({
  year,
  onYearSelect,
  isPlaying,
  onTogglePlay,
  region,
  onRegionChange,
}) {
  return (
    <div id="controls">
      <YearButtons years={YEARS} activeYear={year} onSelect={onYearSelect} />
      {/* <PlayButton isPlaying={isPlaying} onToggle={onTogglePlay} /> */}
      <RegionSelect
        regions={REGIONS}
        value={region}
        onChange={onRegionChange}
      />
    </div>
  );
}
