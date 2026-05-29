export type Gender = '男' | '女';

export type CalendarType = 'gregorian' | 'lunar';

export type BaziPaipanRequest = {
  gender: Gender;
  calendar: CalendarType;
  birth_date: string;
  birth_time: string;
  birthplace: string;
  use_true_solar: boolean;
};

export type GanzhiPillar = string[];

export type DayunItem = {
  age: number;
  start_year: number;
  pillar: GanzhiPillar;
};

export type BaziMingpan = {
  gender: Gender;
  four_pillars: {
    year: GanzhiPillar;
    month: GanzhiPillar;
    day: GanzhiPillar;
    hour: GanzhiPillar;
  };
  dayun: DayunItem[];
  solar_date: string;
};

export type BaziPaipanResponse = {
  mingpan?: BaziMingpan;
  error?: string;
};

