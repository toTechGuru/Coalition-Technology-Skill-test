import type { Patient } from "@/lib/types";
import { Card } from "@/app/components/ui/Card";
import { Icon } from "@/app/components/ui/Icon";

export function LabResults({ patient }: { patient: Patient }) {
  return (
    <Card className="p-4">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">Lab Results</h2>
      </div>

      <div className="mt-3 max-h-[280px] overflow-auto pr-1 [scrollbar-width:thin]">
        <ul className="space-y-1">
          {patient.labResults.map((label) => (
            <li key={label}>
              <button
                type="button"
                className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left text-sm hover:bg-black/[0.03] hover:shadow-sm cursor-pointer transition"
              >
                <span className="truncate">{label}</span>
                <Icon
                  src="/assets/download_FILL0_wght300_GRAD0_opsz24%20(1).svg"
                  alt="Download"
                  size={18}
                  className="opacity-70"
                />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}


