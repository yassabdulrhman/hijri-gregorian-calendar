export type CalendarConfidence = "confirmed" | "predicted";

export type CalendarSource = "aladhan";

export type CalendarType = "gregorian" | "hijri";

export type CalendarDate = {
  gregorian: {
    date: string;
    day: string;
    month: string;
    year: string;
  };
  hijri: {
    date: string;
    day: string;
    month: string;
    year: string;
  };
  confidence: CalendarConfidence;
  source: CalendarSource;
  isFuture: boolean;
};

export type CalendarMonth = {
  calendar: CalendarType;
  month: number;
  year: number;
  days: CalendarDate[];
};

export type CalendarInput = string | Date | CalendarDate;
export type CalendarMode = "confirmed" | "predicted";

export type CalendarOptions = {
  mode?: CalendarMode;
};