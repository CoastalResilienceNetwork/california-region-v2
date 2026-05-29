<template>
  <div></div>
</template>
<script setup>
import * as d3 from 'd3';
import { onMounted, watch } from 'vue';

async function loadCostBenefitCSV(path) {
  return d3.csv(path, (d) => ({
    type: d.type,
    climate: d.climate,
    hazard: d.hazard,
    storm: +d.storm,
    discount: +d.discount,
    net: +d.net,
    ecosystem: +d.ecosystem,
    net_ecosystem: +d.net + +d.ecosystem,
  }));
}

function renderClimateChart({
  container,
  data,
  climateLabels,
  state,
  width = 520,
  height = 260,
  margins = { top: 20, right: 30, bottom: 45, left: 60 },
  onSelectClimate,
}) {
  const w = width - margins.left - margins.right;
  const h = height - margins.top - margins.bottom;

  const filtered = data.filter(
    (d) =>
      d.discount === state.discount &&
      d.storm === state.storm &&
      d.hazard === state.hazard,
  );

  const byType = d3.group(filtered, (d) => d.type);

  // --- SCALES ---
  const x = d3.scalePoint().domain(climateLabels).range([0, w]).padding(0.5);

  const y = d3
    .scaleLinear()
    .domain(
      d3.extent(filtered, (d) =>
        state.includeEcosystem && d.type === 'NBA' ? d.net_ecosystem : d.net,
      ),
    )
    .nice()
    .range([h, 0]);

  // --- SVG ---
  let svg = d3.select(container).select('svg');

  if (svg.empty()) {
    svg = d3
      .select(container)
      .append('svg')
      .attr('width', width)
      .attr('height', height);

    svg
      .append('g')
      .attr('class', 'plot')
      .attr('transform', `translate(${margins.left},${margins.top})`);

    svg.append('g').attr('class', 'x-axis');
    svg.append('g').attr('class', 'y-axis');
  }

  const plot = svg.select('.plot');

  // --- AXES ---
  svg
    .select('.x-axis')
    .attr('transform', `translate(${margins.left},${h + margins.top})`)
    .call(d3.axisBottom(x));

  svg
    .select('.y-axis')
    .attr('transform', `translate(${margins.left},${margins.top})`)
    .transition()
    .call(
      d3
        .axisLeft(y)
        .ticks(6)
        .tickFormat((d) => `$${d}M`),
    );

  // --- LINES ---
  const line = d3
    .line()
    .x((d) => x(d.climate))
    .y((d) => y(d.net));

  const lineEco = d3
    .line()
    .x((d) => x(d.climate))
    .y((d) => y(d.net_ecosystem));

  ['CCA', 'NBA'].forEach((type) => {
    plot
      .selectAll(`.line-${type}`)
      .data([byType.get(type) || []])
      .join('path')
      .attr('class', `line-${type}`)
      .transition()
      .attr('fill', 'none')
      .attr('stroke', type === 'CCA' ? '#923034' : '#30928D')
      .attr('stroke-width', 3)
      .attr('d', (d) =>
        state.includeEcosystem && type === 'NBA' ? lineEco(d) : line(d),
      );
  });

  // --- POINTS ---
  plot
    .selectAll('circle')
    .data(filtered, (d) => `${d.type}-${d.climate}`)
    .join('circle')
    .attr('cx', (d) => x(d.climate))
    .attr('cy', (d) =>
      y(state.includeEcosystem && d.type === 'NBA' ? d.net_ecosystem : d.net),
    )
    .attr('r', (d) => (d.climate === state.climate ? 6 : 4))
    .attr('fill', (d) => (d.type === 'CCA' ? '#923034' : '#30928D'))
    .style('cursor', 'pointer')
    .on('click', (_, d) => onSelectClimate(d.climate))
    .append('title')
    .text((d) => {
      const value =
        state.includeEcosystem && d.type === 'NBA' ? d.net_ecosystem : d.net;
      return `${d.type}: $${value}M`;
    });
}
</script>
