import { defineStore } from 'pinia';

export const useMapStore = defineStore('mapStore', {
  state: () => ({
    // MODELS
    splitterModel: 27,
    mobileSplitterModel: 35,
    leftPanelVisible: true,
    leftPanelInfo: false,
    rightPanelVis: true,
    tab: 'start',

    // TAB STATE
    activeTabs: [],
    currentTab: '',

    // Flood SLR
    selectedSlrRegion: '',
    selectedSlrHazard: '',
    slrClimateYear: 1,
    seaLevelRise: 1,
    slrOpacity: 100,
    calSeaLevelRise: 0,
    floodSlrArmoring: false,
    relativeRisk: false,
    floodSlrAggregate: false,

    // Enba
    selectedEnbaRegion: '',
    selectedAdaptionStrategy: '',
    selectedEnbaHazard: '',
    selectedDamage: '',
    enbaClimateYear: 1,
    adaptionStrategyCheckbox: false,
    hazardCheckbox: false,
    damageCheckbox: false,
    enbaOpacity: 100,

    // Disadvantaged Communities
    selectedDisadCommGeography: '',
    selectedHabitatStrategy: 'no_background',
    selectedCoastalJob: 'all_jobs',
    selectedLearnDac: 'jobs',
    disadCommOpacity: 100,
    jobSlider: 0,
    showJobCensus: false,

    // Natural Infrastructure
    selectedNatInfraGeography: '',
    backshoreType: '',
    natInfraType: '',
    backgroundBaseLayer: 'nb',
    natInfraOpacity: 100,
  }),

  actions: {
    initCurrentTabWatcher() {
      if (this._currentTabWatcherInitialized) {
        return;
      }

      this._previousCurrentTab = this.currentTab;
      this._previousTab = this.tab;
      this.$subscribe(
        (_mutation, state) => {
          const currentTabChanged =
            state.currentTab !== this._previousCurrentTab;
          const tabChanged = state.tab !== this._previousTab;

          if (!currentTabChanged && !tabChanged) {
            return;
          }

          this._previousCurrentTab = state.currentTab;
          this._previousTab = state.tab;
          this.resetVisibleLayersAndGoHome();
        },
        { detached: true },
      );

      this._currentTabWatcherInitialized = true;
    },

    resetVisibleLayersAndGoHome() {
      const mapElement = document.querySelector('arcgis-map');
      const webMap = mapElement?.view?.map;

      const hideFeatureAndRasterInGroups = (layerCollection) => {
        if (!layerCollection?.forEach) {
          return;
        }

        layerCollection.forEach((layer) => {
          if (!layer) {
            return;
          }

          if (layer.type === 'group') {
            hideFeatureAndRasterInGroups(layer.layers);
            return;
          }

          if (layer.type === 'feature' || layer.type === 'map-image') {
            layer.visible = false;
          }
        });
      };

      if (webMap?.layers) {
        hideFeatureAndRasterInGroups(webMap.layers);
      }

      const home = document.getElementById('home');
      if (home?.go && !home.disabled) {
        Promise.resolve(home.go()).catch(() => {});
      }
    },

    getLayersInfo() {
      // get and assign layers
      const webMap = document.querySelector('arcgis-map').view.map;
      console.log(webMap);
    },

    minimizePanel() {
      this.leftPanelVisible = false;
      this.splitterModel = 4;
    },

    updateMapExtent(location) {
      const mapView = document.querySelector('arcgis-map').view;
      if (location === 'california') {
        // mapView.goTo({
        //   center: [-118.255621, 34.044223],
        //   zoom: 6,
        // });
        let home = document.getElementById('home');
        if (home?.go && !home.disabled) {
          Promise.resolve(home.go()).catch(() => {});
        }
      } else if (location == 'los_angeles') {
        mapView.goTo({
          center: [-118.2437, 34.0522],
          zoom: 8,
        });
      } else if (location == 'monterey') {
        mapView.goTo({
          center: [-121.897855, 36.592533],
          zoom: 10,
        });
      } else if (location == 'ventura') {
        mapView.goTo({
          center: [-119.258147, 34.273905],
          zoom: 10,
        });
      } else if (location == 'santa_barbara') {
        mapView.goTo({
          center: [-119.706682, 34.425437],
          zoom: 10,
        });
      } else if (location == 'santa_monica') {
        mapView.goTo({
          center: [-118.480491, 34.025978],
          zoom: 10,
        });
      } else if (location == 'long_beach') {
        mapView.goTo({
          center: [-118.17462, 33.778251],
          zoom: 10,
        });
      }
    },
  },
});
