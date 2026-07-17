import { BAR_HEIGHT, CENTER_OFFSET } from "../utils/layout";

export default function PyramidBars({ data, maleScale, femaleScale, compact }) {
  return (
    <g className="bars">
      {data.map((d, i) => {
        // In compact mode, drop every other age label and enlarge the ones
        // that remain — proportional viewBox scaling alone shrinks text
        // uniformly, so thinning labels out is what actually keeps them legible.
        const showLabel = !compact || i % 2 === 0;

        return (
          <g
            key={d.age}
            className="bar-group"
            transform={`translate(0, ${i * BAR_HEIGHT})`}
          >
            <g transform={`translate(${-CENTER_OFFSET}, 0)`}>
              <rect
                className="bar-rect"
                x={femaleScale(d.female)}
                width={-femaleScale(d.female)}
                height={BAR_HEIGHT - 1}
                fill="#a71930"
              />
            </g>
            <g transform={`translate(${CENTER_OFFSET}, 0)`}>
              <rect
                className="bar-rect"
                x={0}
                width={maleScale(d.male)}
                height={BAR_HEIGHT - 1}
                fill="#30ced8"
              />
            </g>
            {showLabel && (
              <text
                className={"age-label" + (compact ? " age-label-compact" : "")}
                y="14"
              >
                {d.age}
              </text>
            )}
          </g>
        );
      })}
    </g>
  );
}
