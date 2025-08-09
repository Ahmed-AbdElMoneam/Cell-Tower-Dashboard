import React, { useRef, useEffect } from "react";
import * as d3 from "d3";
import type { ITowerStatus } from "../../types/towerStatus";

const PieChart: React.FC<{ data: ITowerStatus[] }> = ({ data }) => {
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const width = 928;
    const height = Math.min(width, 500);
    const radius = Math.min(width, height) / 2 - 1;
    const labelRadius = radius * 0.7;

    const color = d3
      .scaleOrdinal<string>()
      .domain(["active", "offline"])
      .range(["#23969a", "#e65d6a"]);

    const pie = d3
      .pie<ITowerStatus>()
      .sort(null)
      .value((d) => d.value);

    const arc = d3
      .arc<d3.PieArcDatum<ITowerStatus>>()
      .innerRadius(0)
      .outerRadius(radius);

    const arcLabel = d3
      .arc<d3.PieArcDatum<ITowerStatus>>()
      .innerRadius(labelRadius)
      .outerRadius(labelRadius);

    const arcs = pie(data);

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    svg
      .attr("width", width)
      .attr("height", height)
      .attr("viewBox", `${-width / 2} ${-height / 2} ${width} ${height}`)
      .style("max-width", "100%")
      .style("height", "auto")
      .style("font", "26px Ericsson Hilda");

    svg
      .append("g")
      .attr("stroke", "white")
      .selectAll("path")
      .data(arcs)
      .join("path")
      .attr("fill", (d) => color(d.data.status))
      .attr("d", arc)
      .append("title")
      .text((d) => `${d.data.status}: ${d.data.value.toLocaleString("en-US")}`);

    svg
      .append("g")
      .attr("text-anchor", "middle")
      .selectAll("text")
      .data(arcs)
      .join("text")
      .attr("transform", (d) => `translate(${arcLabel.centroid(d)})`)
      .call((text) =>
        text
          .append("tspan")
          .attr("y", "-0.4em")
          .attr("font-weight", "bold")
          .attr("fill", "#242424")
          .text((d) => (d.data.status === "active" ? "Active" : "Offline"))
      )
      .call((text) =>
        text
          .filter((d) => d.endAngle - d.startAngle > 0.25)
          .append("tspan")
          .attr("x", 0)
          .attr("y", "0.7em")
          .attr("font-weight", "bold")
          .attr("fill", "#242424")
          .text((d) => d.data.value.toLocaleString("en-US"))
      );
  }, [data]);

  return <svg ref={svgRef}></svg>;
};

export default PieChart;
