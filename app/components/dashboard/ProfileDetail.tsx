import Image from "next/image";
import type { Patient } from "@/lib/types";
import { Card } from "@/app/components/ui/Card";
import { Icon } from "@/app/components/ui/Icon";
import { cn } from "@/lib/utils";

function genderIcon(gender: Patient["gender"]) {
  return gender === "Female" ? "/assets/FemaleIcon.svg" : "/assets/MaleIcon.svg";
}

type InfoRowProps = {
  iconSrc: string;
  label: string;
  value: string;
};

function InfoRow({ iconSrc, label, value }: InfoRowProps) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-black/[0.03]">
        <Icon src={iconSrc} alt="" size={32} className="opacity-75" />
      </div>
      <div className="min-w-0">
        <div className="text-xs text-black/55">{label}</div>
        <div className="truncate text-sm font-semibold">{value}</div>
      </div>
    </div>
  );
}

export function ProfileDetail({ patient, className }: { patient: Patient; className?: string }) {
  return (
    <Card className={cn("p-4", className)}>
      <div className="flex flex-col items-center text-center">
        <Image
          src={patient.avatarSrc || "/assets/senior-woman-doctor-and-portrait-smile-for-health-2023-11-27-05-18-16-utc.png"}
          alt={patient.name}
          width={140}
          height={140}
          className="rounded-full object-cover"
          priority
        />
        <div className="mt-3 text-lg font-semibold">{patient.name}</div>
      </div>

      <div className="mt-5 space-y-4">
        <InfoRow iconSrc="/assets/BirthIcon.svg" label="Date Of Birth" value={patient.dateOfBirth} />
        <InfoRow iconSrc={genderIcon(patient.gender)} label="Gender" value={patient.gender} />
        <InfoRow iconSrc="/assets/PhoneIcon.svg" label="Contact Info." value={patient.contactInfo} />
        <InfoRow
          iconSrc="/assets/PhoneIcon.svg"
          label="Emergency Contacts"
          value={patient.emergencyContacts}
        />
        <InfoRow
          iconSrc="/assets/InsuranceIcon.svg"
          label="Insurance Provider"
          value={patient.insuranceProvider}
        />
      </div>

      <button
        type="button"
        className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-[var(--brand)] px-4 py-3 text-sm font-semibold text-[var(--brand-foreground)] transition hover:brightness-95 hover:shadow-md cursor-pointer active:scale-[0.98]"
      >
        Show All Information
      </button>
    </Card>
  );
}


