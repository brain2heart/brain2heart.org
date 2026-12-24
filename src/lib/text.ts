const eventDate = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

const eventMonth = new Intl.DateTimeFormat("en-US", {
  month: "long",
  timeZone: "UTC",
});

/** Split a CMS multiline field into trimmed, non-empty lines. */
export function parseLines(value?: string | null): string[] {
  return String(value ?? "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

/** Split "value | label" lines into stat items, dropping incomplete lines. */
export function parseStats(raw?: string | null): Array<{
  value: string;
  label: string;
}> {
  return parseLines(raw)
    .map((line) => {
      const [value, ...label] = line.split("|");
      return { value: (value ?? "").trim(), label: label.join("|").trim() };
    })
    .filter((item) => item.value && item.label);
}

export function headingLines(value: string): string[] {
  return parseLines(value);
}

export function formatEventDate(value: Date): string {
  return eventDate.format(value);
}

/** UTC ISO date (YYYY-MM-DD) for date-only comparisons in markup and scripts. */
export function eventDateValue(value: Date): string {
  return value.toISOString().slice(0, 10);
}

export function formatEventDateRange(start: Date, end?: Date): string {
  if (!end || end.getTime() === start.getTime()) {
    return formatEventDate(start);
  }

  if (
    start.getUTCFullYear() === end.getUTCFullYear() &&
    start.getUTCMonth() === end.getUTCMonth()
  ) {
    return `${eventMonth.format(start)} ${start.getUTCDate()}–${end.getUTCDate()}, ${start.getUTCFullYear()}`;
  }

  return `${formatEventDate(start)} – ${formatEventDate(end)}`;
}
