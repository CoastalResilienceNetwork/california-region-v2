<template>
  <div style="width: 100% !important">
    <div class="q-ma-sm" style="display: flex">
      <div><b>Flood & Sea Level Rise</b></div>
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
        <q-chip
          color="primary"
          text-color="white"
          class="bg-black"
          dense
          style="height: 15px !important"
          >1<q-tooltip
            class="text-body2"
            style="width: 300px; background-color: #ccd5d5; color: #333"
            anchor="center right"
            self="center start"
            >Geographic areas where climate change/sea level rise vulnerability
            studies have been conducted.</q-tooltip
          ></q-chip
        >
        <b>Select a Region:</b>
        <div style="display: flex">
          <q-select
            v-model="ms.selectedSlrRegion"
            :options="regionOptions"
            emit-value
            map-options
            options-dense
            dense
            outlined
            clearable
            class="q-mt-sm"
            style="width: 100%"
            @update:model-value="ms.updateMapExtent(ms.selectedSlrRegion)"
          ></q-select>
          <div
            class="q-mt-xs q-ml-xs"
            style="display: flex; align-items: center"
          >
            <q-btn
              class="q-mx-xs"
              text-color="white"
              style="width: 10px; height: 15px"
              icon="assignment_outlined"
              color="grey-9"
              :disabled="!ms.selectedSlrRegion ? true : false"
              @click="downloadReport"
            >
              <q-tooltip>Report</q-tooltip>
            </q-btn>
            <!-- <q-btn
              class="q-mx-xs"
              text-color="white"
              style="width: 10px; height: 15px"
              icon="layers_outlined"
              color="grey-9"
              :disabled="!ms.selectedSlrRegion ? true : false"
            >
              <q-tooltip>Data</q-tooltip>
            </q-btn> -->
          </div>
        </div>
      </div>
      <br />
      <div>
        <q-chip
          color="primary"
          text-color="white"
          class="bg-black"
          dense
          style="height: 15px !important"
          >2<q-tooltip
            class="text-body2"
            style="width: 300px; background-color: #ccd5d5; color: #333"
            anchor="center right"
            self="center start"
            >Spatial extent for different coastal hazards that may affect
            coastal assets. Impact zones were estimated across multiple planning
            horizons.</q-tooltip
          ></q-chip
        >
        <b>Select a Hazard:</b>
        <q-select
          v-model="ms.selectedSlrHazard"
          :options="hazardOptions[ms.selectedSlrRegion]"
          emit-value
          map-options
          options-dense
          dense
          outlined
          clearable
          class="q-mt-sm"
          @update:model-value="displayLayer()"
        ></q-select>
        <div v-if="ms.selectedSlrRegion != 'ventura'">
          <q-checkbox
            v-model="ms.floodSlrAggregate"
            v-if="
              ms.selectedSlrRegion == 'Monterey' ||
              (ms.selectedSlrRegion == 'Santa Barbara' &&
                ms.selectedSlrHazard != 'fluvial_flooding')
            "
            size="xs"
            color="primary"
            class="q-mt-xs"
            label="aggregate data"
          ></q-checkbox>
          <q-checkbox
            v-model="ms.floodSlrArmoring"
            v-if="
              (ms.selectedSlrRegion == 'los_angeles' &&
                ms.selectedSlrHazard == 'storm_flooding') ||
              (ms.selectedSlrRegion == 'los_angeles' &&
                ms.selectedSlrHazard == 'coastal_erosion') ||
              ms.selectedSlrRegion == 'santa_barbara'
            "
            size="xs"
            color="primary"
            class="q-mt-xs"
            label="with armoring"
          ></q-checkbox>
        </div>
      </div>
      <br />
      <div v-if="ms.selectedSlrHazard !== 'slr'">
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
                change.</q-tooltip
              ></q-chip
            >
            <b>Climate Year:</b>
          </div>
          <div style="width: 40%; position: absolute; right: 30px">
            <q-slider
              v-model="ms.slrClimateYear"
              :disable="ms.relativeRisk == true ? true : false"
              :min="1"
              :max="4"
              :step="1"
              :marker-labels="climateYearLabels"
              snap
              @update:model-value="displayLayer()"
            ></q-slider>
          </div>
        </div>
        <br />
        <br />
        <div
          style="display: flex"
          v-if="
            !(
              ms.selectedSlrHazard == 'cliff_erosion' &&
              ms.selectedSlrRegion == 'los_angeles'
            )
          "
        >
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
                >Sea level rise scenarios (low, medium, and high) based on the
                regional sea level rise amounts.</q-tooltip
              ></q-chip
            >
            <b>Sea Level Rise:</b>
          </div>
          <div style="width: 40%; position: absolute; right: 30px">
            <q-slider
              v-model="ms.seaLevelRise"
              :disable="ms.relativeRisk == true ? true : false"
              :min="1"
              :max="3"
              :step="1"
              :marker-labels="seaLevelMarkerLabels"
              snap
              @update:model-value="displayLayer()"
            ></q-slider>
          </div>
        </div>
      </div>
      <div v-else>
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
                >Sea level rise inundation scenarios ranging from zero to six
                feet above mean higher high water (MHHW).</q-tooltip
              ></q-chip
            >
            <b>Sea Level Rise (ft):</b>
          </div>
          <div style="width: 40%; position: absolute; right: 30px">
            <q-slider
              class="q-mr-sm"
              v-model="ms.calSeaLevelRise"
              :min="0"
              :max="6"
              :step="1"
              snap
              :marker-labels="calSlrLabels"
            ></q-slider>
          </div>
        </div>
      </div>
      <br />
      <br />
      <div>
        <div>
          <q-checkbox
            v-model="ms.relativeRisk"
            v-if="ms.selectedSlrRegion == 'los_angeles'"
            size="xs"
            color="primary"
            class="q-mt-xs"
            >Relative Risk Zones</q-checkbox
          >
        </div>
        <div style="display: flex; width: 35%; position: absolute; right: 15px">
          <q-slider
            class="q-mr-sm"
            v-model="ms.slrOpacity"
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
  </div>
</template>
<script setup>
import { computed, ref, watch } from 'vue';
import { useMapStore } from '../../store/index';

const ms = useMapStore();
const opacitySliderVisible = ref(false);

const climateYearLabels = [
  { label: 'Current', value: 1 },
  { label: '2030', value: 2 },
  { label: '2050', value: 3 },
  { label: '2100', value: 4 },
];

const seaLevelMarkerLabels = [
  { label: 'Low', value: 1 },
  { label: 'Medium', value: 2 },
  { label: 'High', value: 3 },
];

const calSeaLevelRise = [
  { label: '0', value: 0 },
  { label: '1', value: 1 },
  { label: '2', value: 2 },
  { label: '3', value: 3 },
  { label: '4', value: 4 },
];

const calSlrLabels = [
  { label: '0', value: 0 },
  { label: '1', value: 1 },
  { label: '2', value: 2 },
  { label: '3', value: 3 },
  { label: '4', value: 4 },
  { label: '5', value: 5 },
  { label: '6', value: 6 },
];

const regionOptions = [
  { label: 'California (statewide)', value: 'california' },
  { label: 'Los Angeles', value: 'los_angeles' },
  { label: 'Monterey', value: 'monterey' },
  { label: 'Santa Barbara', value: 'santa_barbara' },
  { label: 'Ventura', value: 'ventura' },
];

const calHazard = [{ label: 'Sea Level Rise', value: 'slr' }];
const laHazard = [
  { label: 'Storm Flooding', value: 'storm_flooding' },
  { label: 'Coastal Erosion', value: 'coastal_erosion' },
  { label: 'Cliff Erosion', value: 'cliff_erosion' },
  { label: 'Rising Tide', value: 'rising_tide' },
];
const montereyHazard = [
  { label: 'Storm Flooding', value: 'storm_flooding' },
  { label: 'Dune Erosion', value: 'dune_erosion' },
  { label: 'Cliff Erosion', value: 'cliff_erosion' },
  { label: 'Rising Tide', value: 'rising_tide' },
];
const santaHazard = [
  { label: 'Storm Flooding', value: 'storm_flooding' },
  { label: 'Fluvial Flooding', value: 'fluvial_flooding' },
  { label: 'Dune Erosion', value: 'dune_erosion' },
  { label: 'Cliff Erosion', value: 'cliff_erosion' },
  { label: 'Rising Tide', value: 'rising_tide' },
];
const venturaHazard = [
  { label: 'Storm Flooding', value: 'storm_flooding' },
  { label: 'Fluvial Flooding', value: 'fluvial_flooding' },
  { label: 'Storm Wave Impact', value: 'storm_wave_impact' },
  { label: 'Coastal Erosion', value: 'coastal_erosion' },
  { label: 'Rising Tide', value: 'rising_tide' },
];

const hazardOptions = {
  california: calHazard,
  los_angeles: laHazard,
  monterey: montereyHazard,
  santa_barbara: santaHazard,
  ventura: venturaHazard,
};

// FUNCTIONS

function toggleOpacity() {
  opacitySliderVisible.value = !opacitySliderVisible.value;
}

function downloadReport() {
  if (ms.selectedSlrRegion === 'california') {
    window.open(
      'https://coast.noaa.gov/floodexposure/#-10575352,4439107,5z',
      '_blank',
      'noopener',
    );
    return;
  }

  const reportFileMap = {
    los_angeles: 'SLR_LosAngeles.pdf',
    monterey: 'SLR_Monterey.pdf',
    santa_barbara: 'SLR_SantaBarbara.pdf',
    ventura: 'SLR_Ventura.pdf',
  };

  const reportFileName = reportFileMap[ms.selectedSlrRegion];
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

function downloadData() {
  // if statements based on vmodel geography selection
}

function updateFloodSlrOpacity() {
  const mapEl = document.querySelector('arcgis-map');
  const webMap = mapEl?.view?.map;
  if (!webMap) {
    return;
  }

  const opacity = Math.max(0, Math.min(100, ms.slrOpacity)) / 100;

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

  const selectedRegionGroup = ms.selectedSlrRegion
    ? webMap.findLayerById(`floodSlr_${ms.selectedSlrRegion}`)
    : null;
  applyOpacityToLayerTree(selectedRegionGroup);

  const relativeRiskLayer = webMap.findLayerById('floodSlrRelativeRisk');
  if (relativeRiskLayer && typeof relativeRiskLayer.opacity === 'number') {
    relativeRiskLayer.opacity = opacity;
  }

  for (let i = 0; i <= 6; i += 1) {
    const statewideLayer = webMap.findLayerById(`floodSlr${i}`);
    if (statewideLayer && typeof statewideLayer.opacity === 'number') {
      statewideLayer.opacity = opacity;
    }
  }
}

function displayLayer() {
  const mapEl = document.querySelector('arcgis-map');
  if (!mapEl?.view) return;

  const mapView = mapEl.view;
  const webMap = mapEl?.view?.map;
  if (!webMap) return;

  const layerGroupId = 'floodSlr_' + ms.selectedSlrRegion;

  // Map hazard values to layer key prefixes
  const hazardKeyMap = {
    rising_tide: 'tide',
    storm_flooding: 'storm_flood',
    cliff_erosion: 'cliff_erosion',
    coastal_erosion: 'coastal_erosion',
    dune_erosion: 'dune_erosion',
    fluvial_flooding: 'fluvial_flood',
    storm_wave_impact: 'storm_wave',
  };

  // Map climate year values to year strings
  const yearMap = {
    1: '2010',
    2: '2030',
    3: '2050',
    4: '2100',
  };

  // Map SLR level values to strings
  const slrLevelMap = {
    1: 'existing',
    2: 'medium',
    3: 'high',
  };

  const hazardGroupBase = hazardKeyMap[ms.selectedSlrHazard];
  if (!hazardGroupBase) return;

  const selectedYear = yearMap[ms.slrClimateYear];
  const selectedSlrLevel = slrLevelMap[ms.seaLevelRise];
  if (!selectedYear) return;

  const isLosAngelesCliffErosion =
    ms.selectedSlrRegion == 'los_angeles' &&
    ms.selectedSlrHazard == 'cliff_erosion';

  // Some regions use mixed naming conventions. Try exact match first,
  // then gracefully fall back to existing/medium/high variants for that year.
  const layerTitleCandidates = isLosAngelesCliffErosion
    ? [`${hazardGroupBase}|${selectedYear}`]
    : [
        `${hazardGroupBase}|${selectedYear}|${selectedSlrLevel}`,
        `${hazardGroupBase}|${selectedYear}|existing`,
        `${hazardGroupBase}|${selectedYear}|medium`,
        `${hazardGroupBase}|${selectedYear}|high`,
        `${hazardGroupBase}|${selectedYear}`,
      ];

  let groupTitle = '';
  if (ms.floodSlrAggregate && !ms.floodSlrArmoring) {
    groupTitle = hazardGroupBase + '_aggregate';
  } else if (ms.floodSlrArmoring && !ms.floodSlrAggregate) {
    groupTitle = hazardGroupBase + '_armor';
  } else if (ms.floodSlrAggregate && ms.floodSlrArmoring) {
    groupTitle = hazardGroupBase + '_aggregate_armor';
  } else {
    groupTitle = hazardGroupBase;
  }
  const group = webMap.findLayerById(layerGroupId);
  if (!group?.layers) return;

  let targetLayer = null;

  group.visible = true;
  group.layers.forEach((hazardGroup) => {
    const isSelectedGroup = hazardGroup.title === groupTitle;
    hazardGroup.visible = isSelectedGroup;

    if (!hazardGroup.layers) {
      return;
    }

    const selectedLayerForGroup =
      layerTitleCandidates
        .map((title) =>
          hazardGroup.layers.find((layer) => layer.title === title),
        )
        .find(Boolean) ||
      hazardGroup.layers.find(
        (layer) =>
          layer.title === `${hazardGroupBase}|${selectedYear}` ||
          layer.title?.startsWith(`${hazardGroupBase}|${selectedYear}|`),
      );

    hazardGroup.layers.forEach((layer) => {
      const isTargetLayer = isSelectedGroup && layer === selectedLayerForGroup;
      layer.visible = isTargetLayer;

      if (isTargetLayer) {
        targetLayer = layer;
      }
    });
  });

  if (targetLayer?.fullExtent) {
    mapView.goTo(targetLayer.fullExtent);
  }

  updateFloodSlrOpacity();
}

// WATCHERS
watch(
  () => ms.relativeRisk,
  () => {
    let webMap = document.querySelector('arcgis-map').view.map;
    let layer = webMap.findLayerById('floodSlrRelativeRisk');

    if (ms.relativeRisk == true) {
      layer.visible = true;
    } else {
      layer.visible = false;
    }

    updateFloodSlrOpacity();
  },
);

watch(
  () => ms.selectedSlrRegion,
  () => {
    ms.selectedSlrHazard = null;
    ms.slrClimateYear = 1;
    ms.seaLevelRise = 1;
    ms.slrOpacity = 100;
    ms.calSeaLevelRise = 0;
    ms.floodSlrArmoring = false;
    ms.floodSlrAggregate = false;
    ms.relativeRisk = false;
  },
);

watch(
  () => ms.slrClimateYear,
  (newValue, oldValue) => {
    if (newValue === oldValue && oldValue !== undefined) return;
    displayLayer();
  },
  { immediate: true },
);

watch(
  () => ms.seaLevelRise,
  () => {
    displayLayer();
  },
);

watch(
  () => ms.floodSlrArmoring,
  () => {
    displayLayer();
  },
);

watch(
  () => ms.slrOpacity,
  () => {
    updateFloodSlrOpacity();
  },
  { flush: 'post' },
);

watch(
  () => ms.calSeaLevelRise,
  (newValue) => {
    if (ms.selectedSlrRegion == 'california') {
      const mapEl = document.querySelector('arcgis-map');
      const webMap = mapEl?.view?.map;
      if (!webMap) return;

      // Keep only one NOAA SLR layer visible so the map and legend stay in sync.
      for (let i = 0; i <= 6; i += 1) {
        const slrLayer = webMap.findLayerById(`floodSlr${i}`);
        if (slrLayer) slrLayer.visible = false;
      }

      const layerId = `floodSlr${newValue}`;
      const layer = webMap.findLayerById(layerId);
      if (!layer) return;

      layer.visible = true;
      webMap.layers.reorder(layer, webMap.layers.length - 1);
      updateFloodSlrOpacity();
    }
  },
  { immediate: true },
);
</script>

<style scoped></style>
