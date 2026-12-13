import TileLayer from 'ol/layer/Tile';
import BingMaps from 'ol/source/BingMaps';
import OSM from 'ol/source/OSM';
import StadiaMaps from 'ol/source/StadiaMaps';
import { FlatStyleLike } from 'ol/style/flat';

const BING_API_KEY =
  'Av5DvwITrvFW_vvHUW32CO3HtW6GY9PWmMMiBVwdz9JzDDCdbPiBvMSYDC-WO_y3';
const POINT_SIZE = 9;
const POINT_COLOR = 'rgb(255, 77, 0)';
const POINT_COLOR_HOVER = 'rgb(255, 77, 88)';

export const POINT_STYLE: FlatStyleLike = {
  'circle-radius': POINT_SIZE,
  'circle-fill-color': POINT_COLOR,
};

/** Punktstil in der Akzentfarbe des aktiven Themes (CSS-Variable `--map-point`). */
export function getPointStyle(): FlatStyleLike {
  const themed =
    typeof document === 'undefined'
      ? ''
      : getComputedStyle(document.documentElement)
          .getPropertyValue('--map-point')
          .trim();
  const stroke = themed
    ? getComputedStyle(document.documentElement)
        .getPropertyValue('--map-point-stroke')
        .trim()
    : '';
  return {
    'circle-radius': POINT_SIZE,
    'circle-fill-color': themed || POINT_COLOR,
    ...(stroke ? { 'circle-stroke-color': stroke, 'circle-stroke-width': 2 } : {}),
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
