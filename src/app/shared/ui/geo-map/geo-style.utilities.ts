import TileLayer from 'ol/layer/Tile';
import BingMaps from 'ol/source/BingMaps';
import OSM from 'ol/source/OSM';
import StadiaMaps from 'ol/source/StadiaMaps';
import { FlatStyleLike } from 'ol/style/flat';

const BING_API_KEY =
  'Av5DvwITrvFW_vvHUW32CO3HtW6GY9PWmMMiBVwdz9JzDDCdbPiBvMSYDC-WO_y3';
const POINT_SIZE = 9;
const POINT_COLOR_FALLBACK = 'rgb(140, 28, 44)';

/** Reads a design token (CSS custom property) from the document root. */
function readToken(name: string): string {
  if (typeof document === 'undefined') {
    return '';
  }
  return getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim();
}

/** Point style in the accent colour of the design tokens (`--map-point`). */
export function getPointStyle(): FlatStyleLike {
  const stroke = readToken('--map-point-stroke');
  return {
    'circle-radius': POINT_SIZE,
    'circle-fill-color': readToken('--map-point') || POINT_COLOR_FALLBACK,
    ...(stroke
      ? { 'circle-stroke-color': stroke, 'circle-stroke-width': 2 }
      : {}),
  };
}

export function getTileLayerStyle(
  style?: string,
): TileLayer<StadiaMaps | BingMaps | OSM> {
  enum BingMapStyles {
    ROAD_ON_DEMAND = 'RoadOnDemand',
    CANVAS_LIGHT = 'CanvasLight',
    CANVAS_GRAY = 'CanvasGray',
    CANVAS_DARK = 'CanvasDark',
    AERIAL = 'Aerial',
    AERIAL_WITH_LABELS_ON_DEMAND = 'AerialWithLabelsOnDemand',
    ORDNANCE_SURVEY = 'OrdnanceSurvey',
  }

  switch (style) {
    case 'toner': {
      return new TileLayer({
        source: new StadiaMaps({
          layer: 'stamen_toner',
        }),
      });
    }
    case 'bing': {
      return new TileLayer({
        visible: true,
        preload: Infinity,
        source: new BingMaps({
          key: BING_API_KEY,
          imagerySet: BingMapStyles.CANVAS_GRAY,
        }),
      });
    }
    default: {
      return new TileLayer({
        source: new OSM(),
      });
    }
  }
}
