import type { Patient } from "@/lib/types";
import { Card } from "@/app/components/ui/Card";

export function DiagnosticList({ patient }: { patient: Patient }) {
  return (
    <div>
      <h2 className="mb-4 text-lg font-semibold">Diagnostic List</h2>

      <div className="max-h-[280px] overflow-auto [scrollbar-width:thin]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-sm">
            <thead className="sticky top-0 bg-white z-10">
              <tr className="text-left text-xs font-semibold text-black/60">
                <th className="rounded-l-xl bg-black/[0.03] px-4 py-3">
                  Problem/Diagnosis
                </th>
                <th className="bg-black/[0.03] px-4 py-3">Description</th>
                <th className="rounded-r-xl bg-black/[0.03] px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {patient.diagnosticList.map((item, idx) => (
                <tr key={`${item.problem}-${idx}`} className="border-b border-black/[0.06]">
                  <td className="px-4 py-3 font-medium">{item.problem}</td>
                  <td className="px-4 py-3 text-black/65">{item.description}</td>
                  <td className="px-4 py-3 text-black/65">{item.status}</td>
                </tr>
              ))}
              {patient.diagnosticList.length === 0 ? (
                <tr>
                  <td className="px-4 py-8 text-center text-black/55" colSpan={3}>
                    No diagnostic items.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}


