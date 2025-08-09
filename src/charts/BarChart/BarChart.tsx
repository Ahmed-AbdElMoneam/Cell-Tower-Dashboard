import React, { useRef, useEffect } from "react";
import * as d3 from "d3";
import type { ITowerCount } from "../../types/towerCount";

const BarChart: React.FC<{ data: ITowerCount[] }> = ({ data }) => {
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const width = 1100;
    const height = 500;
    const marginTop = 30;
    const marginRight = 0;
    const marginBottom = 30;
    const marginLeft = 40;

    const svg = d3
      .select(svgRef.current)
      .attr("width", width)
      .attr("height", height)
      .attr("viewBox", [0, 0, width, height])
      .style("max-width", "100%")
      .style("height", "auto");

    const x = d3
      .scaleBand()
      .domain(
        d3.groupSort(
          data,
          ([d]) => -d.count,
          (d) => d.city
        )
      )
      .range([marginLeft, width - marginRight])
      .padding(0.1);

    const chartMaxCount = d3.max(data, (d) => d.count) ?? 0;
    const y = d3
      .scaleLinear()
      .domain([0, chartMaxCount])
      .range([height - marginBottom, marginTop]);

    svg.selectAll("*").remove();

    svg
      .append("g")
      .attr("fill", "#976cf4")
      .selectAll("rect")
      .data(data)
      .join("rect")
      .attr("x", (d) => x(d.city) ?? 0)
      .attr("y", (d) => y(d.count))
      .attr("height", (d) => y(0) - y(d.count))
      .attr("width", x.bandwidth());

    svg
      .append("g")
      .attr("transform", `translate(0,${height - marginBottom})`)
      .call(d3.axisBottom(x).tickSizeOuter(0))
      .attr("style", "font-weight: bold;");

    svg
      .append("g")
      .attr("transform", `translate(${marginLeft},0)`)
      .call(d3.axisLeft(y).tickFormat((y) => Number(y).toFixed()))
      .call((g) => g.select(".domain").remove())
      .call((g) =>
        g
          .append("text")
          .attr("x", -marginLeft)
          .attr("y", 10)
          .attr("fill", "currentColor")
          .attr("text-anchor", "start")
          .text("Count")
          .attr("style", "font-weight: bold;")
      );
  }, [data]);

  return <svg ref={svgRef}></svg>;
};

export default BarChart;
