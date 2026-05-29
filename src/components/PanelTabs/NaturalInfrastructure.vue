<template>
  <div style="width: 100% !important">
    <div class="q-ma-sm" style="display: flex">
      <div><b>Natural Infrastructure Blueprint</b></div>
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
        <div class="q-mt-sm">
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
              v-model="ms.selectedNatInfraGeography"
              :options="geographyOptions"
              emit-value
              map-options
              options-dense
              dense
              outlined
              clearable
              class="q-mt-sm"
              style="width: 50%"
              @update:model-value="
                ms.updateMapExtent(ms.selectedNatInfraGeography)
              "
            ></q-select>
            <div
              class="q-mt-xs q-ml-xs"
              style="display: flex; align-items: center; width: 50%"
            >
              <q-btn
                class="q-mx-xs"
                text-color="white"
                style="width: 100%"
                icon="description_outlined"
                color="grey-9"
                label="Report"
                @click="downloadReport"
              >
              </q-btn>
            </div>
          </div>
        </div>
        <div class="q-mt-sm">
          <div>
            <q-chip
              color="primary"
              text-color="white"
              class="bg-black"
              dense
              style="height: 15px !important"
              >2</q-chip
            >
            <b>Choose a Backshore Type</b>
          </div>
          <q-select
            v-model="ms.backshoreType"
            :options="backshoreType"
            emit-value
            map-options
            options-dense
            dense
            outlined
            clearable
            class="q-mt-sm"
          ></q-select>
        </div>
        <div class="q-mt-sm">
          <div>
            <q-chip
              color="primary"
              text-color="white"
              class="bg-black"
              dense
              style="height: 15px !important"
              >3</q-chip
            >
            <b>Choose a Natural Infrastructure Type</b>
          </div>
          <q-select
            v-model="ms.natInfraType"
            :options="natInfraType[ms.backshoreType]"
            emit-value
            map-options
            options-dense
            dense
            outlined
            clearable
            class="q-mt-sm"
            @update:model-value="displayLayer()"
          ></q-select>
          <div class="q-my-md">
            <div v-if="ms.natInfraType == 'Dune'">
              Coastal sand dunes are natural shore form systems consisting of
              wind-blown sand and native plants located landward of the annual
              extreme wave runup zone along the beach. Dunes act as coastal
              defense by providing sand storage to buffer erosion during extreme
              events and dissipating wave energy. Vegetated dunes further
              enhance physical processes and add ecological value. Vegetation
              acts to trap deposited sand particles and contribute to growth of
              the dune. Established plants not only trap sand, but also
              wind-born seeds to further enhance the vegetation of the dunes.
              Vegetated dunes also provide dynamic habitat for a diversity of
              wildlife. Established plants provide shelter from wind and sun for
              birds, mammals, reptiles, amphibians, and insects, many of which
              feed on nectar, seeds, or the plants themselves. Roots stabilize
              the sand for burrowing animals. Beaches and dunes together provide
              a range of habitats necessary for foraging, resting, roosting, and
              nesting of shorebirds.
            </div>
            <div v-if="ms.natInfraType == 'Cobble'">
              Cobble berms are mounds of rounded rock sorted and shaped by wave
              action. They are most prevalent at river and creek mouths but also
              form at the base of cliffs, whether as lag deposits (typically
              below sandy beach and exposed when the sand scours away) or as
              higher, well-developed berms that extend to higher levels of wave
              run-up. Where cobble deposits naturally occur, cobble is
              seasonally exposed or covered with a sand layer. Gravel-cobble
              systems, such as those found in Puget Sound (WA), are the higher
              latitude analogs to sand-cobble systems in central and southern CA
              (Pacifica State Beach and Surfer’s Point Managed Retreat). In
              areas where cobble deposits are not naturally occurring, cobble
              berms are referred to as dynamic revetments. A few examples of
              where dynamic revetments have been successfully installed include:
              Ocean Beach (San Francisco, CA), Chula Vista Bayfront (San Diego
              Bay, CA) and Cape Lookout State Park (OR).
            </div>
            <div v-if="ms.natInfraType == 'Oyster'">
              Oyster reefs are large aggregations of living oysters and oyster
              shells located in the intertidal and/or subtidal zones. The
              geomorphic function of oyster reefs is two-fold. Oyster reefs
              reduce bottom shear stress from waves and currents at lower tides
              and aid in sediment recruitment and retention. When located in
              bays and estuaries, native oyster reefs are most effective at
              dissipating wave energy at mean tide and lower tide levels. Oyster
              reefs also reduce shoreline erosion potential and support
              vegetation growth in the low intertidal zone. Reefs create
              physical complexity in mudflats, which influences the ecological
              value of these areas. Oyster reefs bolster the ecological function
              of a project site by increasing habitat diversity within the low
              intertidal and subtidal zones and improving water clarity through
              filtration of suspended particles. Decreased turbidity encourages
              growth of submerged aquatic vegetation and subsequent habitat
              creation for crustaceans, fish and other organisms..
            </div>
            <div v-if="ms.natInfraType == 'Marsh Sill'">
              A marsh sill is a low-profile stone structure, combined with a
              vegetated slope, constructed in water parallel to an existing
              shoreline. Sills can be constructed out of cobble or rock
              fragments. Marsh sills encourage shoreline stabilization by
              allowing sand and sediment to accumulate between the sill and
              shoreline. Wave action is dissipated on the stone structure,
              rather than the natural shore. Sediment accretion and marsh growth
              potential is enhanced due to the protection that the sill
              provides. Marsh vegetation and/or backshore development of the
              sill benefit from added coastal defense. As sea levels rise, the
              effectiveness of a marsh sill is gradually reduced since increased
              water levels allow larger waves to break further up the structure.
              Wave action higher up on the sill slope may potentially damage the
              sill and any infrastructure or vegetation behind the sill. Rapid
              submergence of the structure also renders it incapable of
              providing coastal defense.
            </div>
          </div>
        </div>
        <div class="q-mt-sm">
          <div>
            <q-chip
              color="primary"
              text-color="white"
              class="bg-black"
              dense
              style="height: 15px !important"
              >4</q-chip
            >
            <b>Choose a Background Base Layer</b>
          </div>
          <q-btn-toggle
            v-model="ms.backgroundBaseLayer"
            class="q-mt-sm"
            unelevated
            spread
            toggle-color="primary"
            style="border: 1px solid grey"
            @update:model-value="displayBackshore"
            :options="[
              { label: 'Sea Level Rise', value: 'slr' },
              { label: 'No Background', value: 'nb' },
            ]"
          ></q-btn-toggle>
        </div>
      </div>
    </div>
    <br />
    <div style="display: flex; width: 35%; position: absolute; right: 15px">
      <q-slider
        class="q-mr-sm"
        v-model="ms.natInfraOpacity"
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
</template>
<script setup>
import { ref, watch } from 'vue';
import { useMapStore } from '../../store/index';
const ms = useMapStore();
const opacitySliderVisible = ref(false);

function toggleOpacity() {
  opacitySliderVisible.value = !opacitySliderVisible.value;
}

function downloadReport() {
  const reportFileName = 'NaturalInfrastructure_TechRep_FINAL.pdf';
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

const geographyOptions = [
  { label: 'Monterey Bay', value: 'monterey' },
  { label: 'Ventura', value: 'ventura' },
];

const backshoreType = [
  { label: 'Sheltered Water', value: 'sheltered_water' },
  { label: 'Open Coast', value: 'open_coast' },
];

const shelteredWaterNatInfraOptions = [
  { label: 'Vegetated Dunes', value: 'Dune' },
  { label: 'Cobble Berms', value: 'Cobble' },
  { label: 'Oyster Reef', value: 'Oyster' },
  { label: 'Marsh Sill', value: 'Marsh Sill' },
];

const openCoastNatInfraOptions = [
  { label: 'Vegetated Dunes', value: 'Dune' },
  { label: 'Cobble Berms', value: 'Cobble' },
];

const natInfraType = {
  sheltered_water: shelteredWaterNatInfraOptions,
  open_coast: openCoastNatInfraOptions,
};

function updateNatInfraOpacity() {
  const mapElement = document.querySelector('arcgis-map');
  const webMap = mapElement?.view?.map;
  if (!webMap) {
    return;
  }

  const natInfraBlueprint = webMap.findLayerById(
    'natural_infrastructure_blueprint',
  );
  if (!natInfraBlueprint) {
    return;
  }

  const opacity = Math.max(0, Math.min(100, ms.natInfraOpacity)) / 100;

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

  applyOpacityToLayerTree(natInfraBlueprint);
}

function displayLayer() {
  const webMap = document.querySelector('arcgis-map').view.map;
  const mapView = document.querySelector('arcgis-map').view;

  // Find the natural_infrastructure_blueprint group layer
  const natInfraBlueprint = webMap.findLayerById(
    'natural_infrastructure_blueprint',
  );

  if (natInfraBlueprint && natInfraBlueprint.allLayers) {
    // Access the monterey or ventura group layer within natural_infrastructure_blueprint
    const geographyLayer = natInfraBlueprint.allLayers.items.find(
      (layer) => layer.id === ms.selectedNatInfraGeography,
    );

    if (geographyLayer && geographyLayer.allLayers) {
      geographyLayer.allLayers.items.forEach((subLayer) => {
        if (subLayer.title === ms.natInfraType) {
          subLayer.visible = true;
          mapView.goTo(subLayer.fullExtent);
        } else {
          subLayer.visible = false;
        }
      });
    }
  }

  updateNatInfraOpacity();
}

function displayBackshore(backgroundBaseLayer = ms.backgroundBaseLayer) {
  const arcgisMap = document.querySelector('arcgis-map');
  const webMap = arcgisMap?.view?.map;

  if (!webMap) {
    return;
  }

  const natInfraBlueprint = webMap.findLayerById(
    'natural_infrastructure_blueprint',
  );

  if (!natInfraBlueprint || !natInfraBlueprint.allLayers) {
    return;
  }

  const seaLevelRiseGroup = natInfraBlueprint.layers.items.find(
    (layer) => layer.id === 'sea_level_rise',
  );

  if (!seaLevelRiseGroup || !seaLevelRiseGroup.layers) {
    return;
  }

  let targetSlrLayerKey = null;
  if (ms.selectedNatInfraGeography === 'ventura') {
    targetSlrLayerKey = 'slr_nib_ventura';
  } else if (ms.selectedNatInfraGeography === 'monterey') {
    targetSlrLayerKey = 'slr_nib_monterey';
  }

  seaLevelRiseGroup.layers.items.forEach((layer) => {
    const matchesSlrLayer =
      layer.title === 'slr_nib_ventura' || layer.title === 'slr_nib_monterey';

    if (matchesSlrLayer) {
      if (backgroundBaseLayer !== 'slr') {
        layer.visible = false;
        return;
      }

      const isTarget = layer.title === targetSlrLayerKey;
      layer.visible = Boolean(targetSlrLayerKey) && isTarget;
    }
  });

  const geographyGroup = natInfraBlueprint.layers.items.find(
    (layer) => layer.id === ms.selectedNatInfraGeography,
  );

  if (geographyGroup) {
    const geographyIndex = natInfraBlueprint.layers.indexOf(geographyGroup);
    const targetIndex = Math.max(0, geographyIndex - 1);
    natInfraBlueprint.layers.reorder(seaLevelRiseGroup, targetIndex);
  }

  updateNatInfraOpacity();
}

watch(
  () => ms.selectedNatInfraGeography,
  () => {
    ms.backshoreType = null;
    ms.natInfraType = null;
    ms.backgroundBaseLayer = 'nb';
    // turn off all layers within the natural_infrastructure_blueprint group layer
    const webMap = document.querySelector('arcgis-map').view.map;
    const natInfraBlueprint = webMap.findLayerById(
      'natural_infrastructure_blueprint',
    );
    if (natInfraBlueprint && natInfraBlueprint.allLayers) {
      natInfraBlueprint.allLayers.items.forEach((geographyLayer) => {
        if (geographyLayer.allLayers) {
          geographyLayer.allLayers.items.forEach((subLayer) => {
            subLayer.visible = false;
          });
        }
      });
    }

    updateNatInfraOpacity();
  },
);

watch(
  () => ms.natInfraOpacity,
  () => {
    updateNatInfraOpacity();
  },
  { immediate: true, flush: 'post' },
);
</script>
<style scoped></style>
