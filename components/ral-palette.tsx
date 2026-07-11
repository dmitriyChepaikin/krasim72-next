"use client";

import { useMemo, useState } from "react";
import { ralColors, ralColorsBySeries, ralSeriesLabels } from "@/lib/ral-colors";

const seriesOrder = ["yellow", "orange", "red", "violet", "blue", "green", "grey", "brown", "white"] as const;

export function RalPalette() {
  const [activeSeries, setActiveSeries] = useState<string>("all");
  const visibleColors = useMemo(() => {
    if (activeSeries === "all") return ralColors;
    return ralColorsBySeries[activeSeries] ?? [];
  }, [activeSeries]);

  return (
    <div className="ral-palette">
      <div className="ral-palette__filters reveal" role="tablist" aria-label="Группы цветов RAL">
        <button type="button" className={activeSeries === "all" ? "is-active" : ""} onClick={() => setActiveSeries("all")} role="tab" aria-selected={activeSeries === "all"}>
          Все ({ralColors.length})
        </button>
        {seriesOrder.map((series) => {
          const count = ralColorsBySeries[series]?.length ?? 0;
          if (!count) return null;
          return (
            <button key={series} type="button" className={activeSeries === series ? "is-active" : ""} onClick={() => setActiveSeries(series)} role="tab" aria-selected={activeSeries === series}>
              {ralSeriesLabels[series].split(" (")[0]} ({count})
            </button>
          );
        })}
      </div>
      {activeSeries !== "all" && (
        <p className="ral-palette__series-label reveal">{ralSeriesLabels[activeSeries]}</p>
      )}
      <div className="ral-palette__grid reveal">
        {visibleColors.map((swatch) => (
          <article className="ral-swatch" key={swatch.code} title={swatch.code}>
            <span className="ral-swatch__chip" style={{ backgroundColor: swatch.hex }} aria-hidden="true" />
            <span className="ral-swatch__code">{swatch.code}</span>
          </article>
        ))}
      </div>
    </div>
  );
}
