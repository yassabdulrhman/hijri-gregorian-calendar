import type {
  CalendarDate,
  CalendarInput,
  CalendarMonth,
  CalendarOptions,
} from "./models";

function formatGregorianDate(date: Date): string {
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();

  return `${day}-${month}-${year}`;
}

function parseGregorianDate(date: string): Date {
  const [day, month, year] = date.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function isFutureGregorianDate(date: string): boolean {
  const inputDate = parseGregorianDate(date);
  const today = new Date();

  inputDate.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);

  return inputDate > today;
}

function getGregorianDate(input: CalendarInput): string {
  if (typeof input === "string") {
    return input;
  }

  if (input instanceof Date) {
    return formatGregorianDate(input);
  }

  return input.gregorian.date;
}

function getHijriDate(input: CalendarInput): string {
  if (typeof input === "string") {
    return input;
  }

  if (input instanceof Date) {
    throw new Error(
      "Date objects are Gregorian dates. Use toHijri(date) instead."
    );
  }

  return input.hijri.date;
}

export type HijriConfidence = "confirmed" | "predicted";


export async function toHijri(
  input: CalendarInput,
  options: CalendarOptions = {}
): Promise<CalendarDate> {
  const formattedDate = getGregorianDate(input);

  const isFuture = isFutureGregorianDate(formattedDate);

  const mode = options.mode ?? "predicted";

if (mode === "confirmed" && isFuture) {
  throw new Error(
    "Cannot provide confirmed Hijri dates for future Gregorian dates. Use mode: 'predicted' to allow estimated results."
  );
}

  const response = await fetch(
    `https://api.aladhan.com/v1/gToH/${formattedDate}`
  );

  if (!response.ok) {
    throw new Error("Failed to convert Gregorian date to Hijri date");
  }

  const json = await response.json();
  const data = json.data;

return {
  gregorian: {
    date: formattedDate,
    day: data.gregorian.day,
    month: data.gregorian.month.en,
    year: data.gregorian.year,
  },
  hijri: {
    date: data.hijri.date,
    day: data.hijri.day,
    month: data.hijri.month.en,
    year: data.hijri.year,
  },
  confidence: isFuture ? "predicted" : "confirmed",
  source: "aladhan",
  isFuture,
};
}
export async function toGregorian(
  input: CalendarInput
): Promise<CalendarDate> {
  const date = getHijriDate(input);
  const response = await fetch(`https://api.aladhan.com/v1/hToG/${date}`);

  if (!response.ok) {
    throw new Error("Failed to convert Hijri date to Gregorian date");
  }

  const json = await response.json();
  const data = json.data;
  const gregorianDate = data.gregorian.date;
const isFuture = isFutureGregorianDate(gregorianDate);

return {
  gregorian: {
    date: gregorianDate,
    day: data.gregorian.day,
    month: data.gregorian.month.en,
    year: data.gregorian.year,
  },
  hijri: {
    date,
    day: data.hijri.day,
    month: data.hijri.month.en,
    year: data.hijri.year,
  },
  confidence: isFuture ? "predicted" : "confirmed",
  source: "aladhan",
  isFuture,
};
}

export async function getGregorianMonth(
  month: number,
  year: number,
  options: CalendarOptions = {}
): Promise<CalendarMonth> {
  const response = await fetch(
    `https://api.aladhan.com/v1/gToHCalendar/${month}/${year}`
  );

  if (!response.ok) {
    throw new Error("Failed to get Gregorian month calendar");
  }

  const json = await response.json();
const days: CalendarDate[] = json.data.map((item: any) => {
  const gregorian = item.gregorian.date;
  const isFuture = isFutureGregorianDate(gregorian);
  const mode = options.mode ?? "predicted";

if (mode === "confirmed" && isFuture) {
  throw new Error(
    "Cannot provide confirmed Hijri dates for future Gregorian months. Use mode: 'predicted' to allow estimated results."
  );
}

    return {
    gregorian: {
      date: item.gregorian.date,
      day: item.gregorian.day,
      month: item.gregorian.month.en,
      year: item.gregorian.year,
    },
    hijri: {
      date: item.hijri.date,
      day: item.hijri.day,
      month: item.hijri.month.en,
      year: item.hijri.year,
    },
    confidence: isFuture ? "predicted" : "confirmed",
    source: "aladhan",
    isFuture,
  };
});
return {
  calendar: "gregorian",
  month,
  year,
  days,
};
}

export async function getHijriMonth(
  month: number,
  year: number,
   options: CalendarOptions = {}
): Promise<CalendarMonth> {
  const response = await fetch(
    `https://api.aladhan.com/v1/hToGCalendar/${month}/${year}`
  );

  if (!response.ok) {
    throw new Error("Failed to get Hijri month calendar");
  }

  const json = await response.json();
const days: CalendarDate[] = json.data.map((item: any) => {
  const gregorian = item.gregorian.date;
  const isFuture = isFutureGregorianDate(gregorian);
  const mode = options.mode ?? "predicted";

if (mode === "confirmed" && isFuture) {
  throw new Error(
    "Cannot provide confirmed Hijri dates for future Gregorian months. Use mode: 'predicted' to allow estimated results."
  );
}

  return {
    gregorian: {
      date: item.gregorian.date,
      day: item.gregorian.day,
      month: item.gregorian.month.en,
      year: item.gregorian.year,
    },
    hijri: {
      date: item.hijri.date,
      day: item.hijri.day,
      month: item.hijri.month.en,
      year: item.hijri.year,
    },
    confidence: isFuture ? "predicted" : "confirmed",
    source: "aladhan",
    isFuture,
  };
});

 return {
  calendar: "gregorian",
  month,
  year,
  days,
};
}