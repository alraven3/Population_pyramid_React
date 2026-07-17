export default function YearButtons({ years, activeYear, onSelect }) {
  return (
    <div className="year-buttons" role="group" aria-label="Select year">
      {years.map((y) => (
        <button
          key={y}
          className={"year-button" + (y === activeYear ? " active" : "")}
          onClick={() => onSelect(y)}
        >
          {y}
        </button>
      ))}
    </div>
  );
}
