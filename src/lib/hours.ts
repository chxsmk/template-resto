import { DAYS, type Closure, type DayHours, type SiteConfig, type TimeSlot } from "../config/types";

type Hours = NonNullable<SiteConfig["hours"]>;

/** Index 0 = lundi … 6 = dimanche. */
const WEEKDAY_EN = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function toMinutes(t: string): number {
  const [h, m] = t.split(":").map(Number);
  return (h || 0) * 60 + (m || 0);
}

/** "12:00" → "12h00", "14:30" → "14h30", "00:00" → "minuit". */
export function fmtTime(t: string): string {
  const [h, m] = t.split(":").map(Number);
  if (h === 0 && m === 0) return "minuit";
  return `${h}h${String(m).padStart(2, "0")}`;
}

export function slotsOf(day: DayHours | undefined): TimeSlot[] {
  return Array.isArray(day) ? [...day].sort((a, b) => toMinutes(a.open) - toMinutes(b.open)) : [];
}

/** Un créneau dont la fermeture est <= à l'ouverture se termine le lendemain. */
function endMinutes(s: TimeSlot): number {
  const o = toMinutes(s.open);
  const c = toMinutes(s.close);
  return c <= o ? c + 1440 : c;
}

/** "12h – 14h30 · 19h – 22h30" ou "Fermé". */
export function fmtSlots(day: DayHours | undefined): string {
  const slots = slotsOf(day);
  if (!slots.length) return "Fermé";
  return slots.map((s) => `${fmtTime(s.open)} – ${fmtTime(s.close)}`).join(" · ");
}

/** "de 12h à 14h30 et de 19h à 22h30". */
function fmtSlotsSentence(slots: TimeSlot[]): string {
  return slots.map((s) => `de ${fmtTime(s.open)} à ${fmtTime(s.close)}`).join(" et ");
}

export interface ZonedNow {
  /** 0 = lundi … 6 = dimanche */
  dayIndex: number;
  minutes: number;
  /** "AAAA-MM-JJ" */
  date: string;
}

export function zonedNow(now: Date, timeZone: string): ZonedNow {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    weekday: "short",
    hourCycle: "h23",
  }).formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return {
    dayIndex: Math.max(0, WEEKDAY_EN.indexOf(get("weekday"))),
    minutes: Number(get("hour")) * 60 + Number(get("minute")),
    date: `${get("year")}-${get("month")}-${get("day")}`,
  };
}

function addDays(date: string, n: number): string {
  const d = new Date(`${date}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

function closureOn(date: string, closures: Closure[]): Closure | undefined {
  return closures.find((c) => date >= c.from && date <= c.to);
}

function fmtDateFr(date: string): string {
  return new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", timeZone: "UTC" }).format(
    new Date(`${date}T12:00:00Z`),
  );
}

export interface OpenStatus {
  state: "open" | "closed";
  /** Ex. "Ouvert · jusqu'à 22h30" ou "Fermé · ouvre demain à 12h". */
  label: string;
  /** Ex. "Ouvert aujourd'hui de 12h à 14h30 et de 19h à 22h30". */
  today: string;
  /** Jour courant (0 = lundi). */
  dayIndex: number;
}

export function computeStatus(
  hours: Hours | undefined,
  closures: Closure[] | undefined,
  now: Date,
  timeZone = "Europe/Paris",
): OpenStatus {
  const z = zonedNow(now, timeZone);
  const cl = closures ?? [];
  const dayHours = (i: number) => slotsOf(hours?.[DAYS[((i % 7) + 7) % 7]]);

  // Fermeture exceptionnelle en cours
  const closure = closureOn(z.date, cl);
  if (closure) {
    return {
      state: "closed",
      label: `Fermé · réouverture le ${fmtDateFr(addDays(closure.to, 1))}`,
      today: "Fermeture exceptionnelle",
      dayIndex: z.dayIndex,
    };
  }

  const todaySlots = dayHours(z.dayIndex);
  const today = todaySlots.length
    ? `Ouvert aujourd'hui ${fmtSlotsSentence(todaySlots)}`
    : "Fermé aujourd'hui";

  // Ouvert sur un créneau d'aujourd'hui ?
  for (const s of todaySlots) {
    const start = toMinutes(s.open);
    if (z.minutes >= start && z.minutes < endMinutes(s)) {
      return { state: "open", label: `Ouvert · jusqu'à ${fmtTime(s.close)}`, today, dayIndex: z.dayIndex };
    }
  }
  // Ouvert sur un créneau d'hier qui se termine après minuit ?
  for (const s of dayHours(z.dayIndex - 1)) {
    if (endMinutes(s) > 1440 && z.minutes < endMinutes(s) - 1440) {
      return { state: "open", label: `Ouvert · jusqu'à ${fmtTime(s.close)}`, today, dayIndex: z.dayIndex };
    }
  }

  // Prochaine ouverture dans les 7 prochains jours (hors fermetures exceptionnelles)
  for (let offset = 0; offset <= 7; offset++) {
    const date = addDays(z.date, offset);
    if (closureOn(date, cl)) continue;
    const slots = dayHours(z.dayIndex + offset);
    const next = slots.find((s) => offset > 0 || toMinutes(s.open) > z.minutes);
    if (!next) continue;
    const when =
      offset === 0 ? "" : offset === 1 ? "demain " : `${DAYS[(z.dayIndex + offset) % 7]} `;
    return {
      state: "closed",
      label: `Fermé · ouvre ${when}à ${fmtTime(next.open)}`,
      today,
      dayIndex: z.dayIndex,
    };
  }
  return { state: "closed", label: "Fermé", today, dayIndex: z.dayIndex };
}
