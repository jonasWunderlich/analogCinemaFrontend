import { FieldOption } from 'src/app/shared/form/field-option';
import { Auditorium } from '../_models/auditorium';
import {
  ASPECT_RATIOS,
  AUDITORIUM_ACCESSIBILITY,
  AUDITORIUM_FEATURES,
  CHANNEL_LAYOUTS,
  DIGITAL_LIGHT_SOURCES,
  DIGITAL_RESOLUTIONS,
  FILM_GAUGES,
  FILM_LIGHT_SOURCES,
  FILM_PROJECTION_MODES,
  FILM_SOUND_FORMATS,
  FilmGauge,
  IMMERSIVE_FORMATS,
  OTHER_PLAYBACK,
  SCREEN_MASKING,
  SCREEN_SURFACES,
  SEAT_TYPES,
  SEATING_LAYOUTS,
  THREE_D_SYSTEMS,
} from '../_models/auditorium-options';

/** Label of a stored option id, or `undefined` for empty / unknown ids. */
export function optionLabel(
  options: readonly FieldOption[],
  id: string | null | undefined,
): string | undefined {
  if (!id) return undefined;
  return options.find((option) => option.id === id)?.label;
}

/** Labels of stored option ids, in the order of the option list. */
export function optionLabels(
  options: readonly FieldOption[],
  ids: readonly string[] | null | undefined,
): string[] {
  if (!ids?.length) return [];
  return options
    .filter((option) => ids.includes(option.id))
    .map((option) => option.label);
}

/** Formats a length in metres the German way, e.g. 4,2 m. */
export function formatMetres(value: number): string {
  return `${value.toLocaleString('de-DE', { maximumFractionDigits: 2 })} m`;
}

/** Screen size as "10 × 4,2 m", or `undefined` when unknown. */
export function screenSize(
  auditorium: Pick<Auditorium, 'screen'>,
): string | undefined {
  const { widthM, heightM } = auditorium.screen ?? {};
  if (!widthM || !heightM) return undefined;
  return `${widthM.toLocaleString('de-DE')} × ${formatMetres(heightM)}`;
}

/** Whether the auditorium can project any film gauge. */
export function hasFilmProjection(auditorium: Auditorium): boolean {
  return (auditorium.film?.gauges?.length ?? 0) > 0;
}

/** Whether the auditorium can play DCPs. */
export function hasDigitalProjection(auditorium: Auditorium): boolean {
  return !!auditorium.digital?.resolution;
}

/**
 * The few facts that characterise an auditorium at a glance,
 * e.g. ["70 mm", "35 mm", "4K DCI · RGB-Laser", "Dolby SR", "10 × 4,2 m", "450 Plätze"].
 */
export function auditoriumHighlights(auditorium: Auditorium): string[] {
  const highlights = [...optionLabels(FILM_GAUGES, auditorium.film?.gauges)];

  if (hasDigitalProjection(auditorium)) {
    highlights.push(
      [
        optionLabel(DIGITAL_RESOLUTIONS, auditorium.digital.resolution)?.split(
          ' (',
        )[0],
        optionLabel(DIGITAL_LIGHT_SOURCES, auditorium.digital.lightSource),
      ]
        .filter(Boolean)
        .join(' · '),
    );
  }

  const filmSound = optionLabels(
    FILM_SOUND_FORMATS,
    auditorium.film?.soundFormats,
  ).map((label) => label.split(' (')[0]);
  highlights.push(...filmSound.slice(0, 2));

  const immersive = optionLabels(
    IMMERSIVE_FORMATS,
    auditorium.sound?.immersive,
  );
  if (immersive.length) {
    highlights.push(...immersive);
  } else {
    const channels = optionLabel(CHANNEL_LAYOUTS, auditorium.sound?.channels);
    if (channels) highlights.push(channels);
  }

  const aspect = optionLabel(ASPECT_RATIOS, auditorium.screen?.nativeAspect);
  const size = screenSize(auditorium);
  if (size) {
    highlights.push(aspect ? `${size} (${aspect.split(' ')[0]})` : size);
  }

  if (auditorium.seating?.seats) {
    highlights.push(`${auditorium.seating.seats} Plätze`);
  }
  return highlights;
}

/** All film gauges playable somewhere in the given auditoriums, widest first. */
export function filmGaugesOf(auditoriums: readonly Auditorium[]): FilmGauge[] {
  const gauges = new Set(auditoriums.flatMap((a) => a.film?.gauges ?? []));
  return FILM_GAUGES.map((gauge) => gauge.id).filter((id) => gauges.has(id));
}

/** One labelled value of a data sheet. */
export interface SheetRow {
  label: string;
  value: string;
}

/** A titled block of a data sheet; empty blocks are left out. */
export interface SheetSection {
  title: string;
  rows: SheetRow[];
}

/** "1.37:1 (Academy)" → "1.37:1" */
function withoutNote(label: string): string {
  return label.split(' (')[0];
}

function row(label: string, value: string | undefined | false): SheetRow[] {
  return value ? [{ label, value }] : [];
}

function list(
  label: string,
  options: readonly FieldOption[],
  ids: readonly string[] | undefined,
): SheetRow[] {
  return row(label, optionLabels(options, ids).join(', '));
}

function single(
  label: string,
  options: readonly FieldOption[],
  id: string | undefined,
): SheetRow[] {
  return row(label, optionLabel(options, id));
}

/**
 * The technical data sheet of an auditorium, grouped like the sheets
 * repertory cinemas publish: film, digital, sound, screen, seating, access.
 */
export function auditoriumSheet(a: Auditorium): SheetSection[] {
  const film = a.film;
  const digital = a.digital;
  const sections: SheetSection[] = [
    {
      title: 'Filmprojektion',
      rows: hasFilmProjection(a)
        ? [
            ...list('Formate', FILM_GAUGES, film.gauges),
            ...row(
              'Projektoren',
              [
                film.projectorCount ? `${film.projectorCount} ×` : '',
                film.projectorModel,
              ]
                .filter(Boolean)
                .join(' '),
            ),
            ...single('Betriebsart', FILM_PROJECTION_MODES, film.mode),
            ...single('Lichtquelle', FILM_LIGHT_SOURCES, film.lightSource),
            ...row(
              'Seitenverhältnisse',
              optionLabels(ASPECT_RATIOS, film.aspectRatios)
                .map(withoutNote)
                .join(', '),
            ),
            ...list('Tonformate', FILM_SOUND_FORMATS, film.soundFormats),
            ...row('Variable Geschwindigkeit', film.variableSpeed && 'ja'),
            ...row('Nitratfilm', film.nitrate && 'zugelassen'),
          ]
        : [{ label: 'Formate', value: 'keine Filmprojektion' }],
    },
    {
      title: 'Digitalprojektion',
      rows: [
        ...(hasDigitalProjection(a)
          ? [
              ...single('Auflösung', DIGITAL_RESOLUTIONS, digital.resolution),
              ...single(
                'Lichtquelle',
                DIGITAL_LIGHT_SOURCES,
                digital.lightSource,
              ),
              ...row('Projektor', digital.projectorModel),
              ...list('3D', THREE_D_SYSTEMS, digital.threeD),
              ...row('High Frame Rate', digital.hfr && 'ja'),
            ]
          : [{ label: 'DCP', value: 'nein' }]),
        ...list('Weitere Zuspielung', OTHER_PLAYBACK, digital?.otherPlayback),
      ],
    },
    {
      title: 'Ton',
      rows: [
        ...single('Kanäle', CHANNEL_LAYOUTS, a.sound?.channels),
        ...list('Immersiv', IMMERSIVE_FORMATS, a.sound?.immersive),
        ...row('Prozessor', a.sound?.processor),
      ],
    },
    {
      title: 'Leinwand',
      rows: [
        ...row('Größe', screenSize(a)),
        ...single('Natives Format', ASPECT_RATIOS, a.screen?.nativeAspect),
        ...single('Maskierung', SCREEN_MASKING, a.screen?.masking),
        ...single('Oberfläche', SCREEN_SURFACES, a.screen?.surface),
        ...row(
          'Bauform',
          [a.screen?.curved && 'gekrümmt', a.screen?.perforated && 'perforiert']
            .filter(Boolean)
            .join(', '),
        ),
      ],
    },
    {
      title: 'Sitze',
      rows: [
        ...row(
          'Plätze',
          a.seating?.seats ? String(a.seating.seats) : undefined,
        ),
        ...row(
          'Rollstuhlplätze',
          a.seating?.wheelchairSpaces
            ? String(a.seating.wheelchairSpaces)
            : undefined,
        ),
        ...single('Anordnung', SEATING_LAYOUTS, a.seating?.layout),
        ...list('Sitzarten', SEAT_TYPES, a.seating?.seatTypes),
      ],
    },
    {
      title: 'Zugänglichkeit und Ausstattung',
      rows: [
        ...list('Zugänglichkeit', AUDITORIUM_ACCESSIBILITY, a.accessibility),
        ...list('Ausstattung', AUDITORIUM_FEATURES, a.features),
      ],
    },
  ];
  return sections.filter((section) => section.rows.length > 0);
}
