<template>
  <div>
    <div class="q-ma-sm" style="display: flex">
      <div><b>Get Started</b></div>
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
      <div class="text-h5"><b>Coastal Resilience California</b></div>
      <br />
      <div class="text-primary" style="font-weight: 500">
        Helping California’s coastal communities plan for resilience in the face
        of sea level rise
      </div>
      <br />
      <div><b>Start Exploring</b></div>
      <br />
      <div>
        <div class="row justify-between">
          <div class="col-8">
            <q-img
              class="q-ma-sm"
              src="/flood_slr.png"
              style="height: 40px; max-width: 40px"
            /><span style="color: #3b648f; font-weight: bold"
              >Flood & Sea Level Rise</span
            >
          </div>
          <div class="col-4">
            <q-btn
              label="Go"
              no-caps
              style="position: absolute; right: 20px"
              @click="ms.tab = 'floodSLR'"
            ></q-btn>
          </div>
        </div>
        <div class="row">
          <div class="col-9 q-mt-xs">
            Visualize sea level rise & coastal hazard projections to identify
            vulnerabilities along CA coast
          </div>
        </div>
      </div>
      <br />
      <div>
        <div class="row justify-between">
          <div class="col-8">
            <q-img
              class="q-ma-sm"
              src="/ebna.png"
              style="height: 40px; max-width: 40px"
            /><span style="color: #3b648f; font-weight: bold"
              >Economics of Nature-Based Adaptation</span
            >
          </div>
          <div class="col-4">
            <q-btn
              label="Go"
              no-caps
              style="position: absolute; right: 20px"
              @click="ms.tab = 'enba'"
            ></q-btn>
          </div>
        </div>
        <div class="row">
          <div class="col-9 q-mt-xs">
            Compare the economic impacts of nature-based adaptation approaches
            with coastal armoring
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { useMapStore } from '../../store/index';

const ms = useMapStore();
</script>
