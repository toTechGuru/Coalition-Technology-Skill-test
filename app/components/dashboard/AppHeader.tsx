"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import { Icon } from "@/app/components/ui/Icon";
import { IconButton } from "@/app/components/ui/IconButton";

type NavItem = {
  label: string;
  iconSrc: string;
};

const NAV: NavItem[] = [
  { label: "Overview", iconSrc: "/assets/home_FILL0_wght300_GRAD0_opsz24.svg" },
  { label: "Patients", iconSrc: "/assets/group_FILL0_wght300_GRAD0_opsz24.svg" },
  {
    label: "Schedule",
    iconSrc: "/assets/calendar_today_FILL0_wght300_GRAD0_opsz24.svg",
  },
  { label: "Message", iconSrc: "/assets/chat_bubble_FILL0_wght300_GRAD0_opsz24.svg" },
  {
    label: "Transactions",
    iconSrc: "/assets/credit_card_FILL0_wght300_GRAD0_opsz24.svg",
  },
];

export function AppHeader({ active = "Patients" }: { active?: string }) {
  return (
    <header className="w-full rounded-[70px] bg-white shadow-sm ring-1 ring-black/[0.05]">
      <div className="flex w-full items-center justify-between px-5 py-3">
        <div className="flex items-center gap-2 pr-2 xl:pr-0">
          <Image
            src="/assets/TestLogo.svg"
            alt="Tech.Care"
            width={120}
            height={28}
            priority
          />
        </div>

        <nav className="hidden flex-1 items-center justify-center gap-2 md:flex">
          {NAV.map((item) => {
            const isActive = item.label === active;
            return (
              <a
                key={item.label}
                href="#"
                className={cn(
                  "flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition cursor-pointer",
                  isActive
                    ? "bg-[var(--brand)] text-[var(--brand-foreground)]"
                    : "text-[var(--foreground)] hover:bg-black/[0.04] hover:shadow-sm",
                )}
                aria-current={isActive ? "page" : undefined}
              >
                <Icon src={item.iconSrc} alt="" size={18} className="opacity-80" />
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 xl:justify-self-end">
          <div className="hidden items-center gap-2 rounded-full bg-white px-3 py-2 md:flex">
            <Image
              src="/assets/pexels-photo-1222271.png"
              alt="Doctor profile"
              width={32}
              height={32}
              className="rounded-full"
              priority
            />
            <div className="leading-tight">
              <div className="text-xs font-semibold">Dr. Jose Simmons</div>
              <div className="text-[11px] text-black/55">General Practitioner</div>
            </div>
          </div>

          <button
            type="button"
            aria-label="Settings"
            className="inline-flex h-[42px] w-[20px] items-center justify-center  cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
          >
            <Icon
              src="/assets/settings_FILL0_wght300_GRAD0_opsz24.svg"
              alt="Settings"
              size={20}
              className="opacity-80"
            />
          </button>

          <button
            type="button"
            aria-label="More options"
            className="inline-flex h-[42px] w-[10px] items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
          >
            <Icon
              src="/assets/more_vert_FILL0_wght300_GRAD0_opsz24.svg"
              alt="More"
              size={3}
              // className="opacity-80"
            />
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      <div className="mt-2 border-t border-black/[0.06] pt-2 md:hidden">
        <div className="flex items-center justify-between gap-2">
          {NAV.map((item) => {
            const isActive = item.label === active;
            return (
              <a
                key={item.label}
                href="#"
                className={cn(
                  "flex flex-1 flex-col items-center justify-center gap-1 rounded-xl px-2 py-2 text-[11px] font-medium cursor-pointer transition",
                  isActive ? "bg-[var(--brand)]" : "hover:bg-black/[0.04] hover:shadow-sm",
                )}
                aria-current={isActive ? "page" : undefined}
              >
                <Icon src={item.iconSrc} alt="" size={18} className="opacity-80" />
                <span className="truncate">{item.label}</span>
              </a>
            );
          })}
        </div>
      </div>
    </header>
  );
}


