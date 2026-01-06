export type Sex = "Male" | "Female";

export type DiagnosisPoint = {
  label: string; // e.g. "Oct, 2023"
  systolic: number;
  diastolic: number;
  systolicLevel?: "Lower than Average" | "Higher than Average" | "Normal";
  diastolicLevel?: "Lower than Average" | "Higher than Average" | "Normal";
};

export type DiagnosticItem = {
  problem: string;
  description: string;
  status: "Under Observation" | "Cured" | "Inactive";
};

export type Patient = {
  id: string;
  name: string;
  gender: Sex;
  age: number;
  avatarSrc: string;

  dateOfBirth: string;
  contactInfo: string;
  emergencyContacts: string;
  insuranceProvider: string;

  diagnosisHistory: DiagnosisPoint[];
  respiratoryRateBpm: number;
  temperatureF: number;
  heartRateBpm: number;
  heartRateTrend: "Lower than Average" | "Higher than Average" | "Normal";

  diagnosticList: DiagnosticItem[];
  labResults: string[];
};


