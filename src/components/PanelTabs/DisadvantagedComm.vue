<template>
  <div style="width: 100% !important">
    <div class="q-ma-sm" style="display: flex">
      <div><b>Disadvantaged Communities & Coastal Habitat</b></div>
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
    <div class="q-ma-md">
      <div>
        This work explores the relationship between coastal habitats and
        <a
          href="https://www.cpuc.ca.gov/discom/"
          target="_blank"
          style="text-decoration: none; color: #3b648f; font-weight: bold"
          >disadvantaged communities</a
        >. It explores the questions of whether the potential loss of coastal
        habitats to sea level rise might have a disproportionate impact on low
        income jobs and low income residences within Los Angeles County.
      </div>
      <br />
      <div>
        <div>
          <div>
            <q-chip
              color="primary"
              text-color="white"
              class="bg-black"
              dense
              style="height: 15px !important"
              >1</q-chip
            >
            <b>Choose a Geography:</b>
          </div>
          <div style="display: flex">
            <q-select
              v-model="ms.selectedDisadCommGeography"
              :options="geographyOptions"
              emit-value
              map-options
              options-dense
              dense
              outlined
              clearable
              class="q-mt-sm"
              style="width: 100%"
              @update:model-value="
                ms.updateMapExtent(ms.selectedDisadCommGeography)
              "
            ></q-select>
            <!-- <div
              class="q-mt-xs q-ml-xs"
              style="display: flex; align-items: center; width: 50%"
            >
              <q-btn
                class="q-mx-xs"
                text-color="white"
                style="width: 100%"
                icon="layers_outlined"
                color="grey-9"
                label="Data Source"
              >
              </q-btn>
            </div> -->
          </div>
        </div>
        <br />
        <div>
          <q-expansion-item
            v-model="isHabitatStrategyExpanded"
            @update:model-value="onHabitatStrategyExpandedChange"
            dense
            group="disad-comm-steps"
            header-style="padding: 0px; margin-top: auto; margin-bottom: auto;"
            hide-expand-icon
          >
            <template #header="{ expanded }">
              <div>
                <q-icon :name="expanded ? 'remove' : 'add'"></q-icon>
                <q-chip
                  color="primary"
                  text-color="white"
                  class="bg-black"
                  dense
                  style="height: 15px !important"
                  >2</q-chip
                >
                <b>Choose a Coastal Habitat or Conservation Strategy</b>
              </div>
            </template>
            <div>
              <q-btn-toggle
                v-model="ms.selectedHabitatStrategy"
                class="q-mt-sm"
                toggle-color="primary"
                unelevated
                no-caps
                style="border: 1px solid darkgrey"
                :options="[
                  { label: 'Coastal Habitats', value: 'coastal_habitats' },
                  {
                    label: 'Conservation Strategies',
                    value: 'conservation_strategy',
                  },
                  { label: 'No Background', value: 'no_background' },
                ]"
              ></q-btn-toggle>
            </div>
            <div
              v-if="ms.selectedHabitatStrategy == 'coastal_habitats'"
              class="q-ma-sm"
            >
              <div>
                <div class="row text-primary q-ma-sm">
                  <div class="col-3 text-h5 text-center text-bold q-my-auto">
                    57%
                  </div>
                  <div class="col-9" style="font-size: 17px">
                    of coastal habitat is highly vulnerable to 5 ft sea level
                    rise
                  </div>
                </div>
                <q-separator />
                <div class="row text-primary q-ma-sm">
                  <div class="col-3 text-h5 text-center text-bold q-my-auto">
                    89%
                  </div>
                  <div class="col-9" style="font-size: 17px">
                    of upper beach is highly vulnerable to 5 ft sea level rise
                  </div>
                </div>
              </div>
            </div>
            <div v-if="ms.selectedHabitatStrategy == 'conservation_strategy'">
              <div class="row q-ma-sm q-pt-sm">
                <div
                  style="color: #247400"
                  class="col-3 text-h5 text-center text-bold q-my-auto"
                >
                  3.5 km<sup>2</sup>
                </div>
                <div class="col-8 q-ml-md text-primary" style="font-size: 17px">
                  of existing resilient conservation lands to maintain
                </div>
              </div>
              <q-separator />
              <div class="row q-ma-sm">
                <div
                  style="color: #55ff00"
                  class="col-3 text-h5 text-center text-bold q-my-auto"
                >
                  3.8 km<sup>2</sup>
                </div>
                <div class="col-8 q-ml-md text-primary" style="font-size: 17px">
                  of resilient landscapes to conserve
                </div>
              </div>
              <q-separator />
              <div class="row q-ma-sm">
                <div
                  style="color: #f57b7b"
                  class="col-3 text-h5 text-center text-bold q-my-auto"
                >
                  2.4 km<sup>2</sup>
                </div>
                <div class="col-8 q-ml-md text-primary" style="font-size: 17px">
                  of habitat to manage in place for resilience
                </div>
              </div>
              <q-separator />
              <div class="row q-ma-sm">
                <div
                  style="color: #b50000"
                  class="col-3 text-h5 text-center text-bold q-my-auto"
                >
                  5.6 km<sup>2</sup>
                </div>
                <div class="col-8 q-ml-md text-primary" style="font-size: 17px">
                  of potential losses of vulnerable habitats to mitigate
                </div>
              </div>
              <q-separator />
              <div class="row q-ma-sm">
                <div
                  style="color: #e69900"
                  class="col-3 text-h5 text-center text-bold q-my-auto"
                >
                  0.3 km<sup>2</sup>
                </div>
                <div class="col-8 q-ml-md text-primary" style="font-size: 17px">
                  of potential future habitat to conserve and restore
                </div>
              </div>
              <q-separator />
              <div class="row q-ma-sm">
                <div
                  style="color: #9d9d9d"
                  class="col-3 text-h5 text-center text-bold q-my-auto"
                >
                  18 km<sup>2</sup>
                </div>
                <div
                  class="col-8 q-ml-lg text-primary q-my-auto"
                  style="font-size: 17px"
                >
                  of built environment to adapt
                </div>
              </div>
            </div>
          </q-expansion-item>
        </div>
        <br />
        <div>
          <q-expansion-item
            v-model="isCoastalJobsExpanded"
            @update:model-value="onCoastalJobsExpandedChange"
            dense
            group="disad-comm-steps"
            header-style="padding: 0px; margin-top: auto; margin-bottom: auto;"
            hide-expand-icon
          >
            <template #header="{ expanded }">
              <div>
                <q-icon :name="expanded ? 'remove' : 'add'"></q-icon>
                <q-chip
                  color="primary"
                  text-color="white"
                  class="bg-black"
                  dense
                  style="height: 15px !important"
                  >3</q-chip
                >
                <b>Learn About Coastal Jobs</b>
              </div>
            </template>
            <div>
              <div>
                <q-btn-toggle
                  v-model="ms.selectedCoastalJob"
                  class="q-mt-sm"
                  toggle-color="primary"
                  unelevated
                  spread
                  dense
                  no-caps
                  style="border: 1px solid darkgrey"
                  :options="[
                    { label: 'All Coastal Jobs', value: 'all_jobs' },
                    {
                      label: 'Jobs held by Disadvantaged Community Residents',
                      value: 'dac_jobs',
                    },
                  ]"
                ></q-btn-toggle>
              </div>
              <div v-if="ms.selectedCoastalJob == 'all_jobs'">
                <div class="q-mb-md">
                  <div class="row text-primary q-ma-sm">
                    <div class="col-3 text-h5 text-center text-bold q-my-auto">
                      {{ allCoastalJobsStats?.total?.number || '--' }}
                    </div>
                    <div
                      class="col-9"
                      style="font-size: 17px"
                      v-html="
                        allCoastalJobsStats?.total?.description ||
                        'No data available'
                      "
                    ></div>
                  </div>
                  <q-separator />
                  <div class="row text-primary q-ma-sm">
                    <div class="col-3 text-h5 text-center text-bold q-my-auto">
                      {{ allCoastalJobsStats?.dac?.number || '--' }}
                    </div>
                    <div
                      class="col-9"
                      style="font-size: 17px"
                      v-html="
                        allCoastalJobsStats?.dac?.description ||
                        'No data available'
                      "
                    ></div>
                  </div>
                </div>
                <div
                  class="coastal-jobs-chart"
                  ref="allJobsChartContainer"
                ></div>
              </div>
              <div v-if="ms.selectedCoastalJob == 'dac_jobs'">
                <div class="q-mb-md">
                  <div class="row text-primary q-ma-sm">
                    <div class="col-3 text-h5 text-center text-bold q-my-auto">
                      {{ dacCoastalJobsStats?.total?.number || '--' }}
                    </div>
                    <div
                      class="col-9"
                      style="font-size: 17px"
                      v-html="
                        dacCoastalJobsStats?.total?.description ||
                        'No data available'
                      "
                    ></div>
                  </div>
                  <q-separator />
                  <div class="row text-primary q-ma-sm">
                    <div class="col-3 text-h5 text-center text-bold q-my-auto">
                      {{ dacCoastalJobsStats?.dac?.number || '--' }}
                    </div>
                    <div
                      class="col-9"
                      style="font-size: 17px"
                      v-html="
                        dacCoastalJobsStats?.dac?.description ||
                        'No data available'
                      "
                    ></div>
                  </div>
                </div>
                <div
                  class="coastal-jobs-chart"
                  ref="dacJobsChartContainer"
                ></div>
              </div>
              <div class="q-ma-lg job-earnings-slider">
                <div class="q-mb-sm">
                  Map density of jobs by earnings ($/month):
                </div>
                <q-slider
                  v-model="ms.jobSlider"
                  :min="0"
                  :max="3"
                  :step="1"
                  :marker-labels="jobEarningsLabels"
                  snap
                  color="primary"
                  class="q-mb-sm"
                />
                <q-checkbox
                  v-model="ms.showJobCensus"
                  label="Map jobs by census blocks"
                  size="xs"
                ></q-checkbox>
              </div>
            </div>
          </q-expansion-item>
        </div>
        <br />
        <div>
          <q-expansion-item
            v-model="isCoastalAccessExpanded"
            @update:model-value="onCoastalAccessExpandedChange"
            dense
            group="disad-comm-steps"
            header-style="padding: 0px; margin-top: auto; margin-bottom: auto;"
            hide-expand-icon
          >
            <template #header="{ expanded }">
              <div>
                <q-icon :name="expanded ? 'remove' : 'add'"></q-icon>
                <q-chip
                  color="primary"
                  text-color="white"
                  class="bg-black"
                  dense
                  style="height: 15px !important"
                  >4</q-chip
                >
                <b>Learn About Coastal Access</b>
              </div>
            </template>
            <div>
              <div class="row text-primary q-ma-sm">
                <div class="col-3 text-h5 text-center text-bold q-my-auto">
                  $63 K
                </div>
                <div class="col-9" style="font-size: 17px">
                  is the average household median income of census tracts in the
                  county
                </div>
              </div>
              <q-separator />
              <div class="row text-primary q-ma-sm">
                <div class="col-3 text-h5 text-center text-bold q-my-auto">
                  14 mi
                </div>
                <div class="col-9" style="font-size: 17px">
                  is the average distance between census tracts and the nearest
                  coastal access
                </div>
              </div>
            </div>
            <div class="text-center q-ma-md">
              coastal access points include sandy beaches with facilities
            </div>
          </q-expansion-item>
        </div>
        <br />
        <div>
          <q-expansion-item
            v-model="isLearnDacExpanded"
            @update:model-value="onLearnDacExpandedChange"
            dense
            group="disad-comm-steps"
            hide-expand-icon
            header-style="padding: 0px; margin-top: auto; margin-bottom: auto;"
          >
            <template #header="{ expanded }">
              <div>
                <q-icon :name="expanded ? 'remove' : 'add'"></q-icon>
                <q-chip
                  color="primary"
                  text-color="white"
                  class="bg-black"
                  dense
                  style="height: 15px !important"
                  >5</q-chip
                >
                <b>Learn About Disadvantaged Communities</b>
              </div>
            </template>
            <div>
              <q-btn-toggle
                v-model="ms.selectedLearnDac"
                class="q-my-sm"
                toggle-color="primary"
                unelevated
                dense
                spread
                style="border: 1px solid darkgrey"
                :options="[
                  { label: 'Jobs', value: 'jobs' },
                  {
                    label: 'Environmental Health',
                    value: 'environmental_health',
                  },
                ]"
              ></q-btn-toggle>
            </div>
            <div v-if="ms.selectedLearnDac == 'jobs'">
              <div class="row text-primary q-ma-sm">
                <div class="col-3 text-h5 text-center text-bold q-my-auto">
                  {{ dacLearnJobsStats?.total?.number || '--' }}
                </div>
                <div
                  class="col-9"
                  style="font-size: 17px"
                  v-html="
                    dacLearnJobsStats?.total?.description || 'No data available'
                  "
                ></div>
              </div>
              <q-separator />
              <div class="row text-primary q-ma-sm">
                <div class="col-3 text-h5 text-center text-bold q-my-auto">
                  {{ dacLearnJobsStats?.dac?.number || '--' }}
                </div>
                <div
                  class="col-9"
                  style="font-size: 17px"
                  v-html="
                    dacLearnJobsStats?.dac?.description || 'No data available'
                  "
                ></div>
              </div>
              <div
                class="coastal-jobs-chart"
                ref="learnDacJobsChartContainer"
              ></div>
              <div class="q-ma-lg job-earnings-slider">
                <div class="q-mb-sm">
                  Map density of jobs by earnings ($/month):
                </div>
                <q-slider
                  v-model="learnDacJobSlider"
                  :min="0"
                  :max="3"
                  :step="1"
                  :marker-labels="jobEarningsLabels"
                  snap
                  color="primary"
                  class="q-mb-sm"
                />
                <q-checkbox
                  v-model="showLearnDacJobCensus"
                  label="Map jobs by census blocks"
                  size="xs"
                ></q-checkbox>
              </div>
            </div>
            <div v-if="ms.selectedLearnDac == 'environmental_health'">
              <div>
                <div
                  style="display: flex; justify-content: center"
                  class="q-ma-sm"
                >
                  <q-btn
                    class="q-ma-sm"
                    no-caps
                    dense
                    unelevated
                    style="border: 1px solid darkgrey"
                    label="CalEnviroScreen 3.0"
                  />
                  <span
                    class="material-icons-outlined q-my-auto text-weight-bold"
                  >
                    arrow_forward
                  </span>
                  <q-btn
                    class="q-ma-sm"
                    no-caps
                    dense
                    unelevated
                    style="border: 1px solid darkgrey"
                    label="Pollution Burden"
                  />
                  <span
                    class="material-icons-outlined q-my-auto text-weight-bold"
                  >
                    close
                  </span>
                  <q-btn
                    class="q-ma-sm"
                    no-caps
                    dense
                    unelevated
                    style="border: 1px solid darkgrey"
                    label="Population Characteristics"
                  />
                </div>
                <div class="text-center q-mb-md">
                  CalEnviroScreen 3.0 scores are derived by multiplying the
                  weighted scores of environmental conditions for Pollution
                  Burden indicators and health and vulnerability factors for
                  Population Characteristic indicators.
                </div>
              </div>
              <div>
                <div class="row text-primary q-ma-sm">
                  <div class="col-3 text-h5 text-center text-bold q-my-auto">
                    50%
                  </div>
                  <div class="col-9" style="font-size: 17px">
                    of all disadvantaged communities in the state are in the
                    county
                  </div>
                </div>
                <q-separator />
                <div class="row text-primary q-ma-sm">
                  <div class="col-3 text-h5 text-center text-bold q-my-auto">
                    47%
                  </div>
                  <div class="col-9" style="font-size: 17px">
                    of the population in the county are living in disadvantaged
                    communities
                  </div>
                </div>
              </div>
            </div>
          </q-expansion-item>
        </div>
      </div>
      <br />
      <div class="opacity-controls">
        <q-slider
          class="q-mr-sm"
          v-model="ms.disadCommOpacity"
          :min="0"
          :max="100"
          :step="1"
          :style="{
            visibility: opacitySliderVisible ? 'visible' : 'hidden',
          }"
        ></q-slider>
        <b class="q-ml-xs">Opacity</b>
        <q-btn
          flat
          round
          :ripple="false"
          size="sm"
          text-color="black"
          class="bg-transparent q-ml-sm"
          dense
          style="height: 15px !important"
          icon="opacity"
          @click="toggleOpacity()"
        ></q-btn>
      </div>
    </div>
  </div>
</template>
<script setup>
import * as d3 from 'd3';
import { computed, nextTick, onMounted, ref, watch } from 'vue';
import { useMapStore } from '../../store/index';
const ms = useMapStore();
const opacitySliderVisible = ref(false);
const isHabitatStrategyExpanded = ref(false);
const isCoastalJobsExpanded = ref(false);
const isCoastalAccessExpanded = ref(false);
const isLearnDacExpanded = ref(false);
const allJobsChartContainer = ref(null);
const dacJobsChartContainer = ref(null);
const learnDacJobsChartContainer = ref(null);
const learnDacJobSlider = ref(3);
const showLearnDacJobCensus = ref(false);

function toggleOpacity() {
  opacitySliderVisible.value = !opacitySliderVisible.value;
}

function findGroupLayerById(layers, targetId) {
  if (!layers?.items?.length) {
    return null;
  }

  for (const layer of layers.items) {
    if (!layer) {
      continue;
    }

    if (layer.id === targetId) {
      return layer;
    }

    if (layer.type === 'group') {
      const match = findGroupLayerById(layer.layers, targetId);
      if (match) {
        return match;
      }
    }
  }

  return null;
}

function findLayerByTitle(layers, targetTitle) {
  if (!layers?.items?.length) {
    return null;
  }

  for (const layer of layers.items) {
    if (!layer) {
      continue;
    }

    if (String(layer.title || '').trim() === targetTitle) {
      return layer;
    }

    if (layer.type === 'group') {
      const match = findLayerByTitle(layer.layers, targetTitle);
      if (match) {
        return match;
      }
    }
  }

  return null;
}

function updateDisadCommOpacity() {
  const mapElement = document.querySelector('arcgis-map');
  const webMap = mapElement?.view?.map;
  if (!webMap?.layers) {
    return;
  }

  const opacity = Math.max(0, Math.min(100, ms.disadCommOpacity)) / 100;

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

  const disadvantagedCommunitiesGroup = findGroupLayerById(
    webMap.layers,
    'disadvantaged_communities',
  );
  applyOpacityToLayerTree(disadvantagedCommunitiesGroup);

  const habitatStrategyGroup = findGroupLayerById(
    webMap.layers,
    'habitat_strategy',
  );
  applyOpacityToLayerTree(habitatStrategyGroup);
}

function syncHabitatStrategyLayerVisibility() {
  const mapElement = document.querySelector('arcgis-map');
  const webMap = mapElement?.view?.map;
  if (!webMap?.layers) {
    return;
  }

  const selectedKey = String(ms.selectedHabitatStrategy || '').toLowerCase();
  const habitatStrategyGroup = findGroupLayerById(
    webMap.layers,
    'habitat_strategy',
  );
  if (!habitatStrategyGroup?.layers?.items?.length) {
    return;
  }

  habitatStrategyGroup.layers.items.forEach((layer) => {
    const layerTitle = String(layer?.title || '').toLowerCase();
    const isConservationLayer = layerTitle.includes('conservation strategy');
    const isCoastalHabitatsLayer = layerTitle.includes('coastal habitats');

    if (!isConservationLayer && !isCoastalHabitatsLayer) {
      return;
    }

    if (!isHabitatStrategyExpanded.value) {
      layer.visible = false;
      return;
    }

    if (selectedKey === 'conservation_strategy') {
      layer.visible = isConservationLayer;
      return;
    }

    if (selectedKey === 'coastal_habitats') {
      layer.visible = isCoastalHabitatsLayer;
      return;
    }

    layer.visible = false;
  });
}

function onHabitatStrategyExpandedChange(isExpanded) {
  isHabitatStrategyExpanded.value = Boolean(isExpanded);
  syncHabitatStrategyLayerVisibility();
}

function hideAllJobsLayers(layers) {
  if (!layers?.items?.length) {
    return;
  }

  for (const layer of layers.items) {
    if (!layer) {
      continue;
    }

    if (layer.type === 'group') {
      hideAllJobsLayers(layer.layers);
      continue;
    }

    const title = String(layer.title || '').trim();
    if (title.startsWith('Jobs (Income') || title.startsWith('Job Density')) {
      layer.visible = false;
    }
  }
}

function syncCoastalJobLayerVisibility() {
  const mapElement = document.querySelector('arcgis-map');
  const webMap = mapElement?.view?.map;
  if (!webMap?.layers) {
    return;
  }

  const disadvantagedCommunitiesGroup = findGroupLayerById(
    webMap.layers,
    'disadvantaged_communities',
  );
  if (!disadvantagedCommunitiesGroup?.layers) {
    return;
  }

  // Hide all Jobs/Job Density layers across every geography before re-enabling
  // the correct ones for the current selection.
  hideAllJobsLayers(disadvantagedCommunitiesGroup.layers);

  // Coastal Jobs layers should only be visible while step 3 is expanded.
  if (!isCoastalJobsExpanded.value) {
    return;
  }

  const geographyIdBySelection = {
    los_angeles: 'los_angeles_county',
    santa_monica: 'santa_monica',
    long_beach: 'long_beach',
  };

  const geographyGroup = findGroupLayerById(
    disadvantagedCommunitiesGroup.layers,
    geographyIdBySelection[ms.selectedDisadCommGeography],
  );
  if (!geographyGroup?.layers) {
    return;
  }

  const coastalJobsGroup = findGroupLayerById(
    geographyGroup.layers,
    'coastal_jobs',
  );
  if (!coastalJobsGroup?.layers) {
    return;
  }

  let selectedCoastalJobGroup = findGroupLayerById(
    coastalJobsGroup.layers,
    ms.selectedCoastalJob,
  );

  if (!selectedCoastalJobGroup && ms.selectedCoastalJob === 'dac_jobs') {
    const dacGroupIdBySelection = {
      los_angeles: 'dac_jobs',
      santa_monica: 'santa_monica_disadvantaged_communities',
      long_beach: 'long_beach_disadvantaged_communities',
    };

    selectedCoastalJobGroup = findGroupLayerById(
      coastalJobsGroup.layers,
      dacGroupIdBySelection[ms.selectedDisadCommGeography],
    );
  }

  if (!selectedCoastalJobGroup?.layers?.items?.length) {
    return;
  }

  const incomeSuffixBySlider = {
    0: '< $1250',
    1: '$1250 - $3333',
    2: '> $3333',
    3: 'All Income',
  };

  const sliderValue = Number(ms.jobSlider);
  const incomeSuffix =
    incomeSuffixBySlider[sliderValue] ?? incomeSuffixBySlider[0];

  const selectedJobsTitle = `Jobs (Income ${incomeSuffix})`;
  const selectedDensityTitle =
    sliderValue === 3
      ? 'Job Density (All Incomes)'
      : `Job Density (Income ${incomeSuffix})`;

  selectedCoastalJobGroup.layers.items.forEach((layer) => {
    if (!layer) {
      return;
    }

    const layerTitle = String(layer.title || '').trim();
    const isJobsLayer = layerTitle.startsWith('Jobs (Income');
    const isDensityLayer = layerTitle.startsWith('Job Density');

    if (!isJobsLayer && !isDensityLayer) {
      return;
    }

    if (isJobsLayer) {
      layer.visible =
        Boolean(ms.showJobCensus) && layerTitle === selectedJobsTitle;
      return;
    }

    layer.visible = !ms.showJobCensus && layerTitle === selectedDensityTitle;
  });
}

function onCoastalJobsExpandedChange(isExpanded) {
  isCoastalJobsExpanded.value = Boolean(isExpanded);

  if (isCoastalJobsExpanded.value) {
    renderActiveJobsChart();
  }

  syncCoastalJobLayerVisibility();
}

function syncCoastalAccessLayerVisibility() {
  const mapElement = document.querySelector('arcgis-map');
  const webMap = mapElement?.view?.map;
  if (!webMap?.layers) {
    return;
  }

  const disadvantagedCommunitiesGroup = findGroupLayerById(
    webMap.layers,
    'disadvantaged_communities',
  );
  if (!disadvantagedCommunitiesGroup?.layers) {
    return;
  }

  const coastalAccessGroup = findGroupLayerById(
    disadvantagedCommunitiesGroup.layers,
    'coastal_access',
  );
  if (!coastalAccessGroup?.layers) {
    return;
  }

  const beachLayer = findLayerByTitle(
    coastalAccessGroup.layers,
    'Coastal Access (Beach)',
  );
  const nearestLayer = findLayerByTitle(
    coastalAccessGroup.layers,
    'Nearest Coastal Access',
  );

  if (beachLayer) {
    beachLayer.visible = Boolean(isCoastalAccessExpanded.value);
  }

  if (nearestLayer) {
    nearestLayer.visible = Boolean(isCoastalAccessExpanded.value);
  }
}

function onCoastalAccessExpandedChange(isExpanded) {
  isCoastalAccessExpanded.value = Boolean(isExpanded);
  syncCoastalAccessLayerVisibility();
}

function syncEnvironmentalHealthCensusTractVisibility() {
  const mapElement = document.querySelector('arcgis-map');
  const webMap = mapElement?.view?.map;
  if (!webMap?.layers) {
    return;
  }

  const disadvantagedCommunitiesGroup = findGroupLayerById(
    webMap.layers,
    'disadvantaged_communities',
  );
  if (!disadvantagedCommunitiesGroup?.layers) {
    return;
  }

  const coastalAccessGroup = findGroupLayerById(
    disadvantagedCommunitiesGroup.layers,
    'coastal_access',
  );
  if (!coastalAccessGroup?.layers) {
    return;
  }

  const censusTractLayer = findLayerByTitle(
    coastalAccessGroup.layers,
    'Census Tract',
  );
  if (!censusTractLayer) {
    return;
  }

  censusTractLayer.visible =
    Boolean(isLearnDacExpanded.value) &&
    ms.selectedLearnDac === 'environmental_health';
}

function hideAllLearnDacJobLayers(disadvantagedCommunitiesLayers) {
  const dacGroupIdBySelection = {
    los_angeles: 'los_angeles_county_disadvantaged_communities',
    santa_monica: 'santa_monica_disadvantaged_communities',
    long_beach: 'long_beach_disadvantaged_communities',
  };

  Object.values(dacGroupIdBySelection).forEach((groupId) => {
    const dacGroup = findGroupLayerById(
      disadvantagedCommunitiesLayers,
      groupId,
    );
    const jobsGroup = findGroupLayerById(dacGroup?.layers, 'jobs');
    if (jobsGroup?.layers) {
      hideAllJobsLayers(jobsGroup.layers);
    }
  });
}

function syncLearnDacLayerVisibility() {
  const mapElement = document.querySelector('arcgis-map');
  const webMap = mapElement?.view?.map;
  if (!webMap?.layers) {
    return;
  }

  const disadvantagedCommunitiesGroup = findGroupLayerById(
    webMap.layers,
    'disadvantaged_communities',
  );
  if (!disadvantagedCommunitiesGroup?.layers) {
    return;
  }

  hideAllLearnDacJobLayers(disadvantagedCommunitiesGroup.layers);

  if (!isLearnDacExpanded.value || ms.selectedLearnDac !== 'jobs') {
    return;
  }

  const dacGroupIdBySelection = {
    los_angeles: 'los_angeles_county_disadvantaged_communities',
    santa_monica: 'santa_monica_disadvantaged_communities',
    long_beach: 'long_beach_disadvantaged_communities',
  };

  const selectedDacGroup = findGroupLayerById(
    disadvantagedCommunitiesGroup.layers,
    dacGroupIdBySelection[ms.selectedDisadCommGeography],
  );
  const selectedJobsGroup = findGroupLayerById(
    selectedDacGroup?.layers,
    'jobs',
  );
  if (!selectedJobsGroup?.layers?.items?.length) {
    return;
  }

  const incomeSuffixBySlider = {
    0: '< $1250',
    1: '$1250 - $3333',
    2: '> $3333',
    3: 'All Income',
  };

  const sliderValue = Number(learnDacJobSlider.value);
  const incomeSuffix =
    incomeSuffixBySlider[sliderValue] ?? incomeSuffixBySlider[0];

  const selectedJobsTitle = `Jobs (Income ${incomeSuffix})`;
  const selectedDensityTitle =
    sliderValue === 3
      ? 'Job Density (All Incomes)'
      : `Job Density (Income ${incomeSuffix})`;

  selectedJobsGroup.layers.items.forEach((layer) => {
    if (!layer) {
      return;
    }

    const layerTitle = String(layer.title || '').trim();
    const isJobsLayer = layerTitle.startsWith('Jobs (Income');
    const isDensityLayer = layerTitle.startsWith('Job Density');

    if (!isJobsLayer && !isDensityLayer) {
      return;
    }

    if (isJobsLayer) {
      layer.visible =
        Boolean(showLearnDacJobCensus.value) &&
        layerTitle === selectedJobsTitle;
      return;
    }

    layer.visible =
      !showLearnDacJobCensus.value && layerTitle === selectedDensityTitle;
  });
}

function onLearnDacExpandedChange(isExpanded) {
  isLearnDacExpanded.value = Boolean(isExpanded);

  if (isLearnDacExpanded.value && ms.selectedLearnDac === 'jobs') {
    renderLearnDacJobsChart();
  }

  syncLearnDacLayerVisibility();
  syncEnvironmentalHealthCensusTractVisibility();
}

const geographyOptions = [
  { label: 'Los Angeles County', value: 'los_angeles' },
  { label: 'Santa Monica', value: 'santa_monica' },
  { label: 'Long Beach', value: 'long_beach' },
];

const selectedGeographyLabel = computed(() => {
  return (
    geographyOptions.find(
      (option) => option.value === ms.selectedDisadCommGeography,
    )?.label || 'Los Angeles County'
  );
});

const jobEarningsLabels = {
  0: '< $1250',
  1: '$1250 - $3333',
  2: '> $3333',
  3: 'All',
};

const allCoastalJobsStats = computed(() => {
  return (
    chartData.stats[selectedGeographyLabel.value]?.['coastal-jobs']?.all_jobs ||
    null
  );
});

const dacCoastalJobsStats = computed(() => {
  return (
    chartData.stats[selectedGeographyLabel.value]?.['coastal-jobs']?.dac_jobs ||
    null
  );
});

const dacLearnJobsStats = computed(() => {
  return (
    chartData.stats[selectedGeographyLabel.value]?.['dac-jobs']?.dac ||
    chartData.stats['Los Angeles County']?.['dac-jobs']?.dac ||
    null
  );
});

function getCoastalJobsChartData(mode) {
  return (
    chartData.stats[selectedGeographyLabel.value]?.['coastal-jobs']?.[mode]
      ?.chart || []
  );
}

function renderCoastalJobsChart(containerNode, mode) {
  if (!containerNode) {
    return;
  }

  const data = getCoastalJobsChartData(mode);
  const container = d3.select(containerNode);
  container.selectAll('*').remove();

  if (!data.length) {
    return;
  }

  const measuredWidth = Math.floor(
    containerNode.getBoundingClientRect().width || 0,
  );
  const chartWidth = measuredWidth > 0 ? measuredWidth : 420;
  const chartHeight = 290;
  const margin = { top: 16, right: 16, bottom: 74, left: 68 };
  const width = chartWidth - margin.left - margin.right;
  const height = chartHeight - margin.top - margin.bottom;
  const svgWidth = width + margin.left + margin.right;
  const svgHeight = height + margin.top + margin.bottom;
  const colors = ['#243394', '#7ECCBA', '#FFFFCC', '#CDD6D5'];

  const x = d3
    .scaleBand()
    .domain(data.map((d) => d.group))
    .range([0, width])
    .padding(0.05);

  const yMax = d3.max(data, (d) => d.total) || 0;
  const y = d3.scaleLinear().domain([0, yMax]).nice().range([height, 0]);

  const svg = container
    .append('svg')
    .attr('viewBox', `0 0 ${svgWidth} ${svgHeight}`)
    .attr('preserveAspectRatio', 'xMinYMin meet')
    .attr('width', '100%')
    .attr('height', 250)
    .append('g')
    .attr('transform', `translate(${margin.left},${margin.top})`);

  svg
    .append('g')
    .attr('class', 'axis-x')
    .attr('transform', `translate(0,${height})`)
    .call(d3.axisBottom(x).tickSizeOuter(0));

  svg
    .append('g')
    .attr('class', 'axis-y')
    .call(
      d3
        .axisLeft(y)
        .ticks(4)
        .tickFormat((value) =>
          value === 0 ? '0.0' : `${Math.round(value / 1000)}k`,
        )
        .tickSizeInner(-width)
        .tickSizeOuter(0),
    )
    .selectAll('.tick text')
    .attr('dx', -2)
    .attr('dy', 3);

  // Force dashed horizontal grid lines regardless of component/CSS scoping behavior.
  svg
    .selectAll('.axis-y .tick line')
    .attr('stroke', '#b5b5b5')
    .attr('stroke-dasharray', '4 4')
    .attr('stroke-width', 1);

  svg.selectAll('.axis-y .domain').attr('stroke', 'none');
  svg.selectAll('.axis-x .domain').attr('stroke', 'none');
  svg.selectAll('.axis-x .tick line').attr('stroke', 'none');

  svg
    .append('text')
    .attr('class', 'axis-title')
    .attr('x', -height / 2)
    .attr('y', -36)
    .attr('text-anchor', 'middle')
    .attr('transform', 'rotate(-90)')
    .text('# of Coastal Jobs');

  const lowEarningsEndGroup =
    data.length >= 2 ? data[1].group : data[data.length - 1].group;
  const bracketStart = x(data[0].group);
  const bracketEnd = x(lowEarningsEndGroup) + x.bandwidth();
  const bracketY = height + 30;

  const payRange = svg.append('g').attr('class', 'pay-range');

  payRange
    .append('line')
    .attr('x1', bracketStart)
    .attr('x2', bracketEnd)
    .attr('y1', bracketY)
    .attr('y2', bracketY);

  payRange
    .append('line')
    .attr('x1', bracketStart)
    .attr('x2', bracketStart)
    .attr('y1', bracketY - 9)
    .attr('y2', bracketY + 9);

  payRange
    .append('line')
    .attr('x1', bracketEnd)
    .attr('x2', bracketEnd)
    .attr('y1', bracketY - 9)
    .attr('y2', bracketY + 9);

  payRange
    .append('line')
    .attr('x1', bracketStart + 6)
    .attr('x2', bracketStart + 18)
    .attr('y1', bracketY)
    .attr('y2', bracketY);

  payRange
    .append('line')
    .attr('x1', bracketEnd - 18)
    .attr('x2', bracketEnd - 6)
    .attr('y1', bracketY)
    .attr('y2', bracketY);

  payRange
    .append('text')
    .attr('x', (bracketStart + bracketEnd) / 2)
    .attr('y', bracketY + 10)
    .attr('dy', '0.9em')
    .attr('text-anchor', 'middle')
    .text('Low Earnings');

  const fill = (d) => colors[data.findIndex((item) => item.group === d.group)];
  const subbarValue = (d) =>
    mode === 'dac_jobs' && d.dac > 0 ? d.dac : d.total;

  svg
    .selectAll('.bar')
    .data(data)
    .enter()
    .append('rect')
    .attr('class', 'bar')
    .attr('x', (d) => x(d.group))
    .attr('width', x.bandwidth())
    .attr('y', y(0))
    .attr('height', 0)
    .attr('fill', fill)
    .attr('opacity', 0.25)
    .transition()
    .duration(500)
    .attr('y', (d) => y(d.total))
    .attr('height', (d) => Math.abs(y(0) - y(d.total)));

  svg
    .selectAll('.subbar')
    .data(data)
    .enter()
    .append('rect')
    .attr('class', 'subbar')
    .attr('x', (d) => x(d.group))
    .attr('width', x.bandwidth())
    .attr('y', y(0))
    .attr('height', 0)
    .attr('fill', fill)
    .transition()
    .duration(500)
    .attr('y', (d) => y(subbarValue(d)))
    .attr('height', (d) => Math.abs(y(0) - y(subbarValue(d))));
}

async function renderActiveJobsChart() {
  await nextTick();

  if (ms.selectedCoastalJob === 'all_jobs') {
    renderCoastalJobsChart(allJobsChartContainer.value, 'all_jobs');
    return;
  }

  if (ms.selectedCoastalJob === 'dac_jobs') {
    renderCoastalJobsChart(dacJobsChartContainer.value, 'dac_jobs');
  }
}

function getLearnDacJobsChartData() {
  return (
    chartData.stats[selectedGeographyLabel.value]?.['dac-jobs']?.chart ||
    chartData.stats['Los Angeles County']?.['dac-jobs']?.chart ||
    []
  );
}

function renderLearnDacJobsChartBody(containerNode) {
  if (!containerNode) {
    return;
  }

  const data = getLearnDacJobsChartData();
  const container = d3.select(containerNode);
  container.selectAll('*').remove();

  if (!data.length) {
    return;
  }

  const measuredWidth = Math.floor(
    containerNode.getBoundingClientRect().width || 0,
  );
  const chartWidth = measuredWidth > 0 ? measuredWidth : 420;
  const chartHeight = 290;
  const margin = { top: 16, right: 16, bottom: 74, left: 68 };
  const width = chartWidth - margin.left - margin.right;
  const height = chartHeight - margin.top - margin.bottom;
  const svgWidth = width + margin.left + margin.right;
  const svgHeight = height + margin.top + margin.bottom;
  const colors = ['#243394', '#7ECCBA', '#FFFFCC', '#CDD6D5'];

  const x = d3
    .scaleBand()
    .domain(data.map((d) => d.group))
    .range([0, width])
    .padding(0.05);

  const yMax = d3.max(data, (d) => d.total) || 0;
  const y = d3.scaleLinear().domain([0, yMax]).nice().range([height, 0]);

  const svg = container
    .append('svg')
    .attr('viewBox', `0 0 ${svgWidth} ${svgHeight}`)
    .attr('preserveAspectRatio', 'xMinYMin meet')
    .attr('width', '100%')
    .attr('height', 250)
    .append('g')
    .attr('transform', `translate(${margin.left},${margin.top})`);

  svg
    .append('g')
    .attr('class', 'axis-x')
    .attr('transform', `translate(0,${height})`)
    .call(d3.axisBottom(x).tickSizeOuter(0));

  svg
    .append('g')
    .attr('class', 'axis-y')
    .call(
      d3
        .axisLeft(y)
        .ticks(4)
        .tickFormat((value) =>
          value === 0 ? '0.0' : `${Math.round(value / 1000)}k`,
        )
        .tickSizeInner(-width)
        .tickSizeOuter(0),
    )
    .selectAll('.tick text')
    .attr('dx', -2)
    .attr('dy', 3);

  svg
    .selectAll('.axis-y .tick line')
    .attr('stroke', '#b5b5b5')
    .attr('stroke-dasharray', '4 4')
    .attr('stroke-width', 1);

  svg.selectAll('.axis-y .domain').attr('stroke', 'none');
  svg.selectAll('.axis-x .domain').attr('stroke', 'none');
  svg.selectAll('.axis-x .tick line').attr('stroke', 'none');

  svg
    .append('text')
    .attr('class', 'axis-title')
    .attr('x', -height / 2)
    .attr('y', -36)
    .attr('text-anchor', 'middle')
    .attr('transform', 'rotate(-90)')
    .text('# of Jobs');

  const lowEarningsEndGroup =
    data.length >= 2 ? data[1].group : data[data.length - 1].group;
  const bracketStart = x(data[0].group);
  const bracketEnd = x(lowEarningsEndGroup) + x.bandwidth();
  const bracketY = height + 30;

  const payRange = svg.append('g').attr('class', 'pay-range');

  payRange
    .append('line')
    .attr('x1', bracketStart)
    .attr('x2', bracketEnd)
    .attr('y1', bracketY)
    .attr('y2', bracketY);

  payRange
    .append('line')
    .attr('x1', bracketStart)
    .attr('x2', bracketStart)
    .attr('y1', bracketY - 9)
    .attr('y2', bracketY + 9);

  payRange
    .append('line')
    .attr('x1', bracketEnd)
    .attr('x2', bracketEnd)
    .attr('y1', bracketY - 9)
    .attr('y2', bracketY + 9);

  payRange
    .append('line')
    .attr('x1', bracketStart + 6)
    .attr('x2', bracketStart + 18)
    .attr('y1', bracketY)
    .attr('y2', bracketY);

  payRange
    .append('line')
    .attr('x1', bracketEnd - 18)
    .attr('x2', bracketEnd - 6)
    .attr('y1', bracketY)
    .attr('y2', bracketY);

  payRange
    .append('text')
    .attr('x', (bracketStart + bracketEnd) / 2)
    .attr('y', bracketY + 10)
    .attr('dy', '0.9em')
    .attr('text-anchor', 'middle')
    .text('Low Earnings');

  const fill = (d) => colors[data.findIndex((item) => item.group === d.group)];

  svg
    .selectAll('.bar')
    .data(data)
    .enter()
    .append('rect')
    .attr('class', 'bar')
    .attr('x', (d) => x(d.group))
    .attr('width', x.bandwidth())
    .attr('y', y(0))
    .attr('height', 0)
    .attr('fill', fill)
    .attr('opacity', 0.25)
    .transition()
    .duration(500)
    .attr('y', (d) => y(d.total))
    .attr('height', (d) => Math.abs(y(0) - y(d.total)));

  svg
    .selectAll('.subbar')
    .data(data)
    .enter()
    .append('rect')
    .attr('class', 'subbar')
    .attr('x', (d) => x(d.group))
    .attr('width', x.bandwidth())
    .attr('y', y(0))
    .attr('height', 0)
    .attr('fill', fill)
    .transition()
    .duration(500)
    .attr('y', (d) => y(d.total))
    .attr('height', (d) => Math.abs(y(0) - y(d.total)));
}

async function renderLearnDacJobsChart() {
  await nextTick();

  if (ms.selectedLearnDac !== 'jobs') {
    return;
  }

  renderLearnDacJobsChartBody(learnDacJobsChartContainer.value);
}

const chartData = {
  stats: {
    // habitat: {
    //   habitat_general: {
    //     stat_1: {
    //       number: '57%',
    //       description:
    //         'of coastal habitat is highly vulnerable<br>to 5 ft sea level rise',
    //     },
    //     stat_2: {
    //       number: '89%',
    //       description:
    //         'of upper beach is highly vulnerable<br>to 5 ft sea level rise',
    //     },
    //   },
    //   habitat_strategy: {
    //     stat_1: {
    //       number: "3.5 km<sup style='font-size:16px;'>2</sup>",
    //       description: 'of existing resilient conservation lands to maintain',
    //       color: '#247400',
    //     },
    //     stat_2: {
    //       number: "3.8 km<sup style='font-size:16px;'>2</sup>",
    //       description: 'of resilient landscapes to conserve',
    //       color: '#55FF00',
    //     },
    //     stat_3: {
    //       number: "2.4 km<sup style='font-size:16px;'>2</sup>",
    //       description: 'of habitat to manage in place for resilience',
    //       color: '#F57B7B',
    //     },
    //     stat_4: {
    //       number: "5.6 km<sup style='font-size:16px;'>2</sup>",
    //       description: 'of potential losses of vulnerable habitats to mitigate',
    //       color: '#B50000',
    //     },
    //     stat_5: {
    //       number: "0.3 km<sup style='font-size:16px;'>2</sup>",
    //       description: 'of potential future habitat to conserve and restore',
    //       color: '#E69900',
    //     },
    //     stat_6: {
    //       number: "18 km<sup style='font-size:16px;'>2</sup>",
    //       description: 'of built environment to adapt',
    //       color: '#9D9D9D',
    //     },
    //   },
    // },

    'Los Angeles County': {
      'coastal-jobs': {
        all_jobs: {
          total: {
            number: '16%',
            description:
              'of the jobs in the county are near the<br>coastal zone',
          },
          dac: {
            number: '52%',
            description:
              'of those coastal jobs are very or extremely low paying',
          },
          chart: [
            { group: '<= $1,250', total: 148673, dac: 0 },
            { group: '$1,251 - $3,333', total: 227591, dac: 0 },
            { group: '> $3,333', total: 346607, dac: 0 },
            { group: 'Total', total: 722817, dac: 0 },
          ],
        },
        dac_jobs: {
          total: {
            number: '30%',
            description:
              'of the coastal jobs in the county are held by disadvantaged community residents',
          },
          dac: {
            number: '39%',
            description:
              'of those coastal jobs are very or extremely low paying',
          },
          chart: [
            { group: '<= $1,250', total: 148673, dac: 52148 },
            { group: '$1,251 - $3,333', total: 227591, dac: 93395 },
            { group: '> $3,333', total: 346607, dac: 73774 },
            { group: 'Total', total: 722817, dac: 219317 },
          ],
        },
      },

      'dac-jobs': {
        dac: {
          total: {
            number: '32%',
            description:
              'of the jobs in the county are held by disadvantaged community residents',
          },
          dac: {
            number: '70%',
            description: 'of those jobs are very or extremely low paying',
          },
        },
        chart: [
          { group: '<= $1,250', total: 473759 },
          { group: '$1,251 - $3,333', total: 717401 },
          { group: '> $3,333', total: 522230 },
          { group: 'Total', total: 1713390 },
        ],
      },

      'dac-environment': {
        pollution_score: {
          stat_1: {
            number: '39%',
            description:
              'of the communities in the county have pollution burden scores > 90%',
          },
          stat_2: {
            number: '31%',
            description:
              'of those communities are above the 90th percentile for toxic release',
          },
          definition:
            'Pollution Burden scores are derived from the average percentiles of seven <i>Exposures</i> indicators (ozone and PM2.5 concentrations, diesel PM emissions, drinking water contaminants, pesticide use, toxic releases from facilities, and traffic density) and five <i>Environmental Effects</i> indicators (cleanup sites, impaired water bodies, groundwater threats, hazardous waste facilities and generators, and solid waste sites and facilities).',
        },
        pop_score: {
          stat_1: {
            number: '30%',
            description:
              'of the communities in the county have population characteristic scores > 90%',
          },
          stat_2: {
            number: '41%',
            description:
              'of those communities are above the 90th percentile for low birth rate',
          },
          definition:
            'Population Characteristics scores are derived from the average percentiles of three <i>Sensitive Populations</i> indicators (asthma, cardiovascular disease, and low birth weight, ) and five <i>Socioeconomic Factors</i> indicators (educational attainment, housing burdened low income households, linguistic isolation, poverty, and unemployment).',
        },
        ces_score: {
          stat_1: {
            number: '50%',
            description:
              'of all disadvantaged communities in the state are in the county',
          },
          stat_2: {
            number: '47%',
            description:
              'of the population in the county are living in disadvantaged communities',
          },
          definition:
            'CalEnviroScreen 3.0 scores are derived by multiplying the weighted scores of environmental conditions for <i>Pollution Burden</i> indicators and health and vulnerability factors for <i>Population Characteristic</i> indicators.',
        },
      },
    },

    'Santa Monica': {
      'coastal-jobs': {
        all_jobs: {
          total: {
            number: '49%',
            description:
              'of the jobs in the city are very or extremely low paying ',
          },
          dac: {
            number: '24%',
            description:
              'of the jobs in the city are held by disadvantaged community residents',
          },
          chart: [
            { group: '<= $1,250', total: 17157, dac: 0 },
            { group: '$1,251 - $3,333', total: 25899, dac: 0 },
            { group: '> $3,333', total: 45209, dac: 0 },
            { group: 'Total', total: 88265, dac: 0 },
          ],
        },
        dac_jobs: {
          total: {
            number: '49%',
            description:
              'of the jobs in the city are very or extremely low paying',
          },
          dac: {
            number: '31%',
            description:
              'of those jobs are are held by disadvantaged community residents',
          },
          chart: [
            { group: '<= $1,250', total: 17157, dac: 4703 },
            { group: '$1,251 - $3,333', total: 25899, dac: 8491 },
            { group: '> $3,333', total: 45209, dac: 7595 },
            { group: 'Total', total: 88265, dac: 20789 },
          ],
        },
        drive: {
          stat_1: {
            number: '55%',
            description:
              'of workers in the city travel more than 10 miles to work',
          },
          stat_2: {
            number: '49%',
            description:
              'of those workers hold very or extrememly low paying jobs',
          },
          chart: [
            { group: '< 10 mi', value: 39366, pct: 45 },
            { group: '10 - 24 mi', value: 30221, pct: 34 },
            { group: '25 - 50 mi', value: 9143, pct: 10 },
            { group: '> 50 mi', value: 9535, pct: 11 },
          ],
        },
      },
    },

    'Long Beach': {
      'coastal-jobs': {
        all_jobs: {
          total: {
            number: '55%',
            description:
              'of the jobs in the city are very or extremely low paying',
          },
          dac: {
            number: '34%',
            description:
              'of the jobs in the city are held by disadvantaged community residents',
          },
          chart: [
            { group: '<= $1,250', total: 41848, dac: 0 },
            { group: '$1,251 - $3,333', total: 51409, dac: 0 },
            { group: '> $3,333', total: 76537, dac: 0 },
            { group: 'Total', total: 169794, dac: 0 },
          ],
        },
        dac_jobs: {
          total: {
            number: '55%',
            description:
              'of the jobs in the city are very or extremely low paying',
          },
          dac: {
            number: '39%',
            description:
              'of those jobs are are held by disadvantaged community residents',
          },
          chart: [
            { group: '<= $1,250', total: 41848, dac: 17141 },
            { group: '$1,251 - $3,333', total: 51409, dac: 21507 },
            { group: '> $3,333', total: 76537, dac: 19375 },
            { group: 'Total', total: 169794, dac: 58023 },
          ],
        },
        drive: {
          stat_1: {
            number: '47%',
            description:
              'of workers in the city travel more than 10 miles to work',
          },
          stat_2: {
            number: '49%',
            description:
              'of those workers hold very or extrememly low paying jobs',
          },
          chart: [
            { group: '< 10 mi', value: 90942, pct: 54 },
            { group: '10 - 24 mi', value: 45998, pct: 27 },
            { group: '25 - 50 mi', value: 15235, pct: 9 },
            { group: '> 50 mi', value: 17619, pct: 10 },
          ],
        },
      },
    },
  },
};

watch(
  () => ms.selectedHabitatStrategy,
  () => {
    syncHabitatStrategyLayerVisibility();
  },
  { flush: 'post' },
);

watch(
  () => isHabitatStrategyExpanded.value,
  () => {
    syncHabitatStrategyLayerVisibility();
  },
  { flush: 'post' },
);

watch(
  [() => ms.selectedCoastalJob, selectedGeographyLabel],
  () => {
    renderActiveJobsChart();
    syncCoastalJobLayerVisibility();
  },
  { flush: 'post' },
);

watch(
  () => isCoastalJobsExpanded.value,
  () => {
    syncCoastalJobLayerVisibility();
  },
  { flush: 'post' },
);

watch(
  () => isCoastalAccessExpanded.value,
  () => {
    syncCoastalAccessLayerVisibility();
  },
  { flush: 'post' },
);

watch(
  () => ms.disadCommOpacity,
  () => {
    updateDisadCommOpacity();
  },
  { immediate: true, flush: 'post' },
);

watch(
  [
    () => ms.showJobCensus,
    () => ms.jobSlider,
    () => ms.selectedCoastalJob,
    () => ms.selectedDisadCommGeography,
  ],
  () => {
    syncCoastalJobLayerVisibility();
  },
  { flush: 'post' },
);

watch(
  [() => ms.selectedLearnDac, selectedGeographyLabel],
  () => {
    renderLearnDacJobsChart();
    syncLearnDacLayerVisibility();
    syncEnvironmentalHealthCensusTractVisibility();
  },
  { flush: 'post' },
);

watch(
  () => isLearnDacExpanded.value,
  () => {
    syncLearnDacLayerVisibility();
    syncEnvironmentalHealthCensusTractVisibility();
  },
  { flush: 'post' },
);

watch(
  [
    () => learnDacJobSlider.value,
    () => showLearnDacJobCensus.value,
    () => ms.selectedDisadCommGeography,
    () => ms.selectedLearnDac,
  ],
  () => {
    syncLearnDacLayerVisibility();
  },
  { flush: 'post' },
);

onMounted(() => {
  syncHabitatStrategyLayerVisibility();
  renderActiveJobsChart();
  renderLearnDacJobsChart();
  syncCoastalJobLayerVisibility();
  syncCoastalAccessLayerVisibility();
  syncLearnDacLayerVisibility();
  syncEnvironmentalHealthCensusTractVisibility();
  updateDisadCommOpacity();
});
</script>
<style>
.q-item__section--avatar {
  min-width: 0px !important;
}

.coastal-jobs-chart {
  margin-top: 8px;
  width: 100%;
  overflow: hidden;
}

.coastal-jobs-chart svg {
  background: #ffffff;
  display: block;
}

.coastal-jobs-chart .axis-x text,
.coastal-jobs-chart .axis-y text {
  fill: #686868;
  font-size: 11px;
  font-weight: 600;
}

.coastal-jobs-chart .axis-x path,
.coastal-jobs-chart .axis-y path,
.coastal-jobs-chart .axis-y line {
  stroke: none;
}

.coastal-jobs-chart .axis-y line {
  stroke: #b5b5b5;
  stroke-dasharray: 4 4;
}

.coastal-jobs-chart .axis-title {
  fill: #606060;
  font-size: 13px;
  font-weight: 600;
}

.coastal-jobs-chart .pay-range line {
  stroke: #9c9c9c;
  stroke-width: 2;
}

.coastal-jobs-chart .pay-range text {
  fill: #9c9c9c;
  font-size: 12px;
  font-weight: 600;
}

.job-earnings-slider__title {
  font-size: 18px;
  line-height: 1.15;
  font-weight: 700;
  color: #111111;
  margin-bottom: 6px;
}

.job-earnings-slider .q-slider__track-container {
  height: 5px;
}

.job-earnings-slider .q-slider__track {
  border-radius: 999px;
}

.job-earnings-slider .q-slider__thumb {
  width: 22px;
  height: 22px;
}

.job-earnings-slider .q-slider__marker-labels {
  font-weight: normal;
}

.opacity-controls {
  display: flex;
  align-items: center;
  width: min(100%, 260px);
  margin-left: auto;
  padding-right: 8px;
}
</style>
