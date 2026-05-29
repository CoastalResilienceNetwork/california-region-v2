<template>
  <arcgis-map
    id="map"
    item-id="87806640dd6748dd9f677d75832f996a"
    @arcgisViewReadyChange="onReady"
  >
    <arcgis-scale-bar position="bottom-left" unit="dual"></arcgis-scale-bar>
    <arcgis-expand
      close-on-esc
      position="bottom-right"
      mode="floating"
      collapse-tooltip="Hide Legend"
      expand-tooltip="Legend"
    >
      <arcgis-legend legend-style="classic"></arcgis-legend>
    </arcgis-expand>
    <arcgis-expand close-on-esc position="top-right" mode="floating">
      <arcgis-basemap-gallery
        position="top-right"
        :source="source"
      ></arcgis-basemap-gallery>
    </arcgis-expand>
    <arcgis-zoom position="top-right"></arcgis-zoom>
    <arcgis-home id="home" position="top-left"></arcgis-home>
  </arcgis-map>
</template>

<script setup>
import Portal from '@arcgis/core/portal/Portal';
import PortalBasemapsSource from '@arcgis/core/widgets/BasemapGallery/support/PortalBasemapsSource';
import Map from '@arcgis/core/Map';
import MapImageLayer from '@arcgis/core/layers/MapImageLayer';
import GroupLayer from '@arcgis/core/layers/GroupLayer.js';
import FeatureLayer from '@arcgis/core/layers/FeatureLayer.js';
import esriRequest from '@arcgis/core/request';
import { useMapStore } from '../store/index';
const ms = useMapStore();
let isTabLayerSubscriptionInitialized = false;

// basemap gallery
const allowedBasemapTitles = [
  'TNC Light with Hillshade',
  'TNC Dark Gray Map',
  'Ocean Basemap',
  'Imagery Hybrid',
];
const portal = new Portal();
const source = new PortalBasemapsSource({
  portal,
  query: {
    id: 'defa1b2287604d069c70af515331e30f',
  },
  filterFunction: (basemap) =>
    allowedBasemapTitles.indexOf(basemap.portalItem.title) > -1,
});

// arcgisViewReadyChange
const onReady = async (event) => {
  const webMap = document.querySelector('arcgis-map').view.map;
  const mapView = document.querySelector('arcgis-map').view;

  // LAYERS
  // FLOOD SLR
  const floodSlr0 = new MapImageLayer({
    id: 'floodSlr0',
    title: '0ft SLR Depth',
    url: 'https://coast.noaa.gov/arcgis/rest/services/dc_slr/slr_0ft/MapServer',
    visible: false,
    sublayers: [
      { id: 0, title: 'Low-lying Area', visible: false },
      { id: 1, title: '0ft SLR', visible: false },
    ],
  });
  const floodSlr1 = new MapImageLayer({
    title: '1ft SLR Depth',
    url: 'https://coast.noaa.gov/arcgis/rest/services/dc_slr/slr_1ft/MapServer',
    id: 'floodSlr1',
    visible: false,
    sublayers: [
      { id: 0, title: 'Low-lying Area', visible: false },
      { id: 1, title: '1ft SLR', visible: false },
    ],
  });
  const floodSlr2 = new MapImageLayer({
    title: '2ft SLR Depth',
    url: 'https://coast.noaa.gov/arcgis/rest/services/dc_slr/slr_2ft/MapServer',
    id: 'floodSlr2',
    visible: false,
    sublayers: [
      { id: 0, title: 'Low-lying Area', visible: false },
      { id: 1, title: '2ft SLR', visible: false },
    ],
  });
  const floodSlr3 = new MapImageLayer({
    title: '3ft SLR Depth',
    url: 'https://coast.noaa.gov/arcgis/rest/services/dc_slr/slr_3ft/MapServer',
    id: 'floodSlr3',
    visible: false,
    sublayers: [
      { id: 0, title: 'Low-lying Area', visible: false },
      { id: 1, title: '3ft SLR', visible: false },
    ],
  });
  const floodSlr4 = new MapImageLayer({
    title: '4ft SLR Depth',
    url: 'https://coast.noaa.gov/arcgis/rest/services/dc_slr/slr_4ft/MapServer',
    id: 'floodSlr4',
    visible: false,
    sublayers: [
      { id: 0, title: 'Low-lying Area', visible: false },
      { id: 1, title: '4ft SLR', visible: false },
    ],
  });
  const floodSlr5 = new MapImageLayer({
    title: '5ft SLR Depth',
    url: 'https://coast.noaa.gov/arcgis/rest/services/dc_slr/slr_5ft/MapServer',
    id: 'floodSlr5',
    visible: false,
    sublayers: [
      { id: 0, title: 'Low-lying Area', visible: false },
      { id: 1, title: '5ft SLR', visible: false },
    ],
  });
  const floodSlr6 = new MapImageLayer({
    title: '6ft SLR Depth',
    url: 'https://coast.noaa.gov/arcgis/rest/services/dc_slr/slr_6ft/MapServer',
    id: 'floodSlr6',
    visible: false,
    sublayers: [
      { id: 0, title: 'Low-lying Area', visible: false },
      { id: 1, title: '6ft SLR', visible: false },
    ],
  });

  function buildFloodSlrLosAngeles() {
    const service_url =
      'https://services.arcgis.com/F7DSX1DSNSiWmOqh/arcgis/rest/services/NST_CA_flood_slr/FeatureServer';

    const GL = (title, id, layers) =>
      new GroupLayer({
        title,
        id,
        visible: true,
        layers,
      });

    const FL = (name, id) =>
      new FeatureLayer({
        url: `${service_url}/${id}`,
        title: name,
        id,
        visible: false,
      });

    return new GroupLayer({
      title: 'Los Angeles',
      id: 'floodSlr_los_angeles',
      visible: true,
      layers: [
        GL('rising_tide', 'la_rising_tide', [
          FL('tide|2010|existing', 2),
          FL('tide|2030|medium', 3),
          FL('tide|2050|medium', 4),
          FL('tide|2100|medium', 5),
          FL('tide|2030|high', 6),
          FL('tide|2050|high', 7),
          FL('tide|2100|high', 8),
        ]),
        GL('cliff_erosion', 'la_cliff_erosion', [
          FL('cliff_erosion|2010', 11),
          FL('cliff_erosion|2030', 12),
          FL('cliff_erosion|2050', 13),
          FL('cliff_erosion|2100', 14),
        ]),
        GL('coastal_erosion_armor', 'la_coastal_erosion_armor', [
          FL('coastal_erosion|2010|existing|armor', 18),
          FL('coastal_erosion|2030|medium|armor', 19),
          FL('coastal_erosion|2050|medium|armor', 20),
          FL('coastal_erosion|2100|medium|armor', 21),
          FL('coastal_erosion|2030|high|armor', 22),
          FL('coastal_erosion|2050|high|armor', 23),
          FL('coastal_erosion|2100|high|armor', 24),
        ]),
        GL('coastal_erosion', 'la_coastal_erosion', [
          FL('coastal_erosion|2010|existing', 35),
          FL('coastal_erosion|2030|medium', 36),
          FL('coastal_erosion|2050|medium', 37),
          FL('coastal_erosion|2100|medium', 38),
          FL('coastal_erosion|2030|high', 39),
          FL('coastal_erosion|2050|high', 40),
          FL('coastal_erosion|2100|high', 41),
        ]),
        GL('storm_flood_armor', 'la_storm_flood_armor', [
          FL('storm_flood|2010|existing', 53),
          FL('storm_flood|2030|medium', 54),
          FL('storm_flood|2050|medium', 55),
          FL('storm_flood|2100|medium', 56),
          FL('storm_flood|2030|high', 57),
          FL('storm_flood|2050|high', 58),
          FL('storm_flood|2100|high', 59),
        ]),
        GL('storm_flood', 'la_storm_flood', [
          FL('storm_flood|2010|existing', 62),
          FL('storm_flood|2030|medium', 63),
          FL('storm_flood|2050|medium', 64),
          FL('storm_flood|2100|medium', 65),
          FL('storm_flood|2030|high', 66),
          FL('storm_flood|2050|high', 67),
          FL('storm_flood|2100|high', 68),
        ]),
      ],
    });
  }
  const floodSlrRelativeRisk = new FeatureLayer({
    title: 'Relative Risk',
    url: 'https://services.arcgis.com/F7DSX1DSNSiWmOqh/arcgis/rest/services/NST_CA_flood_slr/FeatureServer/71',
    id: 'floodSlrRelativeRisk',
    visible: false,
  });
  function buildFloodSlrMonterey() {
    const service_url =
      'https://services.arcgis.com/F7DSX1DSNSiWmOqh/arcgis/rest/services/NST_CA_flood_slr/FeatureServer';

    const raster_url =
      'https://cumulus-ags.tnc.org/arcgis/rest/services/nascience/CCS_Rasters_1/MapServer';

    const GL = (title, id, layers) =>
      new GroupLayer({
        title,
        id,
        visible: false,
        layers,
      });

    const FL = (name, id) =>
      new FeatureLayer({
        url: `${service_url}/${id}`,
        title: name,
        id,
        visible: false,
      });

    const FL_raster = (name, layerId) =>
      new MapImageLayer({
        url: raster_url,
        title: name,
        id: name,
        sublayers: [{ id: layerId, visible: true }],
        visible: false,
      });

    return new GroupLayer({
      title: 'Monterey',
      id: 'floodSlr_monterey',
      visible: true,
      layers: [
        GL('rising_tide', 'mt_rising_tide', [
          FL('tide|2010|existing', 74),
          FL('tide|2010|existing', 75),
          FL('tide|2010|existing', 76),
          FL('tide|2030|medium', 77),
          FL('tide|2050|medium', 78),
          FL('tide|2100|medium', 79),
          FL('tide|2030|high', 80),
          FL('tide|2050|high', 81),
          FL('tide|2100|high', 82),
        ]),
        GL('rising_tide_aggregate', 'mt_rising_tide_aggregate', [
          FL_raster('tide|2010|existing', 2),
          FL_raster('tide|2030|medium', 3),
          FL_raster('tide|2050|medium', 246),
        ]),
        GL('cliff_erosion', 'mt_cliff_erosion', [
          FL('cliff_erosion|2010|existing', 85),
          FL('cliff_erosion|2030|existing', 86),
          FL('cliff_erosion|2050|existing', 87),
          FL('cliff_erosion|2100|existing', 88),
          FL('cliff_erosion|2030|medium', 89),
          FL('cliff_erosion|2050|medium', 90),
          FL('cliff_erosion|2100|medium', 91),
          FL('cliff_erosion|2030|high', 92),
          FL('cliff_erosion|2050|high', 93),
          FL('cliff_erosion|2100|high', 94),
        ]),
        GL('cliff_erosion_aggregate', 'mt_cliff_erosion_aggregate', [
          // FL('cliff_erosion|2010', 11),
          FL_raster('cliff_erosion|2030|existing', 260),
          FL_raster('cliff_erosion|2050|existing', 268),
          FL_raster('cliff_erosion|2100|existing', 267),
        ]),
        GL('dune_erosion', 'mt_dune_erosion', [
          FL('dune_erosion|2010|existing', 126),
          FL('dune_erosion|2030|existing', 127),
          FL('dune_erosion|2050|existing', 128),
          FL('dune_erosion|2100|existing', 129),
          FL('dune_erosion|2030|medium', 130),
          FL('dune_erosion|2050|medium', 131),
          FL('dune_erosion|2100|medium', 132),
          FL('dune_erosion|2030|high', 133),
          FL('dune_erosion|2050|high', 134),
          FL('dune_erosion|2100|high', 135),
        ]),
        GL('dune_erosion_aggregate', 'mt_dune_erosion_aggregate', [
          FL_raster('dune_erosion|2010|existing', 264),
          FL_raster('dune_erosion|2100|medium', 263),
          FL_raster('dune_erosion|2100|high', 262),
        ]),
        GL('storm_flood', 'mt_storm_flood', [
          FL('storm_flood|2010|existing', 187),
          FL('storm_flood|2030|existing', 188),
          FL('storm_flood|2050|existing', 189),
          FL('storm_flood|2100|existing', 190),
          FL('storm_flood|2030|medium', 191),
          FL('storm_flood|2050|medium', 192),
          FL('storm_flood|2100|medium', 193),
          FL('storm_flood|2030|high', 194),
          FL('storm_flood|2050|high', 195),
          FL('storm_flood|2100|high', 196),
        ]),
        GL('storm_flood_aggregate', 'mt_storm_flood_aggregate', [
          FL_raster('storm_flood|2030|medium', 257),
          FL_raster('storm_flood|2050|medium', 258),
          FL_raster('storm_flood|2100|medium', 259),
        ]),
      ],
    });
  }
  function buildFloodSlrSantaBarbara() {
    const service_url =
      'https://services.arcgis.com/F7DSX1DSNSiWmOqh/arcgis/rest/services/NST_CA_flood_slr/FeatureServer';

    const raster_url =
      'https://cumulus-ags.tnc.org/arcgis/rest/services/nascience/CCS_Rasters_1/MapServer';

    const GL = (title, id, layers) =>
      new GroupLayer({
        title,
        id,
        visible: false,
        layers,
      });

    const FL = (name, id) =>
      new FeatureLayer({
        url: `${service_url}/${id}`,
        title: name,
        id,
        visible: false,
      });

    const FL_raster = (name, id) =>
      new MapImageLayer({
        url: raster_url,
        title: name,
        id: name,
        sublayers: [{ id, visible: true }],
        visible: false,
      });

    return new GroupLayer({
      title: 'Santa Barbara',
      id: 'floodSlr_santa_barbara',
      visible: true,
      layers: [
        GL('rising_tide_aggregate', 'sb_rising_tide_aggregate', [
          FL('tide|2010|existing', 203), // missing layer???
          FL('tide|2030|existing', 214),
          FL('tide|2050|existing', 215),
          FL('tide|2100|existing', 216),
        ]),
        GL('rising_tide_armor', 'sb_rising_tide_armor', [
          FL('tide|2010|existing', 203),
          FL('tide|2030|existing', 204),
          FL('tide|2050|existing', 205),
          FL('tide|2100|existing', 206),
          FL('tide|2030|medium', 207),
          FL('tide|2050|medium', 208),
          FL('tide|2100|medium', 209),
          FL('tide|2030|high', 210),
          FL('tide|2050|high', 211),
          FL('tide|2100|high', 212),
        ]),
        GL('rising_tide', 'sb_rising_tide', [
          FL('tide|2010|existing', 217),
          FL('tide|2030|existing', 218),
          FL('tide|2050|existing', 219),
          FL('tide|2100|existing', 220),
          FL('tide|2030|medium', 221),
          FL('tide|2050|medium', 222),
          FL('tide|2100|medium', 223),
          FL('tide|2030|high', 224),
          FL('tide|2050|high', 225),
          FL('tide|2100|high', 226),
        ]),
        GL('rising_tide_aggregate_armor', 'sb_rising_tide_aggregate_armor', [
          FL('tide|2010|existing', 203), // missing layer???
          FL('tide|2030|existing', 200),
          FL('tide|2050|existing', 201),
          FL('tide|2100|existing', 202),
        ]),
        GL('cliff_erosion', 'sb_cliff_erosion', [
          FL('cliff_erosion|2010', 11),
          FL('cliff_erosion|2030', 12),
          FL('cliff_erosion|2050', 13),
          FL('cliff_erosion|2100', 14),
        ]),
        GL('cliff_erosion_aggregate', 'sb_cliff_erosion_aggregate', [
          FL('cliff_erosion|2010', 11), // missing layer???
          FL('cliff_erosion|2030', 253),
          FL('cliff_erosion|2050', 254),
          FL('cliff_erosion|2100', 255),
        ]),
        GL('cliff_erosion_armor', 'sb_cliff_erosion_armor', [
          FL('cliff_erosion|2010|existing', 232),
          FL('cliff_erosion|2030|existing', 233),
          FL('cliff_erosion|2050|existing', 234),
          FL('cliff_erosion|2100|existing', 235),
          FL('cliff_erosion|2030|medium', 236),
          FL('cliff_erosion|2050|medium', 237),
          FL('cliff_erosion|2100|medium', 238),
          FL('cliff_erosion|2030|high', 239),
          FL('cliff_erosion|2050|high', 240),
          FL('cliff_erosion|2100|high', 241),
        ]),
        GL(
          'cliff_erosion_aggregate_armor',
          'sb_cliff_erosion_aggregate_armor',
          [
            FL('cliff_erosion|2010', 11), // missing layer???
            FL('cliff_erosion|2030', 229),
            FL('cliff_erosion|2050', 230),
            FL('cliff_erosion|2100', 231),
          ],
        ),
        GL('dune_erosion', 'sb_dune_erosion', [
          FL('dune_erosion|2010|existing', 305),
          FL('dune_erosion|2030|existing', 306),
          FL('dune_erosion|2050|existing', 307),
          FL('dune_erosion|2100|existing', 308),
          FL('dune_erosion|2030|medium', 309),
          FL('dune_erosion|2050|medium', 310),
          FL('dune_erosion|2100|medium', 311),
          FL('dune_erosion|2030|high', 312),
          FL('dune_erosion|2050|high', 313),
          FL('dune_erosion|2100|high', 314),
        ]),
        GL('dune_erosion_aggregate', 'sb_dune_erosion_aggregate', [
          FL('dune_erosion|2010|existing', 302),
          FL('dune_erosion|2030|medium', 303),
          FL('dune_erosion|2050|medium', 304),
        ]),
        GL('dune_erosion_armor', 'sb_dune_erosion_armor', [
          FL('dune_erosion|2010|existing', 281),
          FL('dune_erosion|2030|existing', 282),
          FL('dune_erosion|2050|existing', 283),
          FL('dune_erosion|2100|existing', 284),
          FL('dune_erosion|2030|medium', 285),
          FL('dune_erosion|2050|medium', 286),
          FL('dune_erosion|2100|medium', 287),
          FL('dune_erosion|2030|high', 288),
          FL('dune_erosion|2050|high', 289),
          FL('dune_erosion|2100|high', 290),
        ]),
        GL('dune_erosion_aggregate_armor', 'sb_dune_erosion_aggregate_armor', [
          FL('dune_erosion|2010|existing', 18), // missing layer???
          FL('dune_erosion|2030|medium', 278),
          FL('dune_erosion|2050|medium', 279),
          FL('dune_erosion|2100|medium', 280),
        ]),
        GL('storm_flood', 'sb_storm_flood', [
          FL('storm_flood|2010|existing', 344),
          FL('storm_flood|2030|existing', 345),
          FL('storm_flood|2050|existing', 346),
          FL('storm_flood|2100|existing', 347),
          FL('storm_flood|2030|medium', 348),
          FL('storm_flood|2050|medium', 349),
          FL('storm_flood|2100|medium', 350),
          FL('storm_flood|2030|high', 351),
          FL('storm_flood|2050|high', 352),
          FL('storm_flood|2100|high', 353),
        ]),
        GL('storm_flood_aggregate', 'sb_storm_flood_aggregate', [
          FL('storm_flood|2030|existing', 341),
          FL('storm_flood|2050|medium', 342),
          FL('storm_flood|2100|medium', 343),
        ]),
        GL('storm_flood_armor', 'sb_storm_flood_armor', [
          FL('storm_flood|2010|existing', 330),
          FL('storm_flood|2030|existing', 331),
          FL('storm_flood|2050|existing', 332),
          FL('storm_flood|2100|existing', 333),
          FL('storm_flood|2030|medium', 334),
          FL('storm_flood|2050|medium', 335),
          FL('storm_flood|2100|medium', 336),
          FL('storm_flood|2030|high', 337),
          FL('storm_flood|2050|high', 338),
          FL('storm_flood|2100|high', 339),
        ]),
        GL('storm_flood_aggregate_armor', 'sb_storm_flood_aggregate_armor', [
          FL('storm_flood|2010|existing', 36), // missing layer???
          FL('storm_flood|2030|medium', 327),
          FL('storm_flood|2050|medium', 328),
          FL('storm_flood|2100|medium', 329),
        ]),
        GL('fluvial_flood', 'sb_fluvial_flood', [
          FL_raster('fluvial_flood|2010|existing', 283),
          FL_raster('fluvial_flood|2030|existing', 284),
          FL_raster('fluvial_flood|2050|existing', 285),
          FL_raster('fluvial_flood|2100|existing', 286),
          FL_raster('fluvial_flood|2030|medium', 287),
          FL_raster('fluvial_flood|2050|medium', 288),
          FL_raster('fluvial_flood|2100|medium', 289),
          FL_raster('fluvial_flood|2030|high', 290),
          FL_raster('fluvial_flood|2050|high', 291),
          FL_raster('fluvial_flood|2100|high', 292),
        ]),
        GL('fluvial_flood_aggregate', 'sb_fluvial_flood_aggregate', [
          FL('fluvial_flood|2010|existing', 36), // missing layer???
          FL('fluvial_flood|2030|medium', 355),
          FL('fluvial_flood|2050|medium', 356),
          FL('fluvial_flood|2100|medium', 357),
        ]),
      ],
    });
  }
  function buildFloodSlrVentura() {
    const service_url =
      'https://services.arcgis.com/F7DSX1DSNSiWmOqh/arcgis/rest/services/NST_CA_flood_slr/FeatureServer';

    const raster_url =
      'https://cumulus-ags.tnc.org/arcgis/rest/services/nascience/CCS_Rasters_1/MapServer';

    const GL = (title, id, layers) =>
      new GroupLayer({
        title,
        id,
        visible: false,
        layers,
      });

    const FL = (name, id) =>
      new FeatureLayer({
        url: `${service_url}/${id}`,
        title: name,
        id,
        visible: false,
      });

    const FL_raster = (name, id) =>
      new MapImageLayer({
        url: raster_url,
        title: name,
        id,
        sublayers: [{ id, visible: true }],
        visible: false,
      });

    return new GroupLayer({
      title: 'Ventura',
      id: 'floodSlr_ventura',
      visible: true,
      layers: [
        GL('rising_tide', 'vt_rising_tide', [
          FL_raster('tide|2010|existing', 293),
          FL_raster('tide|2030|existing', 294),
          FL_raster('tide|2050|existing', 297),
          FL_raster('tide|2100|existing', 298),
          FL_raster('tide|2030|medium', 299),
          FL_raster('tide|2050|medium', 300),
          FL_raster('tide|2100|medium', 301),
          FL_raster('tide|2030|high', 302),
          FL_raster('tide|2050|high', 303),
          FL_raster('tide|2100|high', 304),
        ]),
        GL('coastal_erosion', 'vt_coastal_erosion', [
          FL('coastal_erosion|2010|existing', 18), // missing layer???
          FL('coastal_erosion|2030|existing', 361),
          FL('coastal_erosion|2050|existing', 362),
          FL('coastal_erosion|2100|existing', 363),
          FL('coastal_erosion|2030|medium', 364),
          FL('coastal_erosion|2050|medium', 365),
          FL('coastal_erosion|2100|medium', 366),
          FL('coastal_erosion|2030|high', 367),
          FL('coastal_erosion|2050|high', 368),
          FL('coastal_erosion|2100|high', 369),
        ]),
        GL('storm_flood', 'vt_storm_flood', [
          FL('storm_flood|2010|existing', 389),
          FL('storm_flood|2030|existing', 390),
          FL('storm_flood|2050|existing', 391),
          FL('storm_flood|2100|existing', 392),
          FL('storm_flood|2030|medium', 393),
          FL('storm_flood|2050|medium', 394),
          FL('storm_flood|2100|medium', 395),
          FL('storm_flood|2030|high', 396),
          FL('storm_flood|2050|high', 397),
          FL('storm_flood|2100|high', 398),
        ]),
        GL('storm_wave', 'vt_storm_wave', [
          FL('storm_wave|2010|existing', 400),
          FL('storm_wave|2030|existing', 401),
          FL('storm_wave|2050|existing', 402),
          FL('storm_wave|2100|existing', 403),
          FL('storm_wave|2030|medium', 404),
          FL('storm_wave|2050|medium', 405),
          FL('storm_wave|2100|medium', 406),
          FL('storm_wave|2030|high', 407),
          FL('storm_wave|2050|high', 408),
          FL('storm_wave|2100|high', 409),
        ]),
        GL('fluvial_flood', 'vt_fluvial_flood', [
          FL('fluvial_flood|2010|existing', 411),
          FL('fluvial_flood|2030|medium', 412),
          FL('fluvial_flood|2050|medium', 413),
          FL('fluvial_flood|2100|medium', 414),
          FL('fluvial_flood|2030|high', 415),
          FL('fluvial_flood|2050|high', 416),
          FL('fluvial_flood|2100|high', 417),
        ]),
      ],
    });
  }

  const floodSlrLosAngeles = buildFloodSlrLosAngeles();
  const floodSlrMonterey = buildFloodSlrMonterey();
  const floodSlrSantaBarbara = buildFloodSlrSantaBarbara();
  const floodSlrVentura = buildFloodSlrVentura();

  // ENBA
  function buildEnba() {
    const service_url =
      'https://services.arcgis.com/F7DSX1DSNSiWmOqh/arcgis/rest/services/NST_CA_enba/FeatureServer';

    const raster_url =
      'https://cumulus-ags.tnc.org/arcgis/rest/services/nascience/CCS_Rasters_1/MapServer';

    const GL = (title, id, layers) =>
      new GroupLayer({
        title,
        id,
        visible: true,
        layers,
      });

    const FL = (name, id) =>
      new FeatureLayer({
        url: `${service_url}/${id}`,
        title: name,
        id,
        visible: false,
      });

    const FL_raster = (name, id) =>
      new MapImageLayer({
        url: raster_url,
        title: name,
        id: `enba_raster_${id}`,
        visible: false,
        sublayers: [
          {
            id,
            visible: true,
          },
        ],
      });

    return new GroupLayer({
      title: 'ENBA',
      id: 'enba',
      visible: true,
      layers: [
        GL('Ventura', 'ventura', [
          GL('Coastal Armoring and Nature Based Approach', 'coastal_armoring', [
            FL('Nature Based Approach Point Feature', 2),
            FL('Coastal Armoring Linear Feature', 3),
            FL('Nature Based Approach Linear Feature', 4),
            FL('Coastal Armoring Areal Feature', 5),
            FL('Nature Based Approach Areal Feature', 6),
          ]),
          GL(
            'Coastal Armoring and Nature Based Approach Hazard Results',
            'coastal_armoring_results',
            [
              GL('Coastal Armoring', 'coastal_armoring', [
                FL('rising_tide|2100', 9),
                FL('rising_tide|2060', 10),
                FL('rising_tide|2030', 11),
                FL('rising_tide|current', 12),

                FL('coastal_erosion|2100', 13),
                FL('coastal_erosion|2060', 14),
                FL('coastal_erosion|2030', 15),
                FL('coastal_erosion|current', 16),

                FL('storm_wave|2100', 17),
                FL('storm_wave|2060', 18),
                FL('storm_wave|2030', 19),
                FL('storm_wave|current', 20),

                FL('coastal_flooding|2100', 21),
                FL('coastal_flooding|2060', 22),
                FL('coastal_flooding|2030', 23),
                FL('coastal_flooding|current', 24),
              ]),
              GL('Nature-Based', 'nature_based', [
                FL('rising_tide|2100', 26),
                FL('rising_tide|2060', 27),
                FL('rising_tide|2030', 28),
                FL('rising_tide|current', 29),

                FL('coastal_erosion|2100', 30),
                FL('coastal_erosion|2060', 31),
                FL('coastal_erosion|2030', 32),
                FL('coastal_erosion|current', 33),

                FL('storm_wave|2100', 34),
                FL('storm_wave|2060', 35),
                FL('storm_wave|2030', 36),
                FL('storm_wave|current', 37),

                FL('coastal_flooding|2100', 38),
                FL('coastal_flooding|2060', 39),
                FL('coastal_flooding|2030', 40),
                FL('coastal_flooding|current', 41),
              ]),
            ],
          ),
          GL(
            'Damage Estimates (non aggregated)',
            'damage_estimates_non_aggregated',
            [
              GL('Existing', 'existing', [
                FL_raster('agriculture|rising_tide|2014|existing', 574),
                FL_raster('agriculture|rising_tide|2030|existing', 565),
                FL_raster('agriculture|rising_tide|2060|existing', 566),
                FL_raster('agriculture|rising_tide|2100|existing', 567),

                FL_raster('agriculture|coastal_erosion|2030|existing', 568),
                FL_raster('agriculture|coastal_erosion|2060|existing', 569),
                FL_raster('agriculture|coastal_erosion|2100|existing', 570),

                FL_raster('agriculture|storm_flooding|2014|existing', 571),
                FL_raster('agriculture|storm_flooding|2030|existing', 572),
                FL_raster('agriculture|storm_flooding|2060|existing', 561),
                FL_raster('agriculture|storm_flooding|2100|existing', 564),

                FL_raster('agriculture|storm_waves|2014|existing', 562),
                FL_raster('agriculture|storm_waves|2030|existing', 563),
                FL_raster('agriculture|storm_waves|2060|existing', 553),
                FL_raster('agriculture|storm_waves|2100|existing', 554),

                FL_raster('public_building|coastal_erosion|2030|existing', 555),
                FL_raster('public_building|coastal_erosion|2060|existing', 556),
                FL_raster('public_building|coastal_erosion|2100|existing', 557),

                FL_raster('public_building|storm_waves|2014|existing', 558),
                FL_raster('public_building|storm_waves|2030|existing', 559),
                FL_raster('public_building|storm_waves|2060|existing', 560),
                FL_raster('public_building|storm_waves|2100|existing', 549),

                FL_raster('recreation|rising_tide|2014|existing', 552),
                FL_raster('recreation|rising_tide|2030|existing', 550),
                FL_raster('recreation|rising_tide|2060|existing', 551),
                FL_raster('recreation|rising_tide|2100|existing', 547),

                FL_raster('recreation|coastal_erosion|2030|existing', 548),
                FL_raster('recreation|coastal_erosion|2060|existing', 543),
                FL_raster('recreation|coastal_erosion|2100|existing', 545),

                FL_raster('recreation|storm_flooding|2014|existing', 546),
                FL_raster('recreation|storm_flooding|2030|existing', 544),
                FL_raster('recreation|storm_flooding|2060|existing', 535),
                FL_raster('recreation|storm_flooding|2100|existing', 536),

                FL_raster('recreation|storm_waves|2014|existing', 537),
                FL_raster('recreation|storm_waves|2030|existing', 538),
                FL_raster('recreation|storm_waves|2060|existing', 539),
                FL_raster('recreation|storm_waves|2100|existing', 540),

                FL_raster('residential|rising_tide|2014|existing', 541),
                FL_raster('residential|rising_tide|2030|existing', 542),
                FL_raster('residential|rising_tide|2060|existing', 531),
                FL_raster('residential|rising_tide|2100|existing', 534),

                FL_raster('residential|coastal_erosion|2030|existing', 532),
                FL_raster('residential|coastal_erosion|2060|existing', 533),
                FL_raster('residential|coastal_erosion|2100|existing', 530),

                FL_raster('residential|storm_flooding|2014|existing', 353),
                FL_raster('residential|storm_flooding|2030|existing', 354),
                FL_raster('residential|storm_flooding|2060|existing', 355),
                FL_raster('residential|storm_flooding|2100|existing', 356),

                FL_raster('residential|storm_waves|2014|existing', 357),
                FL_raster('residential|storm_waves|2030|existing', 358),
                FL_raster('residential|storm_waves|2060|existing', 359),
                FL_raster('residential|storm_waves|2100|existing', 360),

                FL('no_agriculture|coastal_erosion|current', 44),
                FL('no_public_building|rising_tide|current', 45),
                FL('no_public_building|rising_tide|2030', 46),
                FL('no_public_building|rising_tide|2060', 47),
                FL('no_public_building|rising_tide|2100', 48),
                FL('no_public_building|coastal_erosion|current', 49),
                FL('no_public_building|storm_flooding|current', 50),
                FL('no_public_building|storm_flooding|2030', 51),
                FL('no_public_building|storm_flooding|2060', 52),
                FL('no_public_building|storm_flooding|2100', 53),
                FL('no_recreation|coastal_erosion|current', 54),
                FL('no_residential|coastal_erosion|current', 55),
              ]),
              GL('Coastal Armoring', 'coastal_armoring', [
                FL_raster('agriculture|rising_tide|2014|armor', 362),
                FL_raster('agriculture|rising_tide|2030|armor', 363),
                FL_raster('agriculture|rising_tide|2060|armor', 364),
                FL_raster('agriculture|rising_tide|2100|armor', 365),

                FL_raster('agriculture|coastal_erosion|2030|armor', 366),
                FL_raster('agriculture|coastal_erosion|2060|armor', 367),
                FL_raster('agriculture|coastal_erosion|2100|armor', 368),

                FL_raster('agriculture|storm_flooding|2014|armor', 369),
                FL_raster('agriculture|storm_flooding|2030|armor', 370),
                FL_raster('agriculture|storm_flooding|2060|armor', 371),
                FL_raster('agriculture|storm_flooding|2100|armor', 372),

                FL_raster('agriculture|storm_waves|2014|armor', 373),
                FL_raster('agriculture|storm_waves|2030|armor', 374),
                FL_raster('agriculture|storm_waves|2060|armor', 375),
                FL_raster('agriculture|storm_waves|2100|armor', 376),

                FL_raster('public_building|rising_tide|2014|armor', 377),
                FL_raster('public_building|rising_tide|2030|armor', 378),
                FL_raster('public_building|rising_tide|2060|armor', 379),
                FL_raster('public_building|rising_tide|2100|armor', 380),

                FL_raster('public_building|coastal_erosion|2030|armor', 381),
                FL_raster('public_building|coastal_erosion|2060|armor', 382),
                FL_raster('public_building|coastal_erosion|2100|armor', 383),

                FL_raster('public_building|storm_flooding|2014|armor', 384),
                FL_raster('public_building|storm_flooding|2030|armor', 385),
                FL_raster('public_building|storm_flooding|2060|armor', 386),
                FL_raster('public_building|storm_flooding|2100|armor', 387),

                FL_raster('public_building|storm_waves|2014|armor', 388),
                FL_raster('public_building|storm_waves|2030|armor', 389),
                FL_raster('public_building|storm_waves|2060|armor', 390),
                FL_raster('public_building|storm_waves|2100|armor', 391),

                FL_raster('recreation|rising_tide|2014|armor', 392),
                FL_raster('recreation|rising_tide|2030|armor', 393),
                FL_raster('recreation|rising_tide|2060|armor', 394),
                FL_raster('recreation|rising_tide|2100|armor', 395),

                FL_raster('recreation|coastal_erosion|2030|armor', 396),
                FL_raster('recreation|coastal_erosion|2060|armor', 397),
                FL_raster('recreation|coastal_erosion|2100|armor', 398),

                FL_raster('recreation|storm_flooding|2014|armor', 399),
                FL_raster('recreation|storm_flooding|2030|armor', 400),
                FL_raster('recreation|storm_flooding|2060|armor', 401),
                FL_raster('recreation|storm_flooding|2100|armor', 402),

                FL_raster('recreation|storm_waves|2014|armor', 403),
                FL_raster('recreation|storm_waves|2030|armor', 404),
                FL_raster('recreation|storm_waves|2060|armor', 405),
                FL_raster('recreation|storm_waves|2100|armor', 406),

                FL_raster('residential|rising_tide|2014|armor', 407),
                FL_raster('residential|rising_tide|2030|armor', 408),
                FL_raster('residential|rising_tide|2060|armor', 409),
                FL_raster('residential|rising_tide|2100|armor', 410),

                FL_raster('residential|coastal_erosion|2030|armor', 411),
                FL_raster('residential|coastal_erosion|2060|armor', 412),
                FL_raster('residential|coastal_erosion|2100|armor', 413),

                FL_raster('residential|storm_flooding|2014|armor', 414),
                FL_raster('residential|storm_flooding|2030|armor', 415),
                FL_raster('residential|storm_flooding|2060|armor', 416),
                FL_raster('residential|storm_flooding|2100|armor', 417),

                FL_raster('residential|storm_waves|2014|armor', 418),
                FL_raster('residential|storm_waves|2030|armor', 419),
                FL_raster('residential|storm_waves|2060|armor', 420),
                FL_raster('residential|storm_waves|2100|armor', 421),

                FL('no_agriculture|coastal_erosion|current', 57),
                FL('no_public_building|coastal_erosion|current', 58),
                FL('no_recreation|coastal_erosion|current', 59),
                FL('no_residential|coastal_erosion|current', 60),
              ]),
              GL('Nature Based', 'nature_based', [
                FL_raster('agriculture|rising_tide|2014|nature', 423),
                FL_raster('agriculture|rising_tide|2030|nature', 424),
                FL_raster('agriculture|rising_tide|2060|nature', 425),
                FL_raster('agriculture|rising_tide|2100|nature', 426),

                FL_raster('agriculture|coastal_erosion|2030|nature', 427),
                FL_raster('agriculture|coastal_erosion|2060|nature', 428),
                FL_raster('agriculture|coastal_erosion|2100|nature', 429),

                FL_raster('agriculture|storm_flooding|2014|nature', 430),
                FL_raster('agriculture|storm_flooding|2030|nature', 431),
                FL_raster('agriculture|storm_flooding|2060|nature', 432),
                FL_raster('agriculture|storm_flooding|2100|nature', 433),

                FL_raster('agriculture|storm_waves|2014|nature', 434),
                FL_raster('agriculture|storm_waves|2030|nature', 435),
                FL_raster('agriculture|storm_waves|2060|nature', 436),
                FL_raster('agriculture|storm_waves|2100|nature', 437),

                FL_raster('public_building|rising_tide|2014|nature', 438),
                FL_raster('public_building|rising_tide|2030|nature', 439),
                FL_raster('public_building|rising_tide|2060|nature', 440),
                FL_raster('public_building|rising_tide|2100|nature', 441),

                FL_raster('public_building|coastal_erosion|2030|nature', 442),
                FL_raster('public_building|coastal_erosion|2060|nature', 443),
                FL_raster('public_building|coastal_erosion|2100|nature', 444),

                FL_raster('public_building|storm_flooding|2014|nature', 445),
                FL_raster('public_building|storm_flooding|2030|nature', 446),
                FL_raster('public_building|storm_flooding|2060|nature', 447),
                FL_raster('public_building|storm_flooding|2100|nature', 448),

                FL_raster('public_building|storm_waves|2014|nature', 449),
                FL_raster('public_building|storm_waves|2030|nature', 450),
                FL_raster('public_building|storm_waves|2060|nature', 451),
                FL_raster('public_building|storm_waves|2100|nature', 452),

                FL_raster('recreation|rising_tide|2014|nature', 453),
                FL_raster('recreation|rising_tide|2030|nature', 454),
                FL_raster('recreation|rising_tide|2060|nature', 455),
                FL_raster('recreation|rising_tide|2100|nature', 456),

                FL_raster('recreation|coastal_erosion|2030|nature', 457),
                FL_raster('recreation|coastal_erosion|2060|nature', 458),
                FL_raster('recreation|coastal_erosion|2100|nature', 459),

                FL_raster('recreation|storm_flooding|2014|nature', 460),
                FL_raster('recreation|storm_flooding|2030|nature', 461),
                FL_raster('recreation|storm_flooding|2060|nature', 462),
                FL_raster('recreation|storm_flooding|2100|nature', 463),

                FL_raster('recreation|storm_waves|2014|nature', 464),
                FL_raster('recreation|storm_waves|2030|nature', 465),
                FL_raster('recreation|storm_waves|2060|nature', 466),
                FL_raster('recreation|storm_waves|2100|nature', 467),

                FL_raster('residential|rising_tide|2014|nature', 468),
                FL_raster('residential|rising_tide|2030|nature', 469),
                FL_raster('residential|rising_tide|2060|nature', 470),
                FL_raster('residential|rising_tide|2100|nature', 471),

                FL_raster('residential|coastal_erosion|2030|nature', 472),
                FL_raster('residential|coastal_erosion|2060|nature', 473),
                FL_raster('residential|coastal_erosion|2100|nature', 474),

                FL_raster('residential|storm_flooding|2014|nature', 475),
                FL_raster('residential|storm_flooding|2030|nature', 476),
                FL_raster('residential|storm_flooding|2060|nature', 477),
                FL_raster('residential|storm_flooding|2100|nature', 478),

                FL_raster('residential|storm_waves|2014|nature', 479),
                FL_raster('residential|storm_waves|2030|nature', 480),
                FL_raster('residential|storm_waves|2060|nature', 481),
                FL_raster('residential|storm_waves|2100|nature', 482),

                FL('no_agriculture|coastal_erosion|current', 62),
                FL('no_public_building|coastal_erosion|current', 63),
                FL('no_recreation|coastal_erosion|current', 64),
                FL('no_residential|coastal_erosion|current', 65),
              ]),
            ],
          ),
          GL('Damage Estimates (aggregated)', 'damage_estimates_aggregated', [
            FL_raster('agriculture|rising_tide|total|existing', 484),
            FL_raster('agriculture|coastal_erosion|total|existing', 485),
            FL_raster('agriculture|storm_flooding|total|existing', 486),
            FL_raster('agriculture|storm_waves|total|existing', 487),

            FL_raster('public_building|coastal_erosion|total|existing', 488),
            FL_raster('public_building|storm_waves|total|existing', 489),

            FL_raster('recreation|rising_tide|total|existing', 490),
            FL_raster('recreation|coastal_erosion|total|existing', 491),
            FL_raster('recreation|storm_flooding|total|existing', 492),
            FL_raster('recreation|storm_waves|total|existing', 493),

            FL_raster('residential|rising_tide|total|existing', 494),
            FL_raster('residential|coastal_erosion|total|existing', 495),
            FL_raster('residential|storm_flooding|total|existing', 496),
            FL_raster('residential|storm_waves|total|existing', 497),

            FL_raster('agriculture|rising_tide|total|armor', 498),
            FL_raster('agriculture|coastal_erosion|total|armor', 499),
            FL_raster('agriculture|storm_flooding|total|armor', 500),
            FL_raster('agriculture|storm_waves|total|armor', 501),

            FL_raster('public_building|rising_tide|total|armor', 502),
            FL_raster('public_building|coastal_erosion|total|armor', 503),
            FL_raster('public_building|storm_flooding|total|armor', 504),
            FL_raster('public_building|storm_waves|total|armor', 505),

            FL_raster('recreation|rising_tide|total|armor', 506),
            FL_raster('recreation|coastal_erosion|total|armor', 507),
            FL_raster('recreation|storm_flooding|total|armor', 508),
            FL_raster('recreation|storm_waves|total|armor', 509),

            FL_raster('residential|rising_tide|total|armor', 510),
            FL_raster('residential|coastal_erosion|total|armor', 511),
            FL_raster('residential|storm_flooding|total|armor', 512),
            FL_raster('residential|storm_waves|total|armor', 513),

            FL_raster('agriculture|rising_tide|total|nature', 514),
            FL_raster('agriculture|coastal_erosion|total|nature', 515),
            FL_raster('agriculture|storm_flooding|total|nature', 516),
            FL_raster('agriculture|storm_waves|total|nature', 517),

            FL_raster('public_building|rising_tide|total|nature', 518),
            FL_raster('public_building|coastal_erosion|total|nature', 519),
            FL_raster('public_building|storm_flooding|total|nature', 520),
            FL_raster('public_building|storm_waves|total|nature', 521),

            FL_raster('recreation|rising_tide|total|nature', 522),
            FL_raster('recreation|coastal_erosion|total|nature', 523),
            FL_raster('recreation|storm_flooding|total|nature', 524),
            FL_raster('recreation|storm_waves|total|nature', 525),

            FL_raster('residential|rising_tide|total|nature', 526),
            FL_raster('residential|coastal_erosion|total|nature', 527),
            FL_raster('residential|storm_flooding|total|nature', 528),
            FL_raster('residential|storm_waves|total|nature', 529),
          ]),
        ]),
        GL('Monterey', 'monterey', [
          GL('Risks', 'risks', [
            GL('Coastal Armoring', 'coastal_armoring', [
              GL('Agriculture', 'agriculture', [
                FL('long_term_erosion|existing', 70),
                FL('long_term_erosion|2030', 71),
                FL('long_term_erosion|2060', 72),
                FL('long_term_erosion|2100', 73),
                FL('long_term_flooding|existing', 74),
                FL('long_term_flooding|2030', 75),
                FL('long_term_flooding|2060', 76),
                FL('long_term_flooding|2100', 77),
                FL('short_term_flooding|existing', 78),
                FL('short_term_flooding|2030', 79),
                FL('short_term_flooding|2060', 80),
                FL('short_term_flooding|2100', 81),
              ]),
              GL('Commercial', 'commercial', [
                FL('long_term_erosion|existing', 83),
                FL('long_term_erosion|2030', 84),
                FL('long_term_erosion|2060', 85),
                FL('long_term_erosion|2100', 86),
                FL('long_term_flooding|existing', 87),
                FL('long_term_flooding|2030', 88),
                FL('long_term_flooding|2060', 89),
                FL('long_term_flooding|2100', 90),
                FL('short_term_flooding|existing', 91),
                FL('short_term_flooding|2030', 92),
                FL('short_term_flooding|2060', 93),
                FL('short_term_flooding|2100', 94),
              ]),
              GL('Industrial', 'industrial', [
                FL('long_term_erosion|existing', 96),
                FL('long_term_erosion|2030', 97),
                FL('long_term_erosion|2060', 98),
                FL('long_term_erosion|2100', 99),
                FL('long_term_flooding|existing', 100),
                FL('long_term_flooding|2030', 101),
                FL('long_term_flooding|2060', 102),
                FL('long_term_flooding|2100', 103),
                FL('short_term_flooding|existing', 104),
                FL('short_term_flooding|2030', 105),
                FL('short_term_flooding|2060', 106),
                FL('short_term_flooding|2100', 107),
              ]),
              GL('Miscellaneous', 'miscellaneous', [
                FL('long_term_erosion|existing', 109),
                FL('long_term_erosion|2030', 110),
                FL('long_term_erosion|2060', 111),
                FL('long_term_erosion|2100', 112),
                FL('long_term_flooding|existing', 113),
                FL('long_term_flooding|2030', 114),
                FL('long_term_flooding|2060', 115),
                FL('long_term_flooding|2100', 116),
                FL('short_term_flooding|existing', 117),
                FL('short_term_flooding|2030', 118),
                FL('short_term_flooding|2060', 119),
                FL('short_term_flooding|2100', 120),
              ]),
              GL('Public', 'public', [
                FL('long_term_erosion|existing', 122),
                FL('long_term_erosion|2030', 123),
                FL('long_term_erosion|2060', 124),
                FL('long_term_erosion|2100', 125),
                FL('long_term_flooding|existing', 126),
                FL('long_term_flooding|2030', 127),
                FL('long_term_flooding|2060', 128),
                FL('long_term_flooding|2100', 129),
                FL('short_term_flooding|existing', 130),
                FL('short_term_flooding|2030', 131),
                FL('short_term_flooding|2060', 132),
                FL('short_term_flooding|2100', 133),
              ]),
              GL('Residential', 'residential', [
                FL('long_term_erosion|existing', 135),
                FL('long_term_erosion|2030', 136),
                FL('long_term_erosion|2060', 137),
                FL('long_term_erosion|2100', 138),
                FL('long_term_flooding|existing', 139),
                FL('long_term_flooding|2030', 140),
                FL('long_term_flooding|2060', 141),
                FL('long_term_flooding|2100', 142),
                FL('short_term_flooding|existing', 143),
                FL('short_term_flooding|2030', 144),
                FL('short_term_flooding|2060', 145),
                FL('short_term_flooding|2100', 146),
              ]),
              FL('long_term_erosion|existing', 147),
              FL('long_term_erosion|2030', 148),
              FL('long_term_erosion|2060', 149),
              FL('long_term_erosion|2100', 150),
              FL('long_term_flooding|existing', 151),
              FL('long_term_flooding|2030', 152),
              FL('long_term_flooding|2060', 153),
              FL('long_term_flooding|2100', 154),
              FL('short_term_flooding|existing', 155),
              FL('short_term_flooding|2030', 156),
              FL('short_term_flooding|2060', 157),
              FL('short_term_flooding|2100', 158),
            ]),
            GL('Nature-Based', 'nature_based', [
              GL('Agriculture', 'agriculture', [
                FL('long_term_erosion|existing', 161),
                FL('long_term_erosion|2030', 162),
                FL('long_term_erosion|2060', 163),
                FL('long_term_erosion|2100', 164),
                FL('long_term_flooding|existing', 165),
                FL('long_term_flooding|2030', 166),
                FL('long_term_flooding|2060', 167),
                FL('long_term_flooding|2100', 168),
                FL('short_term_flooding|existing', 169),
                FL('short_term_flooding|2030', 170),
                FL('short_term_flooding|2060', 171),
                FL('short_term_flooding|2100', 172),
              ]),
              GL('Commercial', 'commercial', [
                FL('long_term_erosion|existing', 174),
                FL('long_term_erosion|2030', 175),
                FL('long_term_erosion|2060', 176),
                FL('long_term_erosion|2100', 177),
                FL('long_term_flooding|existing', 178),
                FL('long_term_flooding|2030', 179),
                FL('long_term_flooding|2060', 180),
                FL('long_term_flooding|2100', 181),
                FL('short_term_flooding|existing', 182),
                FL('short_term_flooding|2030', 183),
                FL('short_term_flooding|2060', 184),
                FL('short_term_flooding|2100', 185),
              ]),
              GL('Industrial', 'industrial', [
                FL('long_term_erosion|existing', 187),
                FL('long_term_erosion|2030', 188),
                FL('long_term_erosion|2060', 189),
                FL('long_term_erosion|2100', 190),
                FL('long_term_flooding|existing', 191),
                FL('long_term_flooding|2030', 192),
                FL('long_term_flooding|2060', 193),
                FL('long_term_flooding|2100', 194),
                FL('short_term_flooding|existing', 195),
                FL('short_term_flooding|2030', 196),
                FL('short_term_flooding|2060', 197),
                FL('short_term_flooding|2100', 198),
              ]),
              GL('Miscellaneous', 'miscellaneous', [
                FL('long_term_erosion|existing', 200),
                FL('long_term_erosion|2030', 201),
                FL('long_term_erosion|2060', 202),
                FL('long_term_erosion|2100', 203),
                FL('long_term_flooding|existing', 204),
                FL('long_term_flooding|2030', 205),
                FL('long_term_flooding|2060', 206),
                FL('long_term_flooding|2100', 207),
                FL('short_term_flooding|existing', 208),
                FL('short_term_flooding|2030', 209),
                FL('short_term_flooding|2060', 210),
                FL('short_term_flooding|2100', 211),
              ]),
              GL('Public', 'public', [
                FL('long_term_erosion|existing', 213),
                FL('long_term_erosion|2030', 214),
                FL('long_term_erosion|2060', 215),
                FL('long_term_erosion|2100', 216),
                FL('long_term_flooding|existing', 217),
                FL('long_term_flooding|2030', 218),
                FL('long_term_flooding|2060', 219),
                FL('long_term_flooding|2100', 220),
                FL('short_term_flooding|existing', 221),
                FL('short_term_flooding|2030', 222),
                FL('short_term_flooding|2060', 223),
                FL('short_term_flooding|2100', 224),
              ]),
              GL('Residential', 'residential', [
                FL('long_term_erosion|existing', 226),
                FL('long_term_erosion|2030', 227),
                FL('long_term_erosion|2060', 228),
                FL('long_term_erosion|2100', 229),
                FL('long_term_flooding|existing', 230),
                FL('long_term_flooding|2030', 231),
                FL('long_term_flooding|2060', 232),
                FL('long_term_flooding|2100', 233),
                FL('short_term_flooding|existing', 234),
                FL('short_term_flooding|2030', 235),
                FL('short_term_flooding|2060', 236),
                FL('short_term_flooding|2100', 237),
              ]),
              FL('long_term_erosion|existing', 238),
              FL('long_term_erosion|2030', 239),
              FL('long_term_erosion|2060', 240),
              FL('long_term_erosion|2100', 241),
              FL('long_term_flooding|existing', 242),
              FL('long_term_flooding|2030', 243),
              FL('long_term_flooding|2060', 244),
              FL('long_term_flooding|2100', 245),
              FL('short_term_flooding|existing', 246),
              FL('short_term_flooding|2030', 247),
              FL('short_term_flooding|2060', 248),
              FL('short_term_flooding|2100', 249),
            ]),
          ]),
          GL('Hazards', 'hazards', [
            GL('Coastal Armoring', 'coastal_armoring', [
              FL('long_term_erosion|existing', 252),
              FL('long_term_erosion|2030', 253),
              FL('long_term_erosion|2060', 254),
              FL('long_term_erosion|2100', 255),
              FL('long_term_flooding|existing', 256),
              FL('long_term_flooding|2030', 257),
              FL('long_term_flooding|2060', 258),
              FL('long_term_flooding|2100', 259),
              FL('short_term_flooding|existing', 260),
              FL('short_term_flooding|2030', 261),
              FL('short_term_flooding|2060', 262),
              FL('short_term_flooding|2100', 263),
            ]),
            GL('Nature-Based', 'nature_based', [
              FL('long_term_erosion|existing', 265),
              FL('long_term_erosion|2030', 266),
              FL('long_term_erosion|2060', 267),
              FL('long_term_erosion|2100', 268),
              FL('long_term_flooding|existing', 269),
              FL('long_term_flooding|2030', 270),
              FL('long_term_flooding|2060', 271),
              FL('long_term_flooding|2100', 272),
              FL('short_term_flooding|existing', 273),
              FL('short_term_flooding|2030', 274),
              FL('short_term_flooding|2060', 275),
              FL('short_term_flooding|2100', 276),
            ]),
          ]),
          GL('Strategies', 'strategies', [
            FL('Parcels with a Coastal Armoring strategy applied', 278),
            FL('Parcels with a Nature-Based strategy applied', 279),
          ]),
        ]),
      ],
    });
  }
  const enba = buildEnba();

  // DISADVANTAGED COMMUNITIES
  function buildDisadvantagedCommunities() {
    const service_url =
      'https://services.arcgis.com/F7DSX1DSNSiWmOqh/arcgis/rest/services/NST_CA_disadvantaged_communities/FeatureServer';

    const raster_url =
      'https://cumulus-ags.tnc.org/arcgis/rest/services/nascience/CCS_Rasters_1/MapServer';

    const GL = (title, id, layers) =>
      new GroupLayer({
        title,
        id,
        visible: true,
        layers,
      });

    const FL = (name, id) =>
      new FeatureLayer({
        url: `${service_url}/${id}`,
        title: name,
        id,
        visible: false,
      });

    const FL_raster = (name, id) =>
      new MapImageLayer({
        url: raster_url,
        title: name,
        id,
        sublayers: [{ id, visible: true }],
        visible: false,
      });

    return new GroupLayer({
      title: 'Disadvantaged Communities',
      id: 'disadvantaged_communities',
      visible: true,
      layers: [
        GL('Coastal Habitat or Conservation Strategy', 'habitat_strategy', [
          FL('Conservation Strategy', 2),
          FL('Coastal Habitats', 3),
        ]),
        GL('Los Angeles County', 'los_angeles_county', [
          GL('Coastal Jobs', 'coastal_jobs', [
            GL('All Jobs', 'all_jobs', [
              FL('Jobs (Income < $1250)', 6),
              FL('Jobs (Income $1250 - $3333)', 7),
              FL('Jobs (Income > $3333)', 8),
              FL('Jobs (All Income)', 9),
              FL_raster('Job Density (Income < $1250)', 349),
              FL_raster('Job Density (Income $1250 - $3333)', 340),
              FL_raster('Job Density (Income > $3333)', 341),
              FL_raster('Job Density (All Incomes)', 342),
            ]),
            GL('Disadvantaged Communities', 'dac_jobs', [
              FL('Jobs (Income < $1250)', 11),
              FL('Jobs (Income $1250 - $3333)', 12),
              FL('Jobs (Income > $3333)', 13),
              FL('Jobs (All Income)', 14),
              FL_raster('Job Density (Income < $1250)', 344),
              FL_raster('Job Density (Income $1250 - $3333)', 345),
              FL_raster('Job Density (Income > $3333)', 346),
              FL_raster('Job Density (All Incomes)', 347),
            ]),
            FL('Coastal Boundary', 15),
          ]),
          GL(
            'Disadvantaged Communities',
            'los_angeles_county_disadvantaged_communities',
            [
              GL('Jobs', 'jobs', [
                FL('Jobs (Income < $1250)', 18),
                FL('Jobs (Income $1250 - $3333)', 19),
                FL('Jobs (Income > $3333)', 20),
                FL('Jobs (All Income)', 21),
                FL_raster('Job Density (Income < $1250)', 337),
                FL_raster('Job Density (Income $1250 - $3333)', 338),
                FL_raster('Job Density (Income > $3333)', 334),
                FL_raster('Job Density (All Incomes)', 335),
              ]),
              GL('Environmental Health', 'environmental_health', [
                FL('CES 3.0 Score', 23),
                FL('Pollution Burden Score', 24),
                FL('Population Characteristics Score', 25),
              ]),
              FL('Disadvantaged Community Boundary', 26),
            ],
          ),
        ]),
        GL('Santa Monica', 'santa_monica', [
          GL('Coastal Jobs', 'coastal_jobs', [
            GL('All Jobs', 'all_jobs', [
              FL('Jobs (Income < $1250)', 30),
              FL('Jobs (Income $1250 - $3333)', 31),
              FL('Jobs (Income > $3333)', 32),
              FL('Jobs (All Income)', 33),
              FL_raster('Job Density (Income < $1250)', 331),
              FL_raster('Job Density (Income $1250 - $3333)', 322),
              FL_raster('Job Density (Income > $3333)', 323),
              FL_raster('Job Density (All Incomes)', 324),
            ]),
            GL(
              'Disadvantaged Communities',
              'santa_monica_disadvantaged_communities',
              [
                FL('Jobs (Income < $1250)', 35),
                FL('Jobs (Income $1250 - $3333)', 36),
                FL('Jobs (Income > $3333)', 37),
                FL('Jobs (All Income)', 38),
                FL_raster('Job Density (Income < $1250)', 326),
                FL_raster('Job Density (Income $1250 - $3333)', 327),
                FL_raster('Job Density (Income > $3333)', 328),
                FL_raster('Job Density (All Incomes)', 329),
              ],
            ),
          ]),
        ]),
        GL('Long Beach', 'long_beach', [
          GL('Coastal Jobs', 'coastal_jobs', [
            GL('All Jobs', 'all_jobs', [
              FL('Jobs (Income < $1250)', 42),
              FL('Jobs (Income $1250 - $3333)', 43),
              FL('Jobs (Income > $3333)', 44),
              FL('Jobs (All Income)', 45),
              FL_raster('Job Density (Income < $1250)', 319),
              FL_raster('Job Density (Income $1250 - $3333)', 310),
              FL_raster('Job Density (Income > $3333)', 311),
              FL_raster('Job Density (All Incomes)', 312),
            ]),
            GL(
              'Disadvantaged Communities',
              'long_beach_disadvantaged_communities',
              [
                FL('Jobs (Income < $1250)', 47),
                FL('Jobs (Income $1250 - $3333)', 48),
                FL('Jobs (Income > $3333)', 49),
                FL('Jobs (All Income)', 50),
                FL_raster('Job Density (Income < $1250)', 314),
                FL_raster('Job Density (Income $1250 - $3333)', 315),
                FL_raster('Job Density (Income > $3333)', 316),
                FL_raster('Job Density (All Incomes)', 317),
              ],
            ),
          ]),
        ]),
        GL('Coastal Access', 'coastal_access', [
          FL('Coastal Access (Beach)', 52),
          FL('Nearest Coastal Access', 53),
          FL('Census Tract', 54),
        ]),
      ],
    });
  }
  const disadvantagedCommunities = buildDisadvantagedCommunities();

  // COMMUNITY PLANNING
  async function buildVenturaCommunityPlanning() {
    const service_url =
      'https://services.arcgis.com/F7DSX1DSNSiWmOqh/arcgis/rest/services/NST_CA_CommunityPlanning_Ventura/FeatureServer';

    const GL = (title, id, layers) =>
      new GroupLayer({
        title,
        id,
        visible: false,
        layers,
      });

    try {
      const response = await esriRequest(`${service_url}?f=json`, {
        responseType: 'json',
      });

      const layerIdsByName = {};
      response.data.layers.forEach((l) => {
        if (!layerIdsByName[l.name]) {
          layerIdsByName[l.name] = [];
        }
        layerIdsByName[l.name].push(l.id);
      });

      const FL = (name, id) => {
        const layerId = layerIdsByName[name]?.shift() ?? id;

        return new FeatureLayer({
          url: `${service_url}/${layerId}`,
          title: name,
          id,
          visible: false,
        });
      };

      // return GL('Ventura County', 'communityPlanningVentura',
      return new GroupLayer({
        title: 'Ventura County',
        id: 'communityPlanningVentura',
        visible: false,
        layers: [
          FL('Images of economic, social, and ecological assets', 0),
          GL('Infrastructure', 1, [
            FL('City of Oxnard Public Facility', 2),
            FL('City of Ventura Building footprint', 3),
            FL('City of Ventura Dock', 4),
            FL('City of Ventura Park', 5),
            FL('City of Ventura School', 6),
            FL('City of Ventura Business', 7),
            FL('City of Ventura Fire Station', 8),
            FL('City of Ventura Library', 9),
            FL('City of Ventura Traffic Signal', 10),
            FL('Airport', 11),
            FL('Community Center', 12),
            FL('Hospital / Medical Center', 13),
            FL('Fire Station', 14),
            FL('School', 15),
            FL('Jail', 16),
            FL('Police Station', 17),
            FL('Library', 18),
            FL('Ferry Facility', 19),
            FL('MetroLink Station', 20),
            FL('MetroLink Track', 21),
            FL('Amtrak Station', 22),
            FL('Railway Bridge', 23),
            FL('Railroad Track', 24),
            FL('Highway Bridge', 25),
            FL('Port Facility', 26),
            FL('Communication Facility', 27),
            FL('Hazardous Material', 28),
            FL('Dam', 29),
            FL('Natural Gas Facility', 30),
            FL('Oil Development Facility', 31),
            FL('Oil Well', 32),
            FL('Oil Permit', 33),
            FL('Electric Power Generation', 34),
            FL('Water Treatment Facility', 35),
          ]),
          GL('Planning', 36, [
            FL('Coastal Area Plan', 39),
            FL('City Urban Restriction Boundary', 40),
            FL('County SOAR Areas', 41),
            FL('Greenbelts', 42),
            FL('Greenbelts Proposed', 43),
            FL('Land Conservation Act (Williamson Act) Contracts', 44),
            FL('Ventura County General Plan', 45),
            FL('Ventura County Zoning', 46),
            FL('City of Ventura City Limit', 47),
            FL('City of Ventura Sphere of Influence', 48),
            FL('City of Ventura Zoning', 49),
            FL('City of Ventura Plan Design', 50),
            FL('City of Oxnard GP Landuse 2030', 51),
            FL('City of Oxnard Zoning', 52),
            FL('Important Farmlands Inventory (CA DoC)', 53),
            FL('Zip Code', 54),
          ]),
          GL('Natural', 55, [
            FL('Lake / Waterbody', 56),
            FL('National Wetlands Inventory (NWI)', 57),
            FL('NWI Human Modified Wetland', 58),
            FL('Oxnard Forebay Basin', 59),
            FL('Subsidence', 60),
          ]),
          GL('Socioeconomic', 61, [
            FL('Population (2010)', 62),
            FL('Population Density (2010)', 63),
          ]),
        ],
      });
    } catch (error) {
      console.error('Failed to build Ventura community planning layer', error);
      return new GroupLayer({
        title: 'Ventura County',
        id: 'communityPlanningVentura',
        visible: false,
        layers: [],
      });
    }
  }
  const communityPlanningVentura = await buildVenturaCommunityPlanning();
  communityPlanningVentura.layers.reverse();

  const communityPlanningMonterey = new GroupLayer({
    id: 'communityPlanningMonterey',
    title: 'Monterey County',
    portalItem: {
      id: '5d35d3b92a114e45be68d9ba9c477fab',
    },
  });

  // REGIONAL PLANNING
  function buildCaliforniaRegionalPlanning() {
    const service_url =
      'https://services.arcgis.com/F7DSX1DSNSiWmOqh/arcgis/rest/services/NST_CA_RegionalPlanning/FeatureServer';

    const GL = (title, id, layers) =>
      new GroupLayer({
        title,
        id,
        visible: false,
        layers,
      });

    const FL = (name, id) =>
      new FeatureLayer({
        url: `${service_url}/${id}`,
        title: name,
        id,
        visible: false,
      });

    return new GroupLayer({
      title: 'California',
      id: 'regionalPlanning',
      visible: false,
      layers: [
        GL('Infrastructure', 0, [
          FL('Airport', 1),
          FL('Community Center', 2),
          FL('Emergency Center', 3),
          FL('Hospital / Medical Center', 4),
          FL('Fire Station', 5),
          FL('Police Station', 6),
          FL('School', 7),
          FL('Nuclear Facility', 8),
          FL('Ferry Facility', 9),
          FL('MetroLink Station', 10),
          FL('MetroLink Track', 11),
          FL('Amtrak Station', 12),
          FL('Railway Bridge', 13),
          FL('Railroad Track', 14),
          FL('Highway Bridge', 15),
          FL('Port Facility', 16),
          FL('Communication Facility', 17),
          FL('Hazardous Material', 18),
          FL('Dam', 19),
          FL('Natural Gas Facility', 20),
          FL('Oil Development Facility', 21),
          FL('Electric Power Generation', 22),
          FL('Potable Water Facility', 23),
          FL('Water Treatment Facility', 24),
        ]),
        GL('Planning', 25, [
          FL('Agriculture', 26),
          FL('Area of Special Biological Significance', 27),
          FL('Marine Protected Area', 28),
        ]),
        GL('Natural', 29, [FL('National Wetlands Inventory (NWI)', 30)]),
        GL('CalEnviroScreen', 31, [FL('CalEnviroScreen 2.0 Results', 32)]),
      ],
    });
  }
  const regionalPlanning = await buildCaliforniaRegionalPlanning();
  if (regionalPlanning) {
    regionalPlanning.layers.reverse();
  }

  function buildCalGovRegionalPlanning() {
    // from https://gis-california.opendata.arcgis.com/

    // GOVERNMENT
    // Counties and large cities
    const caCounties =
      'https://services6.arcgis.com/snwvZ3EmaoXJiugR/arcgis/rest/services/City_and_County_Boundary_Line_Changes/FeatureServer/0';
    const districtBoundaires =
      'https://services2.arcgis.com/AhxrK3F6WM8ECvDi/arcgis/rest/services/CSP_AdminBoundaries/FeatureServer/1';

    // Protected lands database
    const cpadHoldings =
      'https://gis.cnra.ca.gov/arcgis/rest/services/Boundaries/CPAD_AgencyLevel/MapServer/0';
    const cpadUnits =
      'https://gis.cnra.ca.gov/arcgis/rest/services/Boundaries/CPAD_AgencyLevel/MapServer/1';
    const cpadSuperUnits =
      'https://gis.cnra.ca.gov/arcgis/rest/services/Boundaries/CPAD_AgencyLevel/MapServer/2';

    // Agency districts and boundaries
    const bureauIA =
      'https://services3.arcgis.com/bWPjFyq029ChCGur/arcgis/rest/services/Tribal_Lands/FeatureServer';
    const deptOfTransportation =
      'https://caltrans-gis.dot.ca.gov/arcgis/rest/services/CHboundary/District_Tiger_Lines/FeatureServer/0';
    const waterQualityControlBoard =
      'https://gispublic.waterboards.ca.gov/portalserver/rest/services/Hosted/Regional_Board_Boundary_Features/FeatureServer';
    const deptOfFishWildlife =
      'https://services2.arcgis.com/Uq9r85Potqm3MfRV/arcgis/rest/services/biosds3077_fpu/FeatureServer';
    const unifiedSchools =
      'https://services3.arcgis.com/fdvHcZVgB2QSRNkL/arcgis/rest/services/DistrictAreas2526/FeatureServer';
    const airResourceDistricts =
      'https://services6.arcgis.com/x7ftScCDR8g2kVFB/arcgis/rest/services/Air_District_WFL1/FeatureServer';
    const californiaStateParks =
      'https://services2.arcgis.com/AhxrK3F6WM8ECvDi/arcgis/rest/services/ParkBoundaries/FeatureServer';

    // Legislative districts and boundaries
    const stateAssembly =
      'https://services3.arcgis.com/uknczv4rpevve42E/arcgis/rest/services/CA_State_Assembly_Districts_and_Memberships_2024_to_2026/FeatureServer';
    const stateSenate =
      'https://services3.arcgis.com/uknczv4rpevve42E/arcgis/rest/services/CA_State_Senate_Districts_and_Membership/FeatureServer';
    const congressional =
      'https://services3.arcgis.com/bWPjFyq029ChCGur/arcgis/rest/services/Congressional_Districts_CA/FeatureServer';
    const boardOfEqualization =
      'https://services6.arcgis.com/snwvZ3EmaoXJiugR/arcgis/rest/services/BOE_Districts_2020/FeatureServer';

    // ENVIRONMENT
    // Active corrective action sites DTSC
    const cleanupInvestigationSites =
      'https://services3.arcgis.com/Oy2JTCD10wkoelxS/arcgis/rest/services/Envirostor_Public_Data_Export/FeatureServer';

    const GL = (title, id, layers) =>
      new GroupLayer({
        title,
        id,
        visible: false,
        layers,
      });

    try {
      // const response = await esriRequest(`${service_url}?f=json`, {
      //   responseType: 'json',
      // });

      // const layerIdsByName = {};
      // response.data.layers.forEach((l) => {
      //   if (!layerIdsByName[l.name]) {
      //     layerIdsByName[l.name] = [];
      //   }
      //   layerIdsByName[l.name].push(l.id);
      // });

      const FL = (title, id, url) =>
        new FeatureLayer({
          url,
          title,
          id,
          visible: false,
        });

      return new GroupLayer({
        title: 'California (CA Open Data)',
        id: 'calGovRegionalPlanning',
        visible: false,
        layers: [
          GL('Government', 'government', [
            GL('CA Counties and Large Cities', 'caCounties', [
              FL('County and City Boundaries', 'caCounties', caCounties),
            ]),
            GL('CA Protected Lands Database', 'caProtectedLands', [
              FL('CPAD Holdings', 'cpadHoldings', cpadHoldings),
              FL('CPAD Units', 'cpadUnits', cpadUnits),
              FL('CPAD Super Units', 'cpadSuperUnits', cpadSuperUnits),
            ]),
            GL('Agency Districts and Boundaries', 'agencyDistricts', [
              FL('Bureau of Indian Affairs', 'bureauIA', bureauIA),
              FL(
                'California Department of Transportation Districts',
                'deptOfTransportation',
                deptOfTransportation,
              ),
              FL(
                'Regional Water Quality Control Board Boundaries',
                'waterQualityControlBoard',
                waterQualityControlBoard,
              ),
              FL(
                'California Department of Fish and Wildlife',
                'deptOfFishWildlife',
                deptOfFishWildlife,
              ),
              FL(
                'California Unified School Districts',
                'unifiedSchools',
                unifiedSchools,
              ),
              FL(
                'Air Resource Districts',
                'airResourceDistricts',
                airResourceDistricts,
              ),
              FL(
                'California State Parks',
                'californiaStateParks',
                californiaStateParks,
              ),
            ]),
            GL('Legislative Districts and Boundaries', 'legislativeDistricts', [
              FL('State Assembly', 'stateAssembly', stateAssembly),
              FL('State Senate', 'stateSenate', stateSenate),
              FL('Congressional', 'congressional', congressional),
              FL(
                'Board of Equalization',
                'boardOfEqualization',
                boardOfEqualization,
              ),
            ]),
          ]),
          GL('Environment', 'environment', [
            FL(
              'Cleanup and Investigation Sites',
              'cleanupInvestigationSites',
              cleanupInvestigationSites,
            ),
          ]),
        ],
      });
    } catch (error) {
      console.error('Failed to build group layer', error);
    }
  }
  const calGovRegionalPlanning = await buildCalGovRegionalPlanning();
  if (calGovRegionalPlanning) {
    calGovRegionalPlanning.layers.reverse();
  }

  // NATURAL INFRASTRUCTURE BLUEPRINT
  function buildNatInfraBlueprint() {
    const service_url =
      'https://services.arcgis.com/F7DSX1DSNSiWmOqh/arcgis/rest/services/NST_CA_natural_infrastructure_blueprint/FeatureServer';

    const raster_url =
      'https://cumulus-ags.tnc.org/arcgis/rest/services/nascience/CCS_Rasters_1/MapServer';

    const GL = (title, id, layers) =>
      new GroupLayer({
        title,
        id,
        visible: true,
        layers,
      });

    const FL = (name, id) =>
      new FeatureLayer({
        url: `${service_url}/${id}`,
        title: name,
        id,
        visible: false,
      });

    const FL_raster = (name, id) =>
      new MapImageLayer({
        url: `${raster_url}/${id}`,
        title: name,
        id,
        visible: false,
      });

    return new GroupLayer({
      title: 'Natural Infrastructure Blueprint',
      id: 'natural_infrastructure_blueprint',
      visible: true,
      layers: [
        GL('Monterey', 'monterey', [
          FL('Dune', 1),
          FL('Cobble', 2),
          FL('Marsh Sill', 3),
          FL('Oyster', 4),
        ]),
        GL('Ventura', 'ventura', [
          FL('Dune', 6),
          FL('Cobble', 7),
          FL('Marsh Sill', 8),
          FL('Oyster', 9),
          FL('Eelgrass', 10),
        ]),
        GL('Sea Level Rise', 'sea_level_rise', [
          FL_raster('slr_nib_ventura', 308),
          FL('slr_nib_monterey', 12),
        ]),
      ],
    });
  }
  const natInfraBlueprint = buildNatInfraBlueprint();

  const layersByTab = {
    floodSLR: [
      floodSlr0,
      floodSlr1,
      floodSlr2,
      floodSlr3,
      floodSlr4,
      floodSlr5,
      floodSlr6,
      floodSlrLosAngeles,
      floodSlrMonterey,
      floodSlrSantaBarbara,
      floodSlrVentura,
      floodSlrRelativeRisk,
    ],
    enba: [enba],
    disadvantagedComm: [disadvantagedCommunities],
    naturalInfrastructure: [natInfraBlueprint],
    communityPlanning: [communityPlanningVentura, communityPlanningMonterey],
    regionalPlanning: [regionalPlanning, calGovRegionalPlanning],
  };

  const addLayersIfMissing = (layers) => {
    const missingLayers = layers.filter(
      (layer) => layer && !webMap.findLayerById(layer.id),
    );

    if (missingLayers.length) {
      webMap.addMany(missingLayers);
    }
  };

  // Load only the active tab's layers immediately so the map can appear faster.
  addLayersIfMissing(layersByTab[ms.tab] || []);

  if (!isTabLayerSubscriptionInitialized) {
    ms.$subscribe(
      (_mutation, state) => {
        addLayersIfMissing(layersByTab[state.tab] || []);
      },
      { detached: true },
    );
    isTabLayerSubscriptionInitialized = true;
  }
  // ms.getLayersInfo();
};
</script>

<style>
@media screen and (max-width: 700px) {
  #map {
    width: 100%;
    min-height: 20vh;
  }
  .esri-view-width-xsmall .esri-expand--auto .esri-expand__container--expanded {
    height: fit-content;
  }
}
.esri-basemap-gallery {
  margin-bottom: 0px !important;
}
</style>
