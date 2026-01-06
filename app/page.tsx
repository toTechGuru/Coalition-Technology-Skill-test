"use client";

import { useEffect, useMemo, useState } from "react";
import type { Patient } from "@/lib/types";
import { DashboardLayout } from "@/app/components/dashboard/DashboardLayout";
import { PatientsSidebar } from "@/app/components/dashboard/PatientsSidebar";
import { DiagnosisHistory } from "@/app/components/dashboard/DiagnosisHistory";
import { DiagnosticList } from "@/app/components/dashboard/DiagnosticList";
import { ProfileDetail } from "@/app/components/dashboard/ProfileDetail";
import { LabResults } from "@/app/components/dashboard/LabResults";

function DashboardLoading() {
  return (
    <DashboardLayout activeNav="Patients">
      {/* Top loading indicator */}
      <div className="mb-4 overflow-hidden rounded-full bg-black/[0.06]">
        <div className="h-1 w-1/2 animate-pulse rounded-full bg-[var(--brand)]" />
      </div>

      {/* Skeleton layout (matches the dashboard structure) */}
      <div className="w-full grid gap-4 lg:grid-cols-[367px_1fr] xl:grid-cols-[367px_1fr_367px] xl:items-start">
        {/* Sidebar skeleton */}
        <div className="rounded-2xl bg-white p-3 ring-1 ring-black/[0.05]">
          <div className="flex items-center justify-between px-1 pb-3">
            <div className="h-5 w-24 rounded bg-black/[0.06]" />
            <div className="h-9 w-9 rounded-full bg-black/[0.06]" />
          </div>
          <div className="space-y-2">
            {Array.from({ length: 9 }).map((_, i) => (
              <div key={i} className="flex items-center gap-3 rounded-xl px-2 py-2">
                <div className="h-[38px] w-[38px] rounded-full bg-black/[0.06]" />
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="h-4 w-40 max-w-[80%] rounded bg-black/[0.06]" />
                  <div className="h-3 w-24 rounded bg-black/[0.05]" />
                </div>
                <div className="h-4 w-4 rounded bg-black/[0.05]" />
              </div>
            ))}
          </div>
        </div>

        {/* Main skeleton */}
        <div className="space-y-4">
          <div className="rounded-2xl bg-white p-4 ring-1 ring-black/[0.05]">
            <div className="h-5 w-40 rounded bg-black/[0.06]" />
            <div className="mt-4 rounded-2xl bg-black/[0.03] p-4">
              <div className="flex items-center justify-between">
                <div className="h-4 w-28 rounded bg-black/[0.06]" />
                <div className="h-7 w-28 rounded-full bg-black/[0.06]" />
              </div>
              <div className="mt-4 h-[240px] rounded-2xl bg-black/[0.05]" />
            </div>
          </div>

          <div className="rounded-2xl bg-white p-4 ring-1 ring-black/[0.05]">
            <div className="h-5 w-40 rounded bg-black/[0.06]" />
            <div className="mt-3 h-40 rounded-2xl bg-black/[0.04]" />
          </div>
        </div>

        {/* Right rail skeleton */}
        <div className="space-y-4">
          <div className="rounded-2xl bg-white p-4 ring-1 ring-black/[0.05]">
            <div className="mx-auto h-28 w-28 rounded-full bg-black/[0.06]" />
            <div className="mx-auto mt-3 h-5 w-40 rounded bg-black/[0.06]" />
            <div className="mt-5 space-y-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full bg-black/[0.06]" />
                  <div className="flex-1 space-y-1">
                    <div className="h-3 w-24 rounded bg-black/[0.05]" />
                    <div className="h-4 w-40 rounded bg-black/[0.06]" />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 h-11 w-full rounded-full bg-black/[0.06]" />
          </div>

          <div className="rounded-2xl bg-white p-4 ring-1 ring-black/[0.05]">
            <div className="h-5 w-28 rounded bg-black/[0.06]" />
            <div className="mt-4 space-y-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex items-center justify-between rounded-xl px-3 py-2">
                  <div className="h-4 w-32 rounded bg-black/[0.06]" />
                  <div className="h-4 w-4 rounded bg-black/[0.05]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default function Home() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [selectedId, setSelectedId] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setIsLoading(true);
      setError(null);
      try {
        const res = await fetch("/api/patients", { cache: "no-store" });
        if (!res.ok) throw new Error(`Request failed: ${res.status}`);
        const json = (await res.json()) as { patients: Patient[] };
        if (cancelled) return;
        setPatients(json.patients ?? []);
        setSelectedId((json.patients?.[3]?.id ?? json.patients?.[0]?.id ?? "") as string);
      } catch (e) {
        if (cancelled) return;
        setError(e instanceof Error ? e.message : "Failed to load patients");
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  const selectedPatient = useMemo(() => {
    return patients.find((p) => p.id === selectedId) ?? patients[0];
  }, [selectedId]);

  if (isLoading) {
    return <DashboardLoading />;
  }

  if (error) {
    return (
      <DashboardLayout activeNav="Patients">
        <div className="rounded-2xl bg-white p-6 ring-1 ring-black/[0.05]">
          <div className="text-sm font-semibold">Couldn’t load patients</div>
          <div className="mt-2 text-sm text-black/55">{error}</div>
          <button
            type="button"
            className="mt-4 inline-flex rounded-full bg-[var(--brand)] px-4 py-2 text-sm font-semibold text-[var(--brand-foreground)]"
            onClick={() => window.location.reload()}
          >
            Retry
          </button>
        </div>
      </DashboardLayout>
    );
  }

  if (!selectedPatient) {
    return (
      <DashboardLayout activeNav="Patients">
        <div className="rounded-2xl bg-white p-6 ring-1 ring-black/[0.05]">
          <div className="text-sm font-semibold">No patients found</div>
          <div className="mt-2 text-sm text-black/55">The API returned an empty list.</div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout activeNav="Patients">
      <div className="w-full grid gap-4 lg:grid-cols-[367px_1fr] xl:grid-cols-[367px_1fr_367px] xl:items-start">
        {/* Sidebar */}
        <PatientsSidebar
          className="lg:sticky lg:top-[104px] lg:self-start"
          patients={patients}
          selectedId={selectedPatient.id}
          onSelect={setSelectedId}
        />

        {/* Main content */}
        <DiagnosisHistory patient={selectedPatient} />

        {/* Right rail */}
        <div className="space-y-4 xl:sticky xl:top-[104px] xl:self-start">
          <ProfileDetail patient={selectedPatient} />
          <LabResults patient={selectedPatient} />
        </div>
      </div>
    </DashboardLayout>
  );
}
