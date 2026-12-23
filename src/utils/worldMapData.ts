import { geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import type { Feature, FeatureCollection, Geometry } from 'geojson';
import worldAtlas from 'world-atlas/countries-110m.json';
import countriesData from '../data/countries.json';
import type { Country } from '../types/game';

export const COUNTRIES: Country[] = countriesData as Country[];

export const COUNTRY_BY_CODE = new Map<string, Country>(
  COUNTRIES.map((c) => [c.code, c]),
);

export const COUNTRY_BY_NUMERIC = new Map<string, Country>(
  COUNTRIES.map((c) => [c.isoNumeric.padStart(3, '0'), c]),
);

export interface WorldFeature extends Feature<Geometry, { name?: string }> {
  id?: string | number;
}

let cachedFeatures: WorldFeature[] | null = null;

export function getWorldFeatures(): WorldFeature[] {
  if (cachedFeatures) return cachedFeatures;
  const topo = worldAtlas as unknown as Topology<{ countries: GeometryCollection<{ name?: string }> }>;
  const fc = feature(topo, topo.objects.countries) as FeatureCollection<Geometry, { name?: string }>;
  cachedFeatures = fc.features.filter((f) => String(f.id ?? '') !== '010') as WorldFeature[]; // omit Antarctica for cleaner framing
  return cachedFeatures;
}

export function createWorldProjection(width = 860, height = 430) {
  return geoNaturalEarth1().fitExtent(
    [
      [14, 14],
      [width - 14, height - 14],
    ],
    {
      type: 'FeatureCollection',
      features: getWorldFeatures(),
    },
  );
}

export function normalizeNumericId(id?: string | number): string {
  if (id === undefined || id === null) return '';
  return String(id).padStart(3, '0');
}

export function getCountrySilhouettePath(
  isoNumeric: string,
  size = 180,
  padding = 18,
): string | null {
  const target = getWorldFeatures().find(
    (f) => normalizeNumericId(f.id) === isoNumeric.padStart(3, '0'),
  );
  if (!target) return null;
  const proj = geoNaturalEarth1().fitExtent(
    [
      [padding, padding],
      [size - padding, size - padding],
    ],
    target,
  );
  const pathGen = geoPath(proj);
  return pathGen(target) ?? null;
}
