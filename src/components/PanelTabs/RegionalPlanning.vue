<template>
  <div style="width: 100% !important">
    <div class="q-ma-sm" style="display: flex">
      <div><b>Regional Planning</b></div>
      <div style="position: absolute; right: 0px; top: 0px">
        <q-btn
          flat
          icon="print_outlined"
          style="height: 10px; width: 10px"
        ></q-btn>
        <q-btn
          flat
          icon="close"
          style="height: 10px; width: 10px"
          @click="ms.minimizePanel()"
        ></q-btn>
      </div>
    </div>
    <q-separator />
    <div>
      <q-scroll-area
        :style="
          mobile ? 'height: calc(100vh - 390px)' : 'height: calc(100vh - 100px)'
        "
      >
        <arcgis-layer-list
          visibilityAppearance="checkbox"
          reference-element="map"
          @arcgisReady="expandItemGroup()"
          class="q-pr-sm"
        ></arcgis-layer-list>
      </q-scroll-area>
    </div>
    <q-separator />
  </div>
</template>
<script setup>
import { onMounted } from 'vue';
import { useMapStore } from '../../store/index';

const ms = useMapStore();

function expandItemGroup(event) {
  // Use the component that emitted arcgisReady.
  const arcgisLayerList = event?.target;

  if (!arcgisLayerList) {
    console.warn('arcgis-layer-list is not ready yet.');
    return;
  }

  console.log('arcgis-layer-list ready: attaching listItemCreatedFunction');

  // A function that executes each time a ListItem is created for a layer.
  // arcgisLayerList.listItemCreatedFunction = (event) => {
  //   console.log('layer-list item created', event);
  // };
}

onMounted(() => {
  //turn off all layers
  let map = document.querySelector('arcgis-map').map;
  map.layers.forEach(function (layer) {
    layer.visible = false;
    layer.listMode = 'hide'; //hide from layer list
  });
  let layer = map.findLayerById('regionalPlanning');
  let layer2 = map.findLayerById('calGovRegionalPlanning');
  layer.visible = true;
  layer2.visible = true;
  layer.listMode = 'show';
  layer2.listMode = 'show';

  layer.when(() => {
    layer.allLayers.items.forEach((sublayer) => {
      sublayer.listMode = 'show';
    });
  });
  layer2.when(() => {
    layer2.allLayers.items.forEach((sublayer) => {
      sublayer.listMode = 'show';
    });
  });
});
</script>
