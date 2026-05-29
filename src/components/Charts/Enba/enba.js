import * as d3 from 'd3';

export async function loadCostBenefitCSV(path) {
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
