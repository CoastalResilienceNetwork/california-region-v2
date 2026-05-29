<template>
  <TheHeader></TheHeader>
  <q-splitter
    v-model="ms.splitterModel"
    :limits="[4, 100]"
    :style="
      !smallScreen
        ? 'height: calc(100vh - 50px)'
        : 'height: calc(100vh - 50px); width: 100%; position: absolute'
    "
    disable
    :horizontal="smallScreen"
  >
    <template v-slot:before>
      <div v-if="!smallScreen" class="left-panel-layout">
        <div class="left-tabs-rail">
          <q-tabs v-model="ms.tab" vertical class="text-white bg-grey-9">
            <q-tab
              name="start"
              @click="restorePanel('start')"
              :style="
                ms.tab == 'start' ? 'background-color: #3b648f' : '#424242'
              "
            >
              <img
                src="/tabIcons/start.png"
                alt="Get Started"
                class="tab-icon"
              />
              <q-tooltip
                class="text-body2"
                style="width: fit-content; color: white"
                anchor="center right"
                self="center start"
                >Get Started</q-tooltip
              >
            </q-tab>
            <q-tab
              name="floodSLR"
              @click="restorePanel('floodSLR')"
              :style="
                ms.tab == 'floodSLR' ? 'background-color: #3b648f' : '#424242'
              "
            >
              <img
                src="/tabIcons/slr.png"
                alt="Sea Level Rise"
                class="tab-icon"
              />
              <q-tooltip
                class="text-body2"
                style="width: fit-content; color: white"
                anchor="center right"
                self="center start"
                >Flood & Sea Level Rise</q-tooltip
              >
            </q-tab>
            <q-tab
              name="enba"
              @click="restorePanel('enba')"
              :style="
                ms.tab == 'enba' ? 'background-color: #3b648f' : '#424242'
              "
            >
              <img src="/tabIcons/enba.png" alt="Economics" class="tab-icon" />
              <q-tooltip
                class="text-body2"
                style="width: fit-content; color: white"
                anchor="center right"
                self="center start"
                >Economics of Nature-based Adaptation</q-tooltip
              >
            </q-tab>
            <q-tab
              name="disadvantagedComm"
              @click="restorePanel('disadvantagedComm')"
              :style="
                ms.tab == 'disadvantagedComm'
                  ? 'background-color: #3b648f'
                  : '#424242'
              "
            >
              <img
                src="/tabIcons/disad_comm.png"
                alt="Disadvantaged Communities"
                class="tab-icon"
              />
              <q-tooltip
                class="text-body2"
                style="width: fit-content; color: white"
                anchor="center right"
                self="center start"
                >Disadvantaged Communities & Coastal Habitat</q-tooltip
              >
            </q-tab>
            <q-tab
              name="naturalInfrastructure"
              @click="restorePanel('naturalInfrastructure')"
              :style="
                ms.tab == 'naturalInfrastructure'
                  ? 'background-color: #3b648f'
                  : '#424242'
              "
            >
              <img
                src="/tabIcons/infrastructure.png"
                alt="Infrastructure"
                class="tab-icon"
              />
              <q-tooltip
                class="text-body2"
                style="width: fit-content; color: white"
                anchor="center right"
                self="center start"
                >Natural Infrastructure Blueprint</q-tooltip
              >
            </q-tab>
            <q-tab
              name="communityPlanning"
              @click="restorePanel('communityPlanning')"
              :style="
                ms.tab == 'communityPlanning'
                  ? 'background-color: #3b648f'
                  : '#424242'
              "
            >
              <img
                src="/tabIcons/comm_planning.png"
                alt="Community planning"
                class="tab-icon"
              />
              <q-tooltip
                class="text-body2"
                style="width: fit-content; color: white"
                anchor="center right"
                self="center start"
                >Community Planning</q-tooltip
              >
            </q-tab>
            <q-tab
              name="regionalPlanning"
              @click="restorePanel('regionalPlanning')"
              :style="
                ms.tab == 'regionalPlanning'
                  ? 'background-color: #3b648f'
                  : '#424242'
              "
            >
              <img
                src="/tabIcons/regional_planning.png"
                alt="Regional Planning"
                class="tab-icon"
              />
              <q-tooltip
                class="text-body2"
                style="width: fit-content; color: white"
                anchor="center right"
                self="center start"
                >Regional Planning</q-tooltip
              >
            </q-tab>
          </q-tabs>
        </div>
        <div
          id="the-left-panel"
          v-show="ms.leftPanelVisible"
          class="left-panel-host"
        >
          <TheLeftPanel></TheLeftPanel>
        </div>
      </div>
      <div v-else>
        <TheMap></TheMap>
      </div>
    </template>
    <template v-slot:after>
      <div v-if="!smallScreen" class="map-panel-wrapper">
        <TheMap></TheMap>
        <q-btn
          v-if="!ms.leftPanelVisible"
          icon="keyboard_double_arrow_right"
          @click="expandPanelIfCollapsed"
          class="shadow-2 bg-white"
          direction="up"
          color="primary"
          square
          outline
          style="
            position: absolute;
            height: 35px;
            width: 35px;
            left: 14px;
            top: 58px;
          "
          padding="xs"
          vertical-actions-align="right"
        >
          <q-tooltip
            class="bg-white text-black"
            anchor="center right"
            self="center start"
            style="border-radius: 0px; font-size: 14px"
          >
            Expand Panel
          </q-tooltip>
        </q-btn>
      </div>
      <div class="q-ma-lg elevated" v-else style="height: 65% !important">
        <TheLeftPanel></TheLeftPanel>
      </div>
    </template>
  </q-splitter>
</template>

<script setup>
import { computed, watch } from 'vue';
import { useQuasar } from 'quasar';
import { useMapStore } from './store/index';
import '@arcgis/map-components/components/arcgis-map';
import '@arcgis/map-components/components/arcgis-legend';
import '@arcgis/map-components/components/arcgis-scale-bar';
import '@arcgis/map-components/components/arcgis-zoom';
import '@arcgis/map-components/components/arcgis-expand';
import '@arcgis/map-components/components/arcgis-basemap-toggle';
import '@arcgis/map-components/components/arcgis-basemap-gallery';
import '@arcgis/map-components/components/arcgis-home';
import '@arcgis/map-components/components/arcgis-layer-list';
import TheHeader from './components/TheHeader.vue';
import TheMap from './components/TheMap.vue';
import TheLeftPanel from './components/TheLeftPanel.vue';
import Panel from './components/UI/Panel.vue';

const ms = useMapStore();
const $q = useQuasar();
let smallScreen = computed(() => $q.screen.lt.sm);

watch(
  () => ms.tab,
  (newValue) => {
    const mapView = document.querySelector('arcgis-map').view;
    restorePanel(newValue);
  },
);

function restorePanel(tabName = ms.tab) {
  ms.leftPanelVisible = true;
  ms.splitterModel = tabName === 'enba' ? 33 : 27;
}

function expandPanelIfCollapsed() {
  if (!ms.leftPanelVisible) {
    restorePanel(ms.tab);
  }
}
</script>

<style scoped>
@media screen and (max-width: 700px) {
  .esri-view-width-xsmall .esri-expand--auto .esri-expand__mask--expanded {
    display: none;
  }
  .esri-view-width-xsmall .esri-expand--auto .esri-expand__container--expanded {
    top: 100px;
  }
  .esri-view-width-xsmall
    .esri-expand--auto
    .esri-expand__container--expanded
    .esri-expand__panel {
    padding: 2px;
  }
}

/* Slide transition */
.slide-enter-active,
.slide-leave-active {
  transition: transform 0.3s ease;
}
.slide-enter-from,
.slide-leave-to {
  transform: translateX(100%);
}
.map-panel-wrapper {
  display: grid;
  height: 100%;
  width: 100%;
  position: relative;
}
.map-panel-wrapper > * {
  height: 100%;
}
.map-panel-wrapper > TheMap {
  flex: 1;
}

.left-panel-layout {
  display: flex;
  width: 100%;
  height: 100%;
  min-height: 0;
}

.left-tabs-rail {
  height: 100%;
}

.left-panel-host {
  flex: 1;
  min-height: 0;
  overflow: hidden;
}

.tab-icon {
  width: 24px;
  height: 24px;
  display: block;
}

.q-splitter__panel .q-splitter__before {
  overflow: hidden !important;
}
</style>
