import { useMemo } from "react";
import { REGIONS, DATA_ROWS } from "../data/populationData";
import { ageSortKey } from "../utils/format";

/**
 * Returns the age-bracket rows for one year + region, sorted oldest-first
 * (so the pyramid draws with the oldest cohort at the top).
 */
export function usePyramidData(year, region) {
  return useMemo(() => {
    const regionIdx = REGIONS.indexOf(region);
    return DATA_ROWS.filter((r) => r[0] === year && r[1] === regionIdx)
      .map((r) => ({ age: r[2], male: r[3], female: r[4] }))
      .sort((a, b) => ageSortKey(a.age) - ageSortKey(b.age))
      .reverse();
  }, [year, region]);
}
