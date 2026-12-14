import { Unset } from './auditorium-options';
import {
  CinemaAccessibility,
  CinemaAmenity,
  CinemaStatus,
  CinemaType,
  Country,
} from './cinema-options';

/**
 * A cinema as a venue: house, address, contact and building accessibility.
 * The projection and sound equipment lives on its auditoriums.
 */
export interface CinemaCreate {
  title: string;
  text?: string;
  type?: CinemaType | Unset;
  status?: CinemaStatus | Unset;
  /** Year the cinema opened, 0 = unknown. */
  openedYear?: number;
  /** Listed or otherwise historic cinema building. */
  historicBuilding?: boolean;
  /** Operator: company, association or municipality. */
  operator?: string;

  street?: string;
  postcode?: string;
  city?: string;
  country?: Country | Unset;
  latitude?: number;
  longitude?: number;
  /** Nearest public transport stop. */
  publicTransport?: string;

  mail?: string;
  phone?: string;
  linkHomepage?: string;
  linkProgram?: string;
  linkTickets?: string;
  linkOpeningHours?: string;

  amenities?: CinemaAmenity[];
  accessibility?: CinemaAccessibility[];
}

export interface Cinema extends CinemaCreate {
  id: string;
  createdAt?: string;
  lastModifiedAt?: string;
  /** [longitude, latitude], as used by the map. */
  geoCoordinates: number[];
  images: string[];
  auditoriumRefs: string[];
  projectionRefs: string[];
  reportRefs: string[];
  eventRefs: string[];
}
