export type OrmRiskTier = 'low' | 'med' | 'high' | 'extreme';

export interface OrmRowConfig {
  id: string;
  label: string;
  low?: number;
  med?: number;
  high?: number;
  extreme?: boolean; // TGEN CA
  autoCalculated?: boolean;
}

export interface OrmCategoryConfig {
  id: string;
  title: string;
  rows: OrmRowConfig[];
}

export interface SpecialFactorConfig {
  id: string;
  label: string;
  coa?: string;
  doa?: string;
  tgen?: string;
}

// Mission Folder OP261001 - 12 de outubro de 2026 ORM Matrix
export const ormMatrixCategories: OrmCategoryConfig[] = [
  {
    id: 'environmental',
    title: 'Environmental Factors',
    rows: [
      {
        id: 'xwind',
        label: 'Xwind: ≥ 5kts / ≥ 7kts / ≥ 9 kts / ≥ aircraft limits',
        low: 3,
        med: 4,
        high: 5,
        extreme: true
      },
      {
        id: 'iat',
        label: 'IAT: ≤ 10º or ≥ 35º / ≤ or ≥ aircraft limits',
        high: 5,
        extreme: true
      },
      {
        id: 'its',
        label: 'ITS: C / D',
        low: 3,
        high: 5,
        autoCalculated: true
      },
      {
        id: 'rain_prob',
        label: 'Rain Prob: ≥ 0.2 mm / ≥ 0.4 mm / ≥ 0.6 mm',
        low: 3,
        med: 4,
        high: 5
      },
      {
        id: 'rwy_cond',
        label: 'RWY Damp / Wet / Flooded',
        med: 4,
        high: 6,
        extreme: true
      },
      {
        id: 'enroute',
        label: 'EnRoute: Temp ≤ 10º and/or Wind ≥ 25kts and/or Turbulence (each 3 points)',
        low: 3,
        med: 6,
        high: 9
      },
      {
        id: 'pop_density',
        label: 'Enroute Population Density: Low (≥ 0, ≤300hab/km2) / High (≥300)',
        low: 3,
        high: 5
      }
    ]
  },
  {
    id: 'mission_profile',
    title: 'Mission Profile',
    rows: [
      {
        id: 'mission_type',
        label: 'ISR or TRU/M / TRQ/I / MNT or Accept',
        low: 3,
        med: 4,
        high: 5
      },
      {
        id: 'mission_extras',
        label: 'Strange Airfield and/or Handover and/or Night Flight (each 2 points)',
        low: 2,
        med: 4,
        high: 6
      }
    ]
  },
  {
    id: 'material',
    title: 'Material Factors',
    rows: [
      {
        id: 'rwy_length',
        label: 'RWY Length: ≤ 400m / ≤ 350m / 300m / ≤ aircraft limit',
        low: 3,
        med: 5,
        high: 6,
        extreme: true
      },
      {
        id: 'rwy_width',
        label: 'RWY Width: ≤ 15m / ≤ 12,5m / 10m / ≤ aircraft limit',
        low: 3,
        med: 5,
        high: 6,
        extreme: true
      },
      {
        id: 'fod',
        label: 'FOD',
        high: 5
      },
      {
        id: 'no_backup',
        label: 'No Backup Control System (including RC)',
        extreme: true
      }
    ]
  },
  {
    id: 'human',
    title: 'Human Factors',
    rows: [
      {
        id: 'showtime',
        label: 'Showtime: Out Service Hours Week / Weekend Daytime / Weekend Nighttime',
        low: 3,
        med: 4,
        high: 5
      },
      {
        id: 'personal_problems',
        label: 'Personal Problems: 1 / 2 / 2+ Crew Members',
        low: 3,
        med: 4,
        high: 5
      },
      {
        id: 'plan_eet_det',
        label: 'Plan Change and/or EET +5Hrs and/or Detached: ≥ 5 (each 2 points)',
        low: 2,
        med: 4,
        high: 6
      },
      {
        id: 'unexperienced',
        label: 'Unexperienced: PRI / PRI+OS / PRE',
        low: 3,
        med: 4,
        high: 6
      },
      {
        id: 'no_fly',
        label: 'No Fly: >30PRI / >10PRE',
        med: 4,
        high: 5
      },
      {
        id: 'event',
        label: 'Event: 2nd / 3rd / 3rd or more',
        low: 3,
        med: 4,
        high: 5
      }
    ]
  }
];

export const specialFactorsConfig: SpecialFactorConfig[] = [
  {
    id: 'sf_crew_rest',
    label: 'Crew Rest Reduction from 12H',
    doa: 'Up to 10H',
    tgen: 'Up to 8H'
  },
  {
    id: 'sf_increment',
    label: 'Special Increment Reduction (cf. RFA 500-2 § 403 b. e c.)',
    tgen: 'TGEN CA'
  },
  {
    id: 'sf_max_flight_time',
    label: 'Waiver to exceed maximum flying time (cf. RFA 500-2 § 404)',
    coa: 'Up to 10%',
    doa: 'Up to 20%',
    tgen: 'Over 20%'
  },
  {
    id: 'sf_time_reduction',
    label: 'Time reduction implementation (cf. RFA 500-2 § 406)',
    coa: 'Up to 10%',
    doa: 'Up to 20%',
    tgen: 'Over 20%'
  }
];

// ITS lookup table
// Keys: Temp. Values: Dict of Humidities and their (Value, Zone)
export const itsTable: {
  [temp: number]: {
    [humidity: number]: { value: number; zone: 'NORMAL' | 'CAUTION' | 'DANGER' };
  };
} = {
  21: {
    10: { value: 57, zone: 'NORMAL' },
    20: { value: 70, zone: 'NORMAL' },
    30: { value: 72, zone: 'NORMAL' },
    40: { value: 74, zone: 'NORMAL' },
    50: { value: 76, zone: 'NORMAL' },
    60: { value: 78, zone: 'NORMAL' },
    70: { value: 81, zone: 'NORMAL' },
    80: { value: 83, zone: 'NORMAL' }
  },
  24: {
    10: { value: 71, zone: 'NORMAL' },
    20: { value: 74, zone: 'NORMAL' },
    30: { value: 77, zone: 'NORMAL' },
    40: { value: 79, zone: 'NORMAL' },
    50: { value: 82, zone: 'NORMAL' },
    60: { value: 84, zone: 'NORMAL' },
    70: { value: 86, zone: 'NORMAL' },
    80: { value: 88, zone: 'NORMAL' }
  },
  27: {
    10: { value: 75, zone: 'NORMAL' },
    20: { value: 79, zone: 'NORMAL' },
    30: { value: 81, zone: 'NORMAL' },
    40: { value: 84, zone: 'NORMAL' },
    50: { value: 87, zone: 'NORMAL' },
    60: { value: 89, zone: 'NORMAL' },
    70: { value: 92, zone: 'CAUTION' },
    80: { value: 94, zone: 'CAUTION' }
  },
  30: {
    10: { value: 79, zone: 'NORMAL' },
    20: { value: 83, zone: 'NORMAL' },
    30: { value: 86, zone: 'NORMAL' },
    40: { value: 89, zone: 'NORMAL' },
    50: { value: 92, zone: 'CAUTION' },
    60: { value: 95, zone: 'CAUTION' },
    70: { value: 97, zone: 'CAUTION' },
    80: { value: 99, zone: 'CAUTION' }
  },
  33: {
    10: { value: 83, zone: 'NORMAL' },
    20: { value: 87, zone: 'NORMAL' },
    30: { value: 91, zone: 'NORMAL' },
    40: { value: 94, zone: 'CAUTION' },
    50: { value: 97, zone: 'CAUTION' },
    60: { value: 100, zone: 'CAUTION' },
    70: { value: 103, zone: 'DANGER' },
    80: { value: 105, zone: 'DANGER' }
  },
  35: {
    10: { value: 87, zone: 'NORMAL' },
    20: { value: 92, zone: 'CAUTION' },
    30: { value: 96, zone: 'CAUTION' },
    40: { value: 99, zone: 'CAUTION' },
    50: { value: 102, zone: 'DANGER' },
    60: { value: 105, zone: 'DANGER' },
    70: { value: 108, zone: 'DANGER' },
    80: { value: 111, zone: 'DANGER' }
  },
  38: {
    10: { value: 91, zone: 'CAUTION' },
    20: { value: 96, zone: 'CAUTION' },
    30: { value: 100, zone: 'CAUTION' },
    40: { value: 104, zone: 'DANGER' },
    50: { value: 108, zone: 'DANGER' },
    60: { value: 111, zone: 'DANGER' },
    70: { value: 114, zone: 'DANGER' },
    80: { value: 117, zone: 'DANGER' }
  },
  40: {
    10: { value: 95, zone: 'CAUTION' },
    20: { value: 100, zone: 'CAUTION' },
    30: { value: 105, zone: 'DANGER' },
    40: { value: 109, zone: 'DANGER' },
    50: { value: 113, zone: 'DANGER' },
    60: { value: 116, zone: 'DANGER' },
    70: { value: 120, zone: 'DANGER' },
    80: { value: 122, zone: 'DANGER' }
  },
  43: {
    10: { value: 99, zone: 'CAUTION' },
    20: { value: 105, zone: 'DANGER' },
    30: { value: 110, zone: 'DANGER' },
    40: { value: 114, zone: 'DANGER' },
    50: { value: 118, zone: 'DANGER' },
    60: { value: 122, zone: 'DANGER' },
    70: { value: 125, zone: 'DANGER' },
    80: { value: 128, zone: 'DANGER' }
  },
  46: {
    10: { value: 103, zone: 'DANGER' },
    20: { value: 109, zone: 'DANGER' },
    30: { value: 115, zone: 'DANGER' },
    40: { value: 119, zone: 'DANGER' },
    50: { value: 124, zone: 'DANGER' },
    60: { value: 127, zone: 'DANGER' },
    70: { value: 130, zone: 'DANGER' },
    80: { value: 134, zone: 'DANGER' }
  },
  49: {
    10: { value: 107, zone: 'DANGER' },
    20: { value: 114, zone: 'DANGER' },
    30: { value: 119, zone: 'DANGER' },
    40: { value: 124, zone: 'DANGER' },
    50: { value: 129, zone: 'DANGER' },
    60: { value: 133, zone: 'DANGER' },
    70: { value: 136, zone: 'DANGER' },
    80: { value: 140, zone: 'DANGER' }
  }
};

export const getClosestValue = (arr: number[], val: number): number => {
  return arr.reduce((prev, curr) => {
    return Math.abs(curr - val) < Math.abs(prev - val) ? curr : prev;
  });
};

export const calculateIts = (temp: number | '', humidity: number | ''): { value: number | null, zone: 'NORMAL' | 'CAUTION' | 'DANGER' | null } => {
  if (temp === '' || humidity === '' || isNaN(Number(temp)) || isNaN(Number(humidity))) {
    return { value: null, zone: null };
  }
  const temps = Object.keys(itsTable).map(Number);
  const humidities = [10, 20, 30, 40, 50, 60, 70, 80];

  const closestTemp = getClosestValue(temps, Number(temp));
  const closestHumidity = getClosestValue(humidities, Number(humidity));

  const row = itsTable[closestTemp];
  if (row && row[closestHumidity]) {
    return row[closestHumidity];
  }
  return { value: null, zone: null };
};

export type ApprovalRank = 0 | 1 | 2 | 3 | 4 | 5;

const APPROVAL_LEVELS: { rank: ApprovalRank; range: string; level: string; color: string; bg: string }[] = [
  { rank: 0, range: '0-39', level: 'PIC/FL/SOF', color: '#2e7d32', bg: '#e8f5e9' },
  { rank: 1, range: '40-50', level: 'Sqn Commander', color: '#f57f17', bg: '#fffde7' },
  { rank: 2, range: '51-60', level: 'OG Commander', color: '#ef6c00', bg: '#fff3e0' },
  { rank: 3, range: '61-70', level: 'AOC Chief (cCOA)', color: '#d84315', bg: '#fbe9e7' },
  { rank: 4, range: '71-85', level: 'AOC Director (DOA)', color: '#c62828', bg: '#ffebee' },
  { rank: 5, range: '86-100 / Extreme', level: 'Air Commander (TGEN CA)', color: '#b71c1c', bg: '#ffcdd2' }
];

export const getApprovalLevel = (
  score: number,
  hasExtreme: boolean = false,
  minSpecialRank: ApprovalRank = 0
): { rank: ApprovalRank; level: string; color: string; bg: string } => {
  let scoreRank: ApprovalRank = 0;
  if (hasExtreme || score >= 86) scoreRank = 5;
  else if (score >= 71) scoreRank = 4;
  else if (score >= 61) scoreRank = 3;
  else if (score >= 51) scoreRank = 2;
  else if (score >= 40) scoreRank = 1;
  else scoreRank = 0;

  const finalRank = Math.max(scoreRank, minSpecialRank) as ApprovalRank;
  return APPROVAL_LEVELS[finalRank];
};
