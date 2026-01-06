import type { ReactNode } from "react";
import { AppHeader } from "@/app/components/dashboard/AppHeader";

type DashboardLayoutProps = {
  activeNav?: string;
  children: ReactNode;
};

export function DashboardLayout({ activeNav = "Patients", children }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      <div className="mx-auto w-full max-w-[1404px] px-[18px]">
        <div className="sticky top-0 z-50 w-full bg-[var(--background)] pt-[18px] pb-3">
          <AppHeader active={activeNav} />
        </div>

        <main className="w-full pb-10 pt-1 relative z-0">{children}</main>
      </div>
    </div>
  );
}


