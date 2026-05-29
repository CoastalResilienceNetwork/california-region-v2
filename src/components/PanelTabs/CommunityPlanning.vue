<template>
  <div class="panel-tab">
    <div class="panel-tab__header q-ma-sm">
      <div><b>Community Planning</b></div>
      <div class="panel-tab__actions">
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
    <div class="panel-tab__body">
      <q-scroll-area class="panel-tab__scroll-area">
        <arcgis-layer-list
          visibilityAppearance="checkbox"
          reference-element="map"
          @arcgisReady="expandItemGroup"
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
  arcgisLayerList.listItemCreatedFunction = (event) => {
    console.log('layer-list item created', event);
  };
}

onMounted(() => {
  //turn off all layers
  let map = document.querySelector('arcgis-map').map;
  map.layers.forEach(function (layer) {
    layer.visible = false;
    layer.listMode = 'hide'; //hide from layer list
  });
  let layer = map.findLayerById('communityPlanningVentura');
  let layer2 = map.findLayerById('communityPlanningMonterey');

  layer.visible = true;
  layer2.visible = true;
  layer.listMode = 'show'; //show in layer list
  layer2.listMode = 'show';

  console.log(layer);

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

<style scoped>
.panel-tab {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.panel-tab__header {
  display: flex;
  position: relative;
}

.panel-tab__actions {
  position: absolute;
  right: 0;
  top: 0;
}

.panel-tab__body {
  flex: 1;
  min-height: 0;
  overflow: hidden;
}

.panel-tab__scroll-area {
  height: 100%;
}
</style>
