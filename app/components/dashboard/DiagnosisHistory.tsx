import React from "react";
import type { Patient } from "@/lib/types";
import { Card } from "@/app/components/ui/Card";
import { Icon } from "@/app/components/ui/Icon";
import { BloodPressureChart } from "@/app/components/dashboard/BloodPressureChart";
import { VitalCard } from "@/app/components/dashboard/VitalCard";
import { DiagnosticList } from "@/app/components/dashboard/DiagnosticList";

function trendLabel(trend: Patient["heartRateTrend"]) {
  if (trend === "Higher than Average") return "Higher than Average";
  if (trend === "Lower than Average") return "Lower than Average";
  return "Normal";
}

function trendIcon(level: "Lower than Average" | "Higher than Average" | "Normal") {
  if (level === "Higher than Average") return "/assets/ArrowUp.svg";
  if (level === "Lower than Average") return "/assets/ArrowDown.svg";
  return null;
}

export function DiagnosisHistory({ patient }: { patient: Patient }) {
  const [selectedMonths, setSelectedMonths] = React.useState<number>(6);
  const [isDropdownOpen, setIsDropdownOpen] = React.useState(false);

  // Filter diagnosis history based on selected months
  const filteredHistory = React.useMemo(() => {
    if (!patient.diagnosisHistory.length) return [];
    
    // Get the last data point date and calculate the cutoff date
    const sortedHistory = [...patient.diagnosisHistory].sort((a, b) => {
      const dateA = new Date(a.label);
      const dateB = new Date(b.label);
      return dateA.getTime() - dateB.getTime();
    });
    
    const lastDate = new Date(sortedHistory[sortedHistory.length - 1].label);
    const cutoffDate = new Date(lastDate);
    cutoffDate.setMonth(cutoffDate.getMonth() - selectedMonths);
    
    return sortedHistory.filter(point => {
      const pointDate = new Date(point.label);
      return pointDate >= cutoffDate;
    });
  }, [patient.diagnosisHistory, selectedMonths]);

  // Get the last point from filtered data
  const lastPoint = filteredHistory.at(-1);
  const systolicLabel = lastPoint?.systolicLevel ?? "Higher than Average";
  const diastolicLabel = lastPoint?.diastolicLevel ?? "Lower than Average";
  const systolicIcon = trendIcon(systolicLabel);
  const diastolicIcon = trendIcon(diastolicLabel);

  return (
    <div className="space-y-4">
      <Card className="p-4">
        <h2 className="mb-4 text-lg font-semibold">Diagnosis History</h2>

        <div className="rounded-2xl bg-[#F3F0FF] p-4">
          <div className="grid gap-4 lg:gap-6 lg:grid-cols-[1fr_208px] lg:items-start">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div className="text-base font-bold">Blood Pressure</div>
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-black/85 ring-1 ring-black/[0.08] hover:bg-gray-50 hover:ring-black/[0.12] cursor-pointer transition-all focus:outline-none focus:ring-2 focus:ring-[var(--brand)] focus:ring-offset-1"
                  >
                    Last {selectedMonths} {selectedMonths === 1 ? 'month' : 'months'}
                    <Icon
                      src="/assets/expand_more_FILL0_wght300_GRAD0_opsz24.svg"
                      alt=""
                      size={16}
                      className={`opacity-60 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`}
                    />
                  </button>

                  {isDropdownOpen && (
                    <>
                      <div 
                        className="fixed inset-0 z-10" 
                        onClick={() => setIsDropdownOpen(false)}
                      />
                      <div className="absolute right-0 top-full mt-2 z-20 min-w-[180px] rounded-xl bg-white py-2 shadow-lg ring-1 ring-black/[0.08]">
                        {[
                          { value: 1, label: 'Last 1 month' },
                          { value: 3, label: 'Last 3 months' },
                          { value: 6, label: 'Last 6 months' },
                          { value: 12, label: 'Last 12 months' },
                        ].map((option) => (
                          <button
                            key={option.value}
                            type="button"
                            onClick={() => {
                              setSelectedMonths(option.value);
                              setIsDropdownOpen(false);
                            }}
                            className={`w-full px-4 py-2.5 text-left text-sm transition ${
                              selectedMonths === option.value
                                ? 'bg-[var(--brand)]/10 text-[var(--brand)] font-semibold'
                                : 'text-black/80 hover:bg-gray-50'
                            }`}
                          >
                            {option.label}
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>
              <div className="h-[220px] sm:h-[240px]">
                <BloodPressureChart points={filteredHistory} />
              </div>
            </div>

            <div className="flex flex-col justify-center pt-2 lg:border-l lg:border-black/[0.10] lg:pl-6">
              <div className="space-y-6">
                <div>
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="h-3.5 w-3.5 rounded-full bg-[#E76FB7]" />
                    <span className="text-sm font-bold text-black/80">Systolic</span>
                  </div>
                  <div className="text-2xl font-semibold leading-none tracking-tight mb-2">
                    {lastPoint?.systolic ?? "—"}
                  </div>
                  <div className="flex items-center gap-1.5 text-sm font-medium text-black/60">
                    {systolicIcon ? <Icon src={systolicIcon} alt="" size={10} /> : null}
                    <span>{systolicLabel}</span>
                  </div>
                </div>

                <div className="h-[1px] bg-black/[0.12]" />

                <div>
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="h-3.5 w-3.5 rounded-full bg-[#7A6AF2]" />
                    <span className="text-sm font-bold text-black/80">Diastolic</span>
                  </div>
                  <div className="text-2xl font-semibold leading-none tracking-tight mb-2">
                    {lastPoint?.diastolic ?? "—"}
                  </div>
                  <div className="flex items-center gap-1.5 text-sm font-medium text-black/60">
                    {diastolicIcon ? <Icon src={diastolicIcon} alt="" size={10} /> : null}
                    <span>{diastolicLabel}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <VitalCard
            title="Respiratory Rate"
            value={`${patient.respiratoryRateBpm} bpm`}
            helper="Normal"
            iconSrc="/assets/respiratory rate.svg"
            tint="blue"
          />
          <VitalCard
            title="Temperature"
            value={`${patient.temperatureF}°F`}
            helper="Normal"
            iconSrc="/assets/temperature.svg"
            tint="peach"
          />
          <VitalCard
            title="Heart Rate"
            value={`${patient.heartRateBpm} bpm`}
            helper={trendLabel(patient.heartRateTrend)}
            iconSrc="/assets/HeartBPM.svg"
            tint="pink"
          />
        </div>
      </Card>

      <Card className="p-4">
        <DiagnosticList patient={patient} />
      </Card>
    </div>
  );
}


