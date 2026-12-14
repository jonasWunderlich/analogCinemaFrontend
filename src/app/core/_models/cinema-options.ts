import { FieldOption } from 'src/app/shared/form/field-option';

/** Selectable values describing a cinema as a venue (not its auditoriums). */

export const CINEMA_TYPES = [
  { id: 'arthouse', label: 'Programmkino' },
  { id: 'municipal', label: 'Kommunales Kino' },
  { id: 'cinematheque', label: 'Kinemathek / Filmmuseum' },
  { id: 'commercial', label: 'Gewerbliches Kino' },
  { id: 'multiplex', label: 'Multiplex' },
  { id: 'student', label: 'Studentisches Kino / Filmclub' },
  { id: 'open-air', label: 'Open-Air-Kino' },
  { id: 'pop-up', label: 'Wanderkino / Pop-up' },
] as const satisfies readonly FieldOption[];
export type CinemaType = (typeof CINEMA_TYPES)[number]['id'];

export const CINEMA_STATUS = [
  { id: 'active', label: 'In Betrieb' },
  { id: 'seasonal', label: 'Saisonal' },
  { id: 'temporarily-closed', label: 'Vorübergehend geschlossen' },
  { id: 'closed', label: 'Geschlossen' },
] as const satisfies readonly FieldOption[];
export type CinemaStatus = (typeof CINEMA_STATUS)[number]['id'];

export const CINEMA_AMENITIES = [
  { id: 'bar', label: 'Bar' },
  { id: 'cafe', label: 'Café / Restaurant' },
  { id: 'garden', label: 'Biergarten / Terrasse' },
  { id: 'foyer-exhibition', label: 'Ausstellung im Foyer' },
  { id: 'shop', label: 'Shop / Filmbücher' },
  { id: 'cloakroom', label: 'Garderobe' },
  { id: 'event-space', label: 'Veranstaltungsraum' },
] as const satisfies readonly FieldOption[];
export type CinemaAmenity = (typeof CINEMA_AMENITIES)[number]['id'];

export const CINEMA_ACCESSIBILITY = [
  { id: 'step-free-entrance', label: 'Stufenloser Eingang' },
  { id: 'lift', label: 'Aufzug' },
  { id: 'accessible-toilet', label: 'Barrierefreies WC' },
  { id: 'accessible-parking', label: 'Behindertenparkplätze' },
  { id: 'assistance-dogs', label: 'Assistenzhunde erlaubt' },
  { id: 'companion-ticket', label: 'Freikarte für Begleitperson' },
] as const satisfies readonly FieldOption[];
export type CinemaAccessibility = (typeof CINEMA_ACCESSIBILITY)[number]['id'];

export const COUNTRIES = [
  { id: 'DE', label: 'Deutschland' },
  { id: 'AT', label: 'Österreich' },
  { id: 'CH', label: 'Schweiz' },
  { id: 'IT', label: 'Italien' },
  { id: 'CZ', label: 'Tschechien' },
  { id: 'NL', label: 'Niederlande' },
  { id: 'DK', label: 'Dänemark' },
  { id: 'FR', label: 'Frankreich' },
  { id: 'GB', label: 'Vereinigtes Königreich' },
  { id: 'US', label: 'USA' },
] as const satisfies readonly FieldOption[];
export type Country = (typeof COUNTRIES)[number]['id'];
