import type { DiagnosisPoint, DiagnosticItem, Patient } from "@/lib/types";

type CoalitionLevel = "Lower than Average" | "Higher than Average" | "Normal" | string;

type CoalitionDiagnosisHistoryItem = {
  month: string;
  year: number;
  blood_pressure: {
    systolic: { value: number; levels: CoalitionLevel };
    diastolic: { value: number; levels: CoalitionLevel };
  };
  heart_rate: { value: number; levels: CoalitionLevel };
  respiratory_rate: { value: number; levels: CoalitionLevel };
  temperature: { value: number; levels: CoalitionLevel };
};

type CoalitionDiagnosticItem = {
  name: string;
  description: string;
  status: string;
};

export type CoalitionPatient = {
  name: string;
  gender: "Male" | "Female";
  age: number;
  profile_picture: string;
  date_of_birth: string;
  phone_number: string;
  emergency_contact: string;
  insurance_type: string;
  diagnosis_history: CoalitionDiagnosisHistoryItem[];
  diagnostic_list: CoalitionDiagnosticItem[];
  lab_results: string[];
};

function safeTitleMonth(month: string) {
  const trimmed = (month ?? "").trim();
  if (!trimmed) return "—";
  const short = trimmed.slice(0, 3).toLowerCase();
  return short.charAt(0).toUpperCase() + short.slice(1);
}

function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function formatDateLong(input: string) {
  const d = new Date(input);
  if (Number.isNaN(d.getTime())) return input;
  return new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric" }).format(d);
}

function coerceTrend(level: CoalitionLevel): Patient["heartRateTrend"] {
  if (level === "Higher than Average" || level === "Lower than Average" || level === "Normal") return level;
  return "Normal";
}

function coerceStatus(status: string): DiagnosticItem["status"] {
  if (status === "Under Observation" || status === "Cured" || status === "Inactive") return status;
  return "Under Observation";
}

export function normalizeCoalitionPatient(p: CoalitionPatient): Patient {
  const history = Array.isArray(p.diagnosis_history) ? p.diagnosis_history : [];
  const last = history.at(-1);
  const last6 = history.slice(Math.max(0, history.length - 6));

  const diagnosisHistory: DiagnosisPoint[] = last6.map((h) => ({
    label: `${safeTitleMonth(h.month)}, ${h.year}`,
    systolic: h.blood_pressure?.systolic?.value ?? 0,
    diastolic: h.blood_pressure?.diastolic?.value ?? 0,
    systolicLevel: coerceTrend(h.blood_pressure?.systolic?.levels),
    diastolicLevel: coerceTrend(h.blood_pressure?.diastolic?.levels),
  }));

  return {
    id: slugify(p.name),
    name: p.name,
    gender: p.gender,
    age: p.age,
    avatarSrc: p.profile_picture,

    dateOfBirth: formatDateLong(p.date_of_birth),
    contactInfo: p.phone_number,
    emergencyContacts: p.emergency_contact,
    insuranceProvider: p.insurance_type,

    diagnosisHistory,
    respiratoryRateBpm: last?.respiratory_rate?.value ?? 0,
    temperatureF: last?.temperature?.value ?? 0,
    heartRateBpm: last?.heart_rate?.value ?? 0,
    heartRateTrend: coerceTrend(last?.heart_rate?.levels),

    diagnosticList: (p.diagnostic_list ?? []).map((d) => ({
      problem: d.name,
      description: d.description,
      status: coerceStatus(d.status),
    })),
    labResults: p.lab_results ?? [],
  };
}


