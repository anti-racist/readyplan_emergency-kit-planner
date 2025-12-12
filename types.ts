export enum Country {
  US = 'United States',
  CA = 'Canada',
  OTHER = 'Other'
}

export enum Language {
  EN = 'English',
  ES = 'Español',
  ZH_CN = '简体中文',
  ZH_TW = '繁體中文',
  KO = '한국어',
  JA = '日本語',
  TL = 'Tagalog',
  VI = 'Tiếng Việt',
  FR = 'Français'
}

export enum HousingType {
  APARTMENT = 'Apartment/Condo',
  HOUSE = 'Single-family Home',
  RURAL = 'Rural Property',
  OTHER = 'Other'
}

export enum TransportationMode {
  VEHICLE = 'Personal Vehicle (Car/Truck)',
  PUBLIC = 'Public Transit / Walking / Bike'
}

export enum Duration {
  DAYS_3 = '72 Hours',
  DAYS_5 = '5 Days',
  DAYS_7 = '7 Days'
}

export interface UserFormData {
  country: Country;
  language: Language;
  zipCode: string;
  housingType: HousingType;
  transportation: TransportationMode;
  hazards: string[];
  householdMembers: {
    adults: number;
    children: number;
    seniors: number;
  };
  disabilities: string[];
  hasPets: boolean;
  petDetails: string;
  duration: Duration;
  storageConstraint: string;
}

export interface PlanData {
  // We allow the AI to generate localized titles for sections
  titles: {
    coreKit: string;
    accessibility: string;
    pets: string;
    notes: string;
    planTitle: string;
  };
  coreKit: string[];
  accessibilityEssentials: string[];
  petEssentials: string[];
  planNotes: string[];
}