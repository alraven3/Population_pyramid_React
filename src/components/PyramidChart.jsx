import { useMemo } from "react";
import * as d3 from "d3";
import PyramidAxis from "./PyramidAxis";
import PyramidBars from "./PyramidBars";
import { usePyramidData } from "../hooks/usePyramidData";
import { useContainerWidth } from "../hooks/useContainerWidth";
import { REGION_MAX_POPULATION } from "../data/populationData";
import {
  BAR_WIDTH,
  CENTER_OFFSET,
  VIEWBOX_WIDTH,
  VIEWBOX_HEIGHT,
  COMPACT_BREAKPOINT,
} from "../utils/layout";

export default function PyramidChart({ region, year }) {
  // Real measured pixel width of the chart's container. This is what
  // decides "compact" mode — it reflects whatever space the surrounding
  // page/app actually gives the chart, not the viewBox's internal units.
  const [containerRef, containerWidth] = useContainerWidth(VIEWBOX_WIDTH);
  const compact = containerWidth < COMPACT_BREAKPOINT;

  const maxPopulation = REGION_MAX_POPULATION[region];
  const data = usePyramidData(year, region);

  // These scales are defined in the SVG's fixed internal coordinate system
  // (VIEWBOX_WIDTH/HEIGHT). They never need to change size themselves —
  // the viewBox + CSS width:100% on the <svg> handles scaling the whole
  // drawing (bars, axes, and text together) up or down to fit the container.
  const maleScale = useMemo(
    () => d3.scaleLinear().domain([0, maxPopulation]).range([0, BAR_WIDTH]),
    [maxPopulation]
  );
  const femaleScale = useMemo(
    () => d3.scaleLinear().domain([0, maxPopulation]).range([0, -BAR_WIDTH]),
    [maxPopulation]
  );

  return (
    <div className="pyramid-chart-wrapper" ref={containerRef}>
      <svg
        className="pyramid-svg"
        viewBox={`0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`}
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label={`Population pyramid for ${region} in ${year}`}
      >
        
        <g transform="translate(200, 0)"> {/* it was 20, 0 before and that gave it a left tilt relative to the center of the page... */}
          <g transform="translate(400, 0)">
            <text className="pyramid-title" x="0" y="20">
              {region}&rsquo;s Population by Age and Gender ({year})
            </text>
            <text className="side-label" x="-200" y="55">
              Female
            </text>
            <text className="side-label" x="200" y="55">
              Male
            </text>
            <g transform="translate(0, 60)">
              <PyramidAxis
                scale={femaleScale}
                transform={`translate(${-CENTER_OFFSET}, 0)`}
                tickCount={compact ? 3 : 6}
              />
              <PyramidAxis
                scale={maleScale}
                transform={`translate(${CENTER_OFFSET}, 0)`}
                tickCount={compact ? 3 : 6}
              />
              <PyramidBars
                data={data}
                maleScale={maleScale}
                femaleScale={femaleScale}
                compact={compact}
              />
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}
