"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import type { Patient } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Card } from "@/app/components/ui/Card";
import { Icon } from "@/app/components/ui/Icon";

type PatientsSidebarProps = {
  patients: Patient[];
  selectedId: string;
  onSelect: (patientId: string) => void;
  className?: string;
};

export function PatientsSidebar({
  patients,
  selectedId,
  onSelect,
  className,
}: PatientsSidebarProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const filteredPatients = useMemo(() => {
    if (!searchQuery.trim()) return patients;
    const query = searchQuery.toLowerCase();
    return patients.filter((p) =>
      p.name.toLowerCase().includes(query)
    );
  }, [patients, searchQuery]);

  return (
    <Card className={cn("flex flex-col h-[1054px]", className)}>
      <div className="flex items-center justify-between gap-2 px-4 pt-4 pb-2">
        <h2 className="text-lg font-semibold">Patients</h2>
        <button
          type="button"
          onClick={() => setIsSearchOpen(!isSearchOpen)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full transition hover:bg-black/[0.04] hover:shadow-sm active:bg-black/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] cursor-pointer"
          aria-label="Search patients"
        >
          <Icon
            src="/assets/search_FILL0_wght300_GRAD0_opsz24.svg"
            alt="Search"
            size={18}
            className="opacity-70"
          />
        </button>
      </div>

      {isSearchOpen && (
        <div className="mb-3 px-4">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search patients..."
            className="w-full rounded-lg border border-black/[0.10] px-3 py-2 text-sm outline-none transition focus:border-[var(--brand)] focus:ring-2 focus:ring-[var(--brand)]/20"
            autoFocus
          />
        </div>
      )}

      <div className="flex-1 overflow-auto px-3 pb-3 [scrollbar-width:thin]">
        <ul className="space-y-1">
          {filteredPatients.length > 0 ? (
            filteredPatients.map((p) => {
              const isSelected = p.id === selectedId;
              return (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => onSelect(p.id)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left transition cursor-pointer",
                      isSelected ? "bg-[var(--brand)]/25" : "hover:bg-black/[0.03] hover:shadow-sm",
                    )}
                  >
                    <Image
                      src={p.avatarSrc}
                      alt={p.name}
                      width={38}
                      height={38}
                      className="rounded-full"
                    />

                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-semibold">{p.name}</div>
                      <div className="text-xs text-black/55">
                        {p.gender}, {p.age}
                      </div>
                    </div>

                    <Icon
                      src="/assets/more_horiz_FILL0_wght300_GRAD0_opsz24.svg"
                      alt="More"
                      size={18}
                      className="opacity-60"
                    />
                  </button>
                </li>
              );
            })
          ) : (
            <li className="px-3 py-8 text-center text-sm text-black/55">
              No patients found
            </li>
          )}
        </ul>
      </div>
    </Card>
  );
}


