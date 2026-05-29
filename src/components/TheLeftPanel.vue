<template>
  <div class="left-panel-content">
    <div class="panel-title" v-if="ms.tab == 'start'">
      <GetStarted></GetStarted>
    </div>
    <div class="panel-title" v-if="ms.tab == 'floodSLR'">
      <FloodSLR></FloodSLR>
    </div>
    <div class="panel-title" v-if="ms.tab == 'enba'">
      <Enba></Enba>
    </div>
    <div class="panel-title" v-if="ms.tab == 'disadvantagedComm'">
      <DisadvantagedComm></DisadvantagedComm>
    </div>
    <div class="panel-title" v-if="ms.tab == 'naturalInfrastructure'">
      <NaturalInfrastructure></NaturalInfrastructure>
    </div>
    <div class="panel-title" v-if="ms.tab == 'communityPlanning'">
      <CommunityPlanning></CommunityPlanning>
    </div>
    <div class="panel-title" v-if="ms.tab == 'regionalPlanning'">
      <RegionalPlanning></RegionalPlanning>
    </div>
  </div>
</template>

<script setup>
import { useMapStore } from '../store/index';
import IconButton from './UI/IconButton.vue';
import Tooltip from './UI/Tooltip.vue';
import GetStarted from './PanelTabs/GetStarted.vue';
import FloodSLR from './PanelTabs/FloodSLR.vue';
import Enba from './PanelTabs/Enba.vue';
import DisadvantagedComm from './PanelTabs/DisadvantagedComm.vue';
import NaturalInfrastructure from './PanelTabs/NaturalInfrastructure.vue';
import CommunityPlanning from './PanelTabs/CommunityPlanning.vue';
import RegionalPlanning from './PanelTabs/RegionalPlanning.vue';

const ms = useMapStore();
</script>

<style scoped>
.left-panel-content {
  width: 100%;
  height: 100%;
  display: flex;
  min-height: 0;
}

.panel-title {
  display: flex;
  width: 100%;
  height: 100%;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
}
</style>
