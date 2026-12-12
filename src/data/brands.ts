export * from './airports';
import {
  AIRPORTS,
  PRIMARY_AIRPORT,
  VERIFIED_AIRPORTS,
  PENDING_AIRPORTS,
  type AirportBrand,
} from './airports';

export type BrandRecord = AirportBrand;
export const BRANDS = AIRPORTS;
export const PRIMARY_BRAND = PRIMARY_AIRPORT;
export const SECONDARY_BRANDS = AIRPORTS.filter((b) => b.tier === 'secondary');
export const VERIFIED_BRANDS = VERIFIED_AIRPORTS;
export const PENDING_BRANDS = PENDING_AIRPORTS;
