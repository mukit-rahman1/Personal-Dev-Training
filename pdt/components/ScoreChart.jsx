'use client';
import { useEffect, useRef } from 'react';
import * as d3 from 'd3';

export default function MultiScoreChart({ frontend, backend, dataSci }) {
  const chartRef = useRef(null);

  useEffect(() => {
    const datasets = [
      { label: "Frontend", ...frontend },
      { label: "Backend", ...backend },
      { label: "DataSci", ...dataSci },
    ];

    const w = 300; //wider
    const h = 200;
    const margin = { top: 20, right: 20, bottom: 20, left: 40 };

    const svg = d3.select(chartRef.current);
    svg.selectAll("*").remove();

    svg.attr("width", w).attr("height", h);

    svg.append("text")
      .attr("x", w / 2)
      .attr("y", 25)
      .attr("text-anchor", "middle")
      .attr("font-size", "16px")
      .attr("font-weight", "bold")
      .style("font-family", "Satoshi-Black")
      .attr("fill", "#333")
      .text("Score Count");

    const barWidth = 40;
    const spacing = 20;
    const totalMax = Math.max(5, d3.max(datasets, d => d.correct + d.wrong));

    const y = d3.scaleLinear()
      .domain([0, totalMax])
      .range([h - margin.bottom, margin.top]);

    datasets.forEach((d, i) => {
      const x = i * (barWidth + spacing) + 50;

      //correct base
      svg.append("rect")
        .attr("x", x)
        .attr("y", y(d.correct))
        .attr("width", barWidth)
        .attr("height", y(0) - y(d.correct))
        .attr("fill", "steelblue");

      //wrong stacked on top if any
      if (d.wrong > 0) {
        svg.append("rect")
          .attr("x", x)
          .attr("y", y(d.correct + d.wrong))
          .attr("width", barWidth)
          .attr("height", y(d.correct) - y(d.correct + d.wrong))
          .attr("fill", "crimson");
      }

      //correct label
      svg.append("text")
        .attr("x", x + barWidth / 2)
        .attr("y", y(d.correct) + 15)
        .attr("text-anchor", "middle")
        .attr("fill", "#fff")
        .style("font-size", "10px")
        .text(d.correct);

      //wrong label
      if (d.wrong > 0) {
        svg.append("text")
          .attr("x", x + barWidth / 2)
          .attr("y", y(d.correct + d.wrong) + 15)
          .attr("text-anchor", "middle")
          .attr("fill", "#fff")
          .style("font-size", "10px")
          .text(d.wrong);
      }

      //label under bar
      svg.append("text")
        .attr("x", x + barWidth / 2)
        .attr("y", h - 5)
        .attr("text-anchor", "middle")
        .attr("fill", "black")
        .style("font-size", "10px")
        .text(d.label);
    });

  }, [frontend, backend, dataSci]);

  return (
    <div style={{
      position: 'fixed',
      bottom: '1rem',
      right: '1rem',
      background: '#fff',
      border: '1px solid #333',
      borderRadius: '8px',
      padding: '0.5rem',
      boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
      zIndex: 9999
    }}>
      <svg ref={chartRef}></svg>
    </div>
  );
}
