<template>
  <q-toolbar elevated class="bg-primary text-white">
    <q-btn color="primary" dense unelevated icon="menu">
      <q-menu>
        <q-list style="min-width: 100px" bordered>
          <q-item clickable v-close-popup>
            <q-item-section
              ><a href="https://www.nature.org/en-us/" target="_blank"
                >The Nature Conservancy</a
              ></q-item-section
            >
          </q-item>
          <q-item clickable v-close-popup>
            <q-item-section
              ><a
                href="https://www.nature.org/about-us/governance/terms-of-use.xml"
                target="_blank"
                >Legal Disclosure</a
              ></q-item-section
            >
          </q-item>
          <!-- <q-item clickable v-close-popup>
            <q-item-section
              ><a href="https://www.nature.org/en-us/" target="_blank"
                >GO TO</a
              ></q-item-section
            >
          </q-item> -->
          <q-item clickable v-close-popup>
            <q-item-section
              ><a href="https://coastalresilience.org/our-work/" target="_blank"
                >Other Regions</a
              ></q-item-section
            >
          </q-item>
        </q-list>
      </q-menu>
    </q-btn>
    <q-toolbar-title style="font-weight: 600">
      <span class="q-mx-sm">Coastal Resilience</span>
      <span class="text-weight-light">California</span>
    </q-toolbar-title>
    <div class="header-search">
      <arcgis-search
        reference-element="map"
        placeholder="Search places"
        location-disabled
        popup-disabled
        result-graphic-disabled
      ></arcgis-search>
    </div>
  </q-toolbar>
</template>

<script setup>
import '@arcgis/map-components/components/arcgis-search';
</script>

<style scoped>
.header-search {
  min-width: 220px;
}

.header-search arcgis-search {
  width: 100%;
}

@media screen and (max-width: 700px) {
  .header-search {
    width: 52vw;
    min-width: 160px;
  }
}
</style>
