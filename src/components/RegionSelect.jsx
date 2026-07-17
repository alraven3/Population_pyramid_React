export default function RegionSelect({ regions, value, onChange }) {
  return (
    <select
      id="region-select"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      {regions.map((r) => (
        <option key={r} value={r}>
          {r}
        </option>
      ))}
    </select>
  );
}
