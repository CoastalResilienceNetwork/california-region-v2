<template>
  <div style="width: 100% !important" class="plugin-enba">
    <div class="q-ma-sm" style="display: flex">
      <div><b>Economics of Nature-Based Adaptation</b></div>
      <div style="position: absolute; right: 0px; top: 0px">
        <q-btn
          flat
          icon="close"
          style="height: 10px; width: 10px"
          @click="ms.minimizePanel()"
        ></q-btn>
      </div>
    </div>
    <q-separator />
    <div class="bg-grey-2">
      <div class="q-pa-md">
        <q-chip
          color="primary"
          text-color="white"
          class="bg-black"
          dense
          style="height: 15px !important"
          >?<q-tooltip
            class="text-body2"
            style="width: 300px; background-color: #ccd5d5; color: #333"
            anchor="center right"
            self="center start"
            >Geographic areas where economic studies on climate adaptation have
            been conducted.</q-tooltip
          ></q-chip
        >
        <b>Select a Region:</b>
        <!-- build rows here -->
        <div class="row q-mt-sm justify-evenly">
          <q-select
            v-model="ms.selectedEnbaRegion"
            :options="regionOptions"
            emit-value
            map-options
            options-dense
            dense
            outlined
            clearable
            class="col-4"
            @update:model-value="ms.updateMapExtent(ms.selectedEnbaRegion)"
          ></q-select>
          <q-btn
            class="bg-grey-9 col-7"
            dense
            flat
            no-caps
            text-color="white"
            :disabled="!ms.selectedEnbaRegion ? true : false"
            icon="description_outlined"
            @click="downloadReport"
          >
            <div class="q-ml-sm">Download Technical Report</div></q-btn
          >
        </div>
        <br />
        <div class="row q-mt-sm justify-evenly">
          <div class="col-4">
            <q-chip
              color="primary"
              text-color="white"
              class="bg-black"
              dense
              style="height: 15px !important"
              >?<q-tooltip
                class="text-body2"
                style="width: 300px; background-color: #ccd5d5; color: #333"
                anchor="center right"
                self="center start"
                >Armoring-based solutions favor protection through construction
                of sea walls, levees, and other shoreline hardening measures.
                Nature-based approaches favor ecosystems for protection
                including restoration of habitat, managed retreat, beach
                nourishment, and/or other natural processes.</q-tooltip
              ></q-chip
            >
            <b>Adaption Strategy:</b>
            <q-select
              v-model="ms.selectedAdaptionStrategy"
              :options="adaptionStrategyOptions"
              class="q-mt-sm"
              map-options
              options-dense
              dense
              clearable
              outlined
              style="width: 90%"
            ></q-select>
            <q-checkbox
              v-model="ms.adaptionStrategyCheckbox"
              size="xs"
              :disable="layerControlDisabled.adaption"
              >view map layer</q-checkbox
            >
          </div>
          <div class="col-4">
            <q-chip
              color="primary"
              text-color="white"
              class="bg-black"
              dense
              style="height: 15px !important"
              >?<q-tooltip
                class="text-body2"
                style="width: 300px; background-color: #ccd5d5; color: #333"
                anchor="center right"
                self="center start"
                >Spatial extent for different coastal hazards that may affect
                coastal assets. Impact zones were used for estimating damages
                and benefits across multiple planning horizons.</q-tooltip
              ></q-chip
            >
            <b>Hazard:</b>
            <q-select
              v-model="ms.selectedEnbaHazard"
              :options="hazardOptions[ms.selectedEnbaRegion]"
              class="q-mt-sm"
              map-options
              options-dense
              dense
              outlined
              clearable
              style="width: 90%"
            ></q-select>
            <q-checkbox
              v-model="ms.hazardCheckbox"
              size="xs"
              :disable="layerControlDisabled.hazard"
              >view map layer</q-checkbox
            >
          </div>
          <div class="col-4">
            <q-chip
              color="primary"
              text-color="white"
              class="bg-black"
              dense
              style="height: 15px !important"
              >?<q-tooltip
                class="text-body2"
                style="width: 300px; background-color: #ccd5d5; color: #333"
                anchor="center right"
                self="center start"
                >Estimated damages for several different classes of coastal
                assets such as built structures, infrastructure, agriculture,
                etc.</q-tooltip
              ></q-chip
            >
            <b>Damage (Estimate):</b>
            <q-select
              v-model="ms.selectedDamage"
              :options="damageOptions[ms.selectedEnbaRegion]"
              class="q-mt-sm"
              map-options
              options-dense
              dense
              outlined
              clearable
              style="width: 90%"
            ></q-select>
            <q-checkbox
              v-model="ms.damageCheckbox"
              size="xs"
              :disable="layerControlDisabled.damage"
              >view map layer</q-checkbox
            >
          </div>
        </div>
        <br />
        <div style="display: flex">
          <div>
            <q-chip
              color="primary"
              text-color="white"
              class="bg-black"
              dense
              style="height: 15px !important"
              >?<q-tooltip
                class="text-body2"
                style="width: 300px; background-color: #ccd5d5; color: #333"
                anchor="center right"
                self="center start"
                >Future planning horizons representing the impact of climate
                change on future damages and benefits.</q-tooltip
              ></q-chip
            >
            <b>Climate Year:</b>
          </div>
          <div style="width: 65%; margin-left: auto; margin-right: auto">
            <q-slider
              v-model="ms.enbaClimateYear"
              :min="1"
              :max="4"
              :step="1"
              :marker-labels="climateYearLabels"
              :disable="!ms.selectedEnbaRegion"
              snap
            ></q-slider>
          </div>
        </div>
        <br />
        <div class="q-mb-lg">
          <div
            style="
              display: flex;
              width: 30%;
              position: absolute;
              right: 15px;
              height: 50px;
            "
          >
            <q-slider
              class="q-mr-sm"
              v-model="ms.enbaOpacity"
              :min="0"
              :max="100"
              :step="1"
              :style="{
                visibility: opacitySliderVisible ? 'visible' : 'hidden',
                width: '35%',
              }"
              id="slr-opacity-slider"
            ></q-slider>
            <div style="display: flex; position: relative; right: 0px">
              <b class="q-ml-xs">Opacity</b>
              <q-btn
                flat
                round
                :ripple="false"
                size="sm"
                text-color="black"
                class="bg-transparent"
                dense
                style="height: 15px !important; right: 0px"
                icon="opacity"
                @click="toggleOpacity()"
              ></q-btn>
            </div>
          </div>
        </div>
      </div>
    </div>
    <br />
    <br />
    <div v-show="ms.selectedEnbaRegion" class="enba-results q-px-sm q-pb-md">
      <div class="results-stat" :style="{ color: resultColor }">
        <div class="results-stat-text">
          net <span>benefits</span> of
          <span class="results-strategy">{{ resultPrimaryStrategy }}</span>
          solutions <b>exceed</b> that of
          <span class="results-strategy-alternative">{{
            resultAltStrategy
          }}</span>
          by
        </div>
        <div class="results-stat-number-container">
          <div class="results-stat-number">{{ resultDiffText }}</div>
        </div>
      </div>

      <div ref="chartContainer" class="enba-chart"></div>

      <div class="legend-div">
        <div
          class="legend-item"
          style="margin-right: 20px"
          title="armoring-based"
        >
          <div class="legend-icon CCA"></div>
          <div class="legend-text">armoring-based</div>
        </div>
        <div class="legend-item" title="nature-based">
          <div class="legend-icon NBA"></div>
          <div class="legend-text">nature-based</div>
        </div>
      </div>

      <div
        class="legend-highlight-div"
        :class="legendHighlightClass"
        :style="{ left: `${legendHighlightLeft}px` }"
      >
        {{ selectedClimateLabel }}
      </div>

      <div class="results-note q-mt-sm">
        <div class="results-note-controls">
          (based on a
          <span class="results-select-wrapper">
            <q-select
              v-model="discountValue"
              :options="discountOptions"
              dense
              outlined
              emit-value
              map-options
              clearable
              options-dense
              class="results-select"
              :disable="discountDisabled"
            />
          </span>
          discount rate and
          <span class="results-select-wrapper">
            <q-select
              v-model="stormValue"
              :options="stormOptions"
              dense
              outlined
              clearable
              emit-value
              map-options
              options-dense
              class="results-select"
              :disable="stormDisabled"
            />
          </span>
          year storm)
        </div>
      </div>

      <div v-if="showEcosystemToggle" class="q-mt-sm ecosystem-toggle-row">
        <q-checkbox
          v-model="includeEcosystem"
          size="xs"
          class="ecosystem-checkbox"
        >
          include benefits from investment in ecosystem services
        </q-checkbox>
      </div>
    </div>
  </div>
</template>
<script setup>
import * as d3 from 'd3';
import { computed, nextTick, onMounted, ref, watch } from 'vue';
import { useMapStore } from '../../store/index';
import defaultCsvUrl from '../Charts/Enba/cost_benefit_default.csv?url';
import montereyCsvUrl from '../Charts/Enba/cost_benefit_monterey.csv?url';
import venturaCsvUrl from '../Charts/Enba/cost_benefit_ventura.csv?url';

const ms = useMapStore();
const opacitySliderVisible = ref(false);
const chartContainer = ref(null);
const chartSvg = ref(null);

const climateLabels = ['Current', '2030', '2060', '2100'];
const chartWidth = 480;
const chartHeight = 250;
const chartMargin = { top: 0, right: 20, bottom: 50, left: 60 };

const chartDataByRegion = ref({
  default: [],
  monterey: [],
  ventura: [],
});

const discountOptions = [
  { label: '1%', value: 1 },
  { label: '3%', value: 3 },
  { label: '5%', value: 5 },
];

const stormOptions = [
  { label: '20', value: 20 },
  { label: '50', value: 50 },
  { label: '75', value: 75 },
  { label: '100', value: 100 },
  { label: '200', value: 200 },
];

const discountValue = ref(3);
const stormValue = ref(100);
const includeEcosystem = ref(true);

const resultDiffText = ref('$0.0M');
const resultColor = ref('#30928D');
const resultPrimaryStrategy = ref('natural');
const resultAltStrategy = ref('armored');
const legendHighlightClass = ref('hNBA');
const legendHighlightLeft = ref(420);

const layerControlDisabled = ref({
  adaption: true,
  hazard: true,
  damage: true,
});

const climateYearLabels = [
  { label: 'Current', value: 1 },
  { label: '2030', value: 2 },
  { label: '2060', value: 3 },
  { label: '2100', value: 4 },
];

const regionOptions = [
  { label: 'Monterey', value: 'monterey' },
  { label: 'Ventura', value: 'ventura' },
];

const adaptionStrategyOptions = [
  { label: 'Armoring-based', value: 'armoring' },
  { label: 'Nature-based', value: 'nature' },
];

const venturaHazardOptions = [
  { label: 'Storm Flood', value: 'coastal_flooding', chartValue: 'storm' },
  { label: 'Storm Wave', value: 'storm_wave', chartValue: 'wave' },
  { label: 'Erosion', value: 'erosion', chartValue: 'erosion' },
  { label: 'Rising Tide', value: 'rising_tide', chartValue: 'tide' },
];

const montereyHazardOptions = [
  {
    label: 'Long-term Erosion',
    value: 'long_term_erosion',
    chartValue: 'erosion',
  },
  { label: 'Long-term Flood', value: 'long_term_flood', chartValue: 'flood' },
  { label: 'Short-term Flood', value: 'saline_intrusion', chartValue: 'event' },
];

const hazardOptions = {
  ventura: venturaHazardOptions,
  monterey: montereyHazardOptions,
};

const venturaDamageOptions = [
  { label: 'Public Buildings', value: 'property' },
  { label: 'Residential', value: 'infrastructure' },
  { label: 'Agricultural', value: 'property' },
  { label: 'Recreational', value: 'infrastructure' },
];

const montereyDamageOptions = [
  { label: 'Agricultural', value: 'property' },
  { label: 'Commercial', value: 'infrastructure' },
  { label: 'Industrial', value: 'agriculture' },
  { label: 'Miscellaneous', value: 'property' },
  { label: 'Public', value: 'agriculture' },
  { label: 'Residential', value: 'infrastructure' },
];

const damageOptions = {
  ventura: venturaDamageOptions,
  monterey: montereyDamageOptions,
};

function toggleOpacity() {
  opacitySliderVisible.value = !opacitySliderVisible.value;
}

function downloadReport() {
  const reportFileMap = {
    monterey: 'ENBA_Monterey.pdf',
    ventura: 'ENBA_Ventura.pdf',
  };

  const reportFileName = reportFileMap[ms.selectedEnbaRegion];
  if (!reportFileName) return;

  const reportUrl = `${import.meta.env.BASE_URL}reports/${reportFileName}`;
  const link = document.createElement('a');
  link.href = reportUrl;
  link.download = reportFileName;
  link.target = '_self';
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  link.remove();
}

function selectedHazardOption() {
  const region = ms.selectedEnbaRegion;
  const options = hazardOptions[region] || [];
  return (
    options.find((item) => item.value === ms.selectedEnbaHazard) ||
    options.find((item) => item.label === ms.selectedEnbaHazard?.label)
  );
}

const selectedClimateLabel = computed(
  () => climateLabels[Math.max(ms.enbaClimateYear - 1, 0)],
);

const discountDisabled = computed(() => ms.selectedEnbaRegion === 'monterey');
const stormDisabled = computed(() => ms.selectedEnbaRegion === 'monterey');
const showEcosystemToggle = computed(
  () => ms.selectedEnbaRegion !== 'monterey',
);

function parseCsv(path) {
  return d3.csv(path, (d) => ({
    type: d.type,
    storm: +d.storm,
    discount: +d.discount,
    climate: d.climate,
    hazard: d.hazard,
    net: +d.net,
    ecosystem: +d.ecosystem,
    net_ecosystem: +d.net + +d.ecosystem,
  }));
}

function getRegionKey() {
  return ms.selectedEnbaRegion || 'default';
}

function readSelectionValue(selection) {
  return typeof selection === 'object' ? selection?.value : selection;
}

function normalize(value) {
  return String(value || '').toLowerCase();
}

function normalizeKey(value) {
  return normalize(value)
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
}

function syncLayerControlState() {
  const hasRegion = Boolean(ms.selectedEnbaRegion);
  const strategy = normalizeKey(
    readSelectionValue(ms.selectedAdaptionStrategy),
  );
  const hazard = normalizeKey(readSelectionValue(ms.selectedEnbaHazard));
  const damage = normalizeKey(readSelectionValue(ms.selectedDamage));

  const canShowAdaption = hasRegion && strategy !== '';
  const canShowHazard = hasRegion && strategy !== '' && hazard !== '';
  const canShowDamage =
    hasRegion && strategy !== '' && hazard !== '' && damage !== '';

  layerControlDisabled.value = {
    adaption: !canShowAdaption,
    hazard: !canShowHazard,
    damage: !canShowDamage,
  };

  // Keep checkboxes checked when controls are invalid/disabled (legacy app.js behavior).
  if (!canShowAdaption) {
    ms.adaptionStrategyCheckbox = true;
  }
  if (!canShowHazard) {
    ms.hazardCheckbox = true;
  }
  if (!canShowDamage) {
    ms.damageCheckbox = true;
  }
}

function updateEnbaOpacity() {
  const mapElement = document.querySelector('arcgis-map');
  const webMap = mapElement?.view?.map;
  const enba = webMap?.findLayerById('enba');
  if (!enba) {
    return;
  }

  const opacity = Math.max(0, Math.min(100, ms.enbaOpacity)) / 100;

  const applyOpacityToLayerTree = (layer) => {
    if (!layer) {
      return;
    }

    if (typeof layer.opacity === 'number') {
      layer.opacity = opacity;
    }

    if (layer.layers?.forEach) {
      layer.layers.forEach((childLayer) => applyOpacityToLayerTree(childLayer));
    }
  };

  applyOpacityToLayerTree(enba);
}

function getChartRows() {
  const rows = chartDataByRegion.value[getRegionKey()] || [];
  const hazard = selectedHazardOption()?.chartValue || 'total';
  return rows.filter(
    (d) =>
      d.discount === discountValue.value &&
      d.storm === stormValue.value &&
      d.hazard === hazard,
  );
}

function safeFormatMillions(value) {
  if (!Number.isFinite(value)) {
    return '$0.0M';
  }
  if (Math.abs(value) > 1000) {
    return `${d3.format('$,.2f')(Math.abs(value / 1000))}B`;
  }
  return `${d3.format('$,.1f')(Math.abs(value))}M`;
}

function updateSummary(rows) {
  const byType = d3.group(rows, (d) => d.type);
  const ccaRows = byType.get('CCA') || [];
  const nbaRows = byType.get('NBA') || [];
  const climate = selectedClimateLabel.value;

  const cca = ccaRows.find((d) => d.climate === climate);
  const nba = nbaRows.find((d) => d.climate === climate);
  if (!cca || !nba) {
    resultDiffText.value = '$0.0M';
    return;
  }

  const diff = includeEcosystem.value
    ? cca.net - (nba.net + nba.ecosystem)
    : cca.net - nba.net;
  const strategy = diff > 0 ? 'CCA' : 'NBA';

  resultPrimaryStrategy.value = strategy === 'CCA' ? 'armored' : 'natural';
  resultAltStrategy.value = strategy === 'CCA' ? 'natural' : 'armored';
  resultColor.value = strategy === 'CCA' ? '#923034' : '#30928D';
  resultDiffText.value = safeFormatMillions(diff);
  legendHighlightClass.value = strategy === 'CCA' ? 'hCCA' : 'hNBA';
}

function renderChart() {
  if (!chartContainer.value) {
    return;
  }

  const rows = getChartRows();
  if (!rows.length) {
    d3.select(chartContainer.value).selectAll('*').remove();
    chartSvg.value = null;
    resultDiffText.value = '$0.0M';
    return;
  }

  const byType = d3.group(rows, (d) => d.type);
  const ccaRows = (byType.get('CCA') || [])
    .slice()
    .sort(
      (a, b) =>
        climateLabels.indexOf(a.climate) - climateLabels.indexOf(b.climate),
    );
  const nbaRows = (byType.get('NBA') || [])
    .slice()
    .sort(
      (a, b) =>
        climateLabels.indexOf(a.climate) - climateLabels.indexOf(b.climate),
    );

  const allYValues = rows.flatMap((d) => [d.net, d.net_ecosystem]);
  const minY = d3.min(allYValues);
  const maxY = d3.max(allYValues);
  const range = Math.abs(maxY - minY) || 1;

  const width = chartWidth - chartMargin.left - chartMargin.right;
  const height = chartHeight - chartMargin.top - chartMargin.bottom;
  const yTopPadding = ['wave', 'total'].includes(
    selectedHazardOption()?.chartValue,
  )
    ? 0.15
    : 0.35;

  const x = d3
    .scalePoint()
    .domain(climateLabels)
    .range([0, width])
    .padding(0.05);
  const y = d3
    .scaleLinear()
    .domain([minY - range * 0.1, maxY + range * yTopPadding])
    .range([height, 0]);

  let svg = d3.select(chartContainer.value).select('svg');
  if (svg.empty()) {
    svg = d3
      .select(chartContainer.value)
      .append('svg')
      .attr('width', chartWidth)
      .attr('height', chartHeight);

    svg
      .append('g')
      .attr('class', 'plot')
      .attr('transform', `translate(${chartMargin.left},${chartMargin.top})`);

    svg
      .append('g')
      .attr('class', 'x axis')
      .attr(
        'transform',
        `translate(${chartMargin.left},${height + chartMargin.top})`,
      );

    svg
      .append('g')
      .attr('class', 'y axis')
      .attr('transform', `translate(${chartMargin.left},${chartMargin.top})`);
  }

  svg.select('.x.axis').call(d3.axisBottom(x).tickSizeOuter(0));
  svg
    .select('.x.axis')
    .selectAll('.tick')
    .attr('class', (d) => `tick climate_${d}`)
    .on('click', (_, d) => {
      ms.enbaClimateYear = climateLabels.indexOf(d) + 1;
    });

  svg
    .select('.x.axis')
    .selectAll('text')
    .classed('tick_on', (d) => d === selectedClimateLabel.value);

  const yAxis = svg.select('.y.axis');
  yAxis
    .transition()
    .duration(500)
    .call(
      d3.axisLeft(y).ticks(10).tickFormat(d3.format('.0f')).tickSizeOuter(0),
    );

  yAxis
    .selectAll('text.y-axis-label')
    .data([null])
    .join('text')
    .attr('class', 'y-axis-label')
    .attr('transform', 'rotate(-90)')
    .attr('y', 15 - chartMargin.left)
    .attr('x', 0 - height / 2)
    .style('text-anchor', 'middle')
    .style('fill', '#000')
    .text('Net Benefits ($ Millions)');

  const lineNet = d3
    .line()
    .x((d) => x(d.climate))
    .y((d) => y(d.net));

  const lineEco = d3
    .line()
    .x((d) => x(d.climate))
    .y((d) => y(d.net_ecosystem));

  const plot = svg.select('.plot');
  const series = [
    { key: 'CCA', values: ccaRows },
    { key: 'NBA', values: nbaRows },
  ];

  plot
    .selectAll('path.group')
    .data(series, (d) => d.key)
    .join('path')
    .attr('class', (d) => `group ${d.key}`)
    .transition()
    .duration(500)
    .attr('d', (d) => {
      if (d.key === 'NBA' && includeEcosystem.value) {
        return lineEco(d.values);
      }
      return lineNet(d.values);
    });

  const allPoints = [...ccaRows, ...nbaRows];
  const circles = plot
    .selectAll('circle.group')
    .data(allPoints, (d) => `${d.type}-${d.climate}`)
    .join('circle')
    .attr('class', (d) => `group ${d.type} climate_${d.climate}`)
    .style('cursor', 'pointer')
    .on('click', (_, d) => {
      ms.enbaClimateYear = climateLabels.indexOf(d.climate) + 1;
    });

  circles
    .selectAll('title')
    .data((d) => [d])
    .join('title')
    .text((d) => {
      const v =
        includeEcosystem.value && d.type === 'NBA' ? d.net_ecosystem : d.net;
      const p = v > 0 ? '' : '-';
      return `${d.type}: ${p}${d3.format('$,.0f')(Math.abs(v))}M net`;
    });

  plot
    .selectAll('circle.group')
    .classed('on', (d) => d.climate === selectedClimateLabel.value)
    .transition()
    .duration(500)
    .attr('cx', (d) => x(d.climate))
    .attr('cy', (d) =>
      y(includeEcosystem.value && d.type === 'NBA' ? d.net_ecosystem : d.net),
    )
    .attr('r', (d) => (d.climate === selectedClimateLabel.value ? 6 : 4));

  updateSummary(rows);

  const selectedType =
    resultPrimaryStrategy.value === 'armored' ? 'CCA' : 'NBA';
  const selectedPoint = allPoints.find(
    (d) => d.type === selectedType && d.climate === selectedClimateLabel.value,
  );

  let lineHighlight = plot.select('line.line-highlight');
  if (lineHighlight.empty()) {
    lineHighlight = plot.append('line').attr('class', 'line-highlight');
  }

  if (selectedPoint) {
    const y2 =
      includeEcosystem.value && selectedPoint.type === 'NBA'
        ? selectedPoint.net_ecosystem
        : selectedPoint.net;
    lineHighlight
      .transition()
      .duration(500)
      .attr('x1', x(selectedClimateLabel.value))
      .attr('x2', x(selectedClimateLabel.value))
      .attr('y1', y(y.domain()[0]))
      .attr('y2', y(y2) - 6);
  }

  legendHighlightLeft.value =
    chartMargin.left + x(selectedClimateLabel.value) - 18;

  chartSvg.value = svg;
}

function displayLayer() {
  const mapElement = document.querySelector('arcgis-map');
  const webMap = mapElement?.view?.map;
  if (!webMap || !ms.selectedEnbaRegion) {
    return;
  }

  const enba = webMap.findLayerById('enba');
  const regionGroup = enba?.layers?.items?.find(
    (layer) => layer.id === ms.selectedEnbaRegion,
  );

  if (!regionGroup) {
    return;
  }

  const readSelectionLabel = (selection) =>
    typeof selection === 'object' ? selection?.label : selection;
  const selectedStrategy = normalizeKey(
    readSelectionValue(ms.selectedAdaptionStrategy),
  );
  const selectedHazard = normalizeKey(
    readSelectionValue(ms.selectedEnbaHazard),
  );
  const selectedDamageValue = normalizeKey(
    readSelectionValue(ms.selectedDamage),
  );
  const selectedDamageLabel = normalizeKey(
    readSelectionLabel(ms.selectedDamage),
  );

  const climateByRegion = {
    ventura: ['current', '2030', '2060', '2100'],
    monterey: ['existing', '2030', '2060', '2100'],
  };

  const climateByDamageRegion = {
    ventura: ['2014', '2030', '2060', '2100'],
    monterey: ['existing', '2030', '2060', '2100'],
  };

  const idx = Math.max(0, Math.min(3, ms.enbaClimateYear - 1));
  const climateToken =
    climateByRegion[ms.selectedEnbaRegion]?.[idx] || 'current';
  const damageClimateToken =
    climateByDamageRegion[ms.selectedEnbaRegion]?.[idx] || climateToken;

  const hazardTokenMap = {
    ventura: {
      coastal_flooding: {
        hazard: 'coastal_flooding',
        damage: 'storm_flooding',
      },
      storm_wave: { hazard: 'storm_wave', damage: 'storm_waves' },
      erosion: { hazard: 'coastal_erosion', damage: 'coastal_erosion' },
      coastal_erosion: { hazard: 'coastal_erosion', damage: 'coastal_erosion' },
      rising_tide: { hazard: 'rising_tide', damage: 'rising_tide' },
    },
    monterey: {
      long_term_erosion: {
        hazard: 'long_term_erosion',
        damage: 'long_term_erosion',
      },
      long_term_flood: {
        hazard: 'long_term_flooding',
        damage: 'long_term_flooding',
      },
      saline_intrusion: {
        hazard: 'short_term_flooding',
        damage: 'short_term_flooding',
      },
    },
  };

  const damageTokenMap = {
    ventura: {
      public_buildings: 'public_building',
      residential: 'residential',
      agricultural: 'agriculture',
      recreational: 'recreation',
    },
    monterey: {
      agricultural: 'agriculture',
      commercial: 'commercial',
      industrial: 'industrial',
      miscellaneous: 'miscellaneous',
      public: 'public',
      residential: 'residential',
    },
  };

  const strategyTokens = {
    armoring: {
      groupId: 'coastal_armoring',
      damageSuffix: 'armor',
      titleMatch: 'coastal armoring',
    },
    nature: {
      groupId: 'nature_based',
      damageSuffix: 'nature',
      titleMatch: 'nature',
    },
  };

  const selectedStrategyTokens = strategyTokens[selectedStrategy] || null;
  const selectedHazardTokens =
    hazardTokenMap[ms.selectedEnbaRegion]?.[selectedHazard] || null;
  const selectedDamageToken =
    damageTokenMap[ms.selectedEnbaRegion]?.[selectedDamageLabel] ||
    damageTokenMap[ms.selectedEnbaRegion]?.[selectedDamageValue] ||
    selectedDamageValue;

  const getTopGroups = (regionId) => ({
    adaption: regionId === 'ventura' ? 'coastal_armoring' : 'strategies',
    hazard: regionId === 'ventura' ? 'coastal_armoring_results' : 'hazards',
    damage:
      regionId === 'ventura' ? 'damage_estimates_non_aggregated' : 'risks',
  });

  const topGroups = getTopGroups(ms.selectedEnbaRegion);

  const gatherLeafLayers = (group, path = []) => {
    const children = group?.layers?.items || [];
    if (!children.length) {
      return [];
    }

    const leaves = [];
    children.forEach((layer) => {
      const node = {
        id: normalizeKey(layer.id),
        title: normalize(layer.title),
      };
      const nextPath = [...path, node];

      if (layer.type === 'group') {
        leaves.push(...gatherLeafLayers(layer, nextPath));
        return;
      }

      leaves.push({ layer, path: nextPath, title: normalize(layer.title) });
    });
    return leaves;
  };

  const hideGroupLeaves = (region, groupId) => {
    const group = region?.layers?.items?.find((layer) => layer.id === groupId);
    if (!group) {
      return [];
    }

    const leaves = gatherLeafLayers(group);
    leaves.forEach(({ layer }) => {
      layer.visible = false;
    });
    return leaves;
  };

  const showMatching = (groupId, enabled, matcher) => {
    const leaves = hideGroupLeaves(regionGroup, groupId);
    if (!enabled) {
      return;
    }

    leaves.forEach((entry) => {
      if (matcher(entry)) {
        entry.layer.visible = true;
      }
    });
  };

  const matchesSelectedStrategy = (entry) => {
    if (!selectedStrategyTokens) {
      return false;
    }

    const hasSelectedSuffix = entry.title.includes(
      `|${selectedStrategyTokens.damageSuffix}`,
    );
    const hasSelectedGroup = entry.path.some(
      (node) => node.id === selectedStrategyTokens.groupId,
    );
    if (!hasSelectedSuffix && !hasSelectedGroup) {
      return false;
    }

    const oppositeStrategyTokens =
      selectedStrategy === 'armoring'
        ? strategyTokens.nature
        : selectedStrategy === 'nature'
          ? strategyTokens.armoring
          : null;
    if (!oppositeStrategyTokens) {
      return true;
    }

    const hasOppositeSuffix = entry.title.includes(
      `|${oppositeStrategyTokens.damageSuffix}`,
    );
    const hasOppositeGroup = entry.path.some(
      (node) => node.id === oppositeStrategyTokens.groupId,
    );

    return !hasOppositeSuffix && !hasOppositeGroup;
  };

  // Always clear ENBA layers for both regions before applying the current selection.
  (enba?.layers?.items || []).forEach((region) => {
    const regionGroups = getTopGroups(region.id);
    hideGroupLeaves(region, regionGroups.adaption);
    hideGroupLeaves(region, regionGroups.hazard);
    hideGroupLeaves(region, regionGroups.damage);
  });

  showMatching(topGroups.adaption, ms.adaptionStrategyCheckbox, (entry) => {
    if (!selectedStrategyTokens) {
      return false;
    }

    if (ms.selectedEnbaRegion === 'ventura') {
      return entry.title.includes(selectedStrategyTokens.titleMatch);
    }

    return entry.title.includes(selectedStrategyTokens.titleMatch);
  });

  showMatching(topGroups.hazard, ms.hazardCheckbox, (entry) => {
    if (!selectedHazardTokens) {
      return false;
    }

    const hasHazard = entry.title.includes(selectedHazardTokens.hazard);
    const hasClimate = entry.title.includes(climateToken);
    if (!hasHazard || !hasClimate) {
      return false;
    }

    return matchesSelectedStrategy(entry);
  });

  showMatching(topGroups.damage, ms.damageCheckbox, (entry) => {
    if (!selectedHazardTokens || !selectedDamageToken) {
      return false;
    }

    const pathIds = entry.path.map((node) => node.id);
    const title = entry.title;

    const hasDamage =
      title.includes(selectedDamageToken) ||
      pathIds.includes(selectedDamageToken);
    const hasHazard = title.includes(selectedHazardTokens.damage);
    const hasClimate = title.includes(damageClimateToken);

    if (!hasDamage || !hasHazard || !hasClimate) {
      return false;
    }

    return matchesSelectedStrategy(entry);
  });
}

watch(
  () => ms.selectedEnbaRegion,
  () => {
    if (ms.selectedEnbaRegion) {
      ms.selectedAdaptionStrategy = null;
      ms.selectedEnbaHazard = null;
      ms.selectedDamage = null;
      ms.enbaClimateYear = 4;
      ms.adaptionStrategyCheckbox = true;
      ms.hazardCheckbox = true;
      ms.damageCheckbox = true;
      if (ms.selectedEnbaRegion === 'monterey') {
        discountValue.value = 1;
        stormValue.value = 100;
        includeEcosystem.value = false;
      } else {
        discountValue.value = 3;
        stormValue.value = 100;
        includeEcosystem.value = true;
      }
    } else {
      ms.selectedAdaptionStrategy = null;
      ms.selectedEnbaHazard = null;
      ms.selectedDamage = null;
      ms.enbaClimateYear = 1;
      ms.adaptionStrategyCheckbox = true;
      ms.hazardCheckbox = true;
      ms.damageCheckbox = true;
    }

    syncLayerControlState();
    displayLayer();
  },
);

watch(
  [
    () => ms.adaptionStrategyCheckbox,
    () => ms.hazardCheckbox,
    () => ms.damageCheckbox,
    () => ms.selectedAdaptionStrategy,
    () => ms.selectedEnbaHazard,
    () => ms.selectedDamage,
    () => ms.enbaClimateYear,
  ],
  () => {
    syncLayerControlState();
    displayLayer();
  },
  { flush: 'post' },
);

watch(
  () => ms.enbaOpacity,
  () => {
    updateEnbaOpacity();
  },
  { flush: 'post' },
);

watch(
  [
    () => ms.selectedEnbaRegion,
    () => ms.selectedEnbaHazard,
    () => ms.enbaClimateYear,
    discountValue,
    stormValue,
    includeEcosystem,
  ],
  async () => {
    await nextTick();
    renderChart();
  },
  { flush: 'post' },
);

onMounted(async () => {
  const [defaultData, montereyData, venturaData] = await Promise.all([
    parseCsv(defaultCsvUrl),
    parseCsv(montereyCsvUrl),
    parseCsv(venturaCsvUrl),
  ]);

  chartDataByRegion.value.default = defaultData;
  chartDataByRegion.value.monterey = montereyData;
  chartDataByRegion.value.ventura = venturaData;

  await nextTick();
  syncLayerControlState();
  updateEnbaOpacity();
  renderChart();
});
</script>

<style scoped>
.plugin-enba {
  font-size: 13px;
  color: #000;
}

.enba-results {
  position: relative;
}

.enba-chart {
  height: 250px;
  width: 100%;
}

.plugin-enba :deep(path.NBA) {
  stroke: #30928d;
  stroke-width: 1.5;
  fill: none;
}

.plugin-enba :deep(path.CCA) {
  stroke: #923034;
  stroke-width: 1.5;
  fill: none;
}

.plugin-enba :deep(circle.NBA) {
  stroke: #bbb;
  stroke-width: 0.5;
  fill: #30928d;
}

.plugin-enba :deep(circle.CCA) {
  stroke: #bbb;
  stroke-width: 0.5;
  fill: #923034;
}

.plugin-enba :deep(circle.on) {
  stroke: #666;
  stroke-width: 1.5;
}

.plugin-enba :deep(.line-highlight) {
  stroke: #666;
  stroke-dasharray: 3;
}

.plugin-enba :deep(.axis text) {
  font: 12px sans-serif;
}

.plugin-enba :deep(.axis path),
.plugin-enba :deep(.axis line) {
  fill: none;
  stroke: #000;
  shape-rendering: crispEdges;
}

.plugin-enba :deep(.tick_on) {
  font-size: 14px !important;
  font-weight: bold !important;
}

.plugin-enba :deep(.x .domain),
.plugin-enba :deep(.x .tick) {
  stroke-width: 0;
}

.plugin-enba :deep(.x .tick) {
  cursor: pointer;
}

.legend-div {
  position: relative;
  width: 100%;
  bottom: 22px;
  text-align: center;
}

.legend-item {
  width: auto;
  display: inline-block;
}

.legend-icon {
  width: 8px;
  height: 8px;
  border-radius: 8px;
  display: inline-block;
}

.legend-text {
  display: inline-block;
  margin-left: 5px;
}

.legend-icon.NBA {
  background: #30928d;
  border: 1px solid #666;
}

.legend-icon.CCA {
  background: #923034;
  border: 1px solid #666;
}

.legend-highlight-div {
  position: absolute;
  border-radius: 4px;
  z-index: 10;
  color: #fff;
  font-weight: bold;
  bottom: 56px;
  padding: 4px 10px;
  text-align: center;
}

.legend-highlight-div::after,
.legend-highlight-div::before {
  bottom: 100%;
  left: 50%;
  border: solid transparent;
  content: ' ';
  height: 0;
  width: 0;
  position: absolute;
  pointer-events: none;
}

.legend-highlight-div::after {
  border-width: 5px;
  margin-left: -5px;
}

.legend-highlight-div::before {
  border-width: 6px;
  margin-left: -6px;
}

.legend-highlight-div.hNBA {
  background: #30928d;
}

.legend-highlight-div.hNBA::after,
.legend-highlight-div.hNBA::before {
  border-bottom-color: #30928d;
}

.legend-highlight-div.hCCA {
  background: #923034;
}

.legend-highlight-div.hCCA::after,
.legend-highlight-div.hCCA::before {
  border-bottom-color: #923034;
}

.results-note {
  text-align: center;
  width: 90%;
  margin: 0 auto 2px auto;
}

.results-note-controls {
  position: relative;
  top: -3px;
  font-size: 14px;
}

.results-select-wrapper {
  display: inline-block;
  width: 75px;
  margin: 0 4px;
  vertical-align: middle;
}

.results-stat {
  position: relative;
  margin: 5px 0 20px 0;
  text-align: center;
}

.results-stat-text {
  font-size: 14px;
}

.results-stat-number-container {
  position: absolute;
  top: 40px;
  width: 100%;
  text-align: center;
}

.results-stat-number {
  position: relative;
  display: inline-block;
  font-size: 35px;
  font-weight: bold;
  text-align: center;
  background: #fff;
  line-height: 35px;
}

.results-strategy,
.results-strategy-alternative {
  font-weight: bold;
}

.ecosystem-toggle-row {
  width: 100%;
  display: flex;
  justify-content: center;
}

.ecosystem-checkbox {
  max-width: 400px;
}
</style>
