import { useRef, useEffect } from "react";
import * as d3 from "d3";
import { CHART_HEIGHT } from "../utils/layout";
import { formatMillions } from "../utils/format";

// Wraps the one bit of imperative D3 DOM manipulation this app needs:
// drawing tick lines/labels for a linear scale.
export default function PyramidAxis({ scale, transform, tickCount = 6 }) {
  const ref = useRef(null);

  useEffect(() => {
    const axis = d3
      .axisBottom(scale)
      .tickSize(CHART_HEIGHT + 5)
      .ticks(tickCount)
      .tickFormat(formatMillions);
    d3.select(ref.current).call(axis);
  }, [scale, tickCount]);

  return <g className="axis-group" ref={ref} transform={transform} />;
}
