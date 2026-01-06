import { Card } from "@/app/components/ui/Card";
import { Icon } from "@/app/components/ui/Icon";
import { cn } from "@/lib/utils";

type VitalCardProps = {
  title: string;
  value: string;
  helper?: string;
  iconSrc: string;
  tint: "blue" | "pink" | "peach";
};

const TINT: Record<VitalCardProps["tint"], string> = {
  blue: "bg-sky-50",
  pink: "bg-pink-50",
  peach: "bg-rose-50",
};

export function VitalCard({ title, value, helper, iconSrc, tint }: VitalCardProps) {
  return (
    <Card className={cn("p-4", TINT[tint])}>
      <div className="flex flex-col items-start gap-4">
        <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-white/60">
          <Icon src={iconSrc} alt="" size={62} />
        </div>

        <div className="min-w-0 flex-1">
          <div className="text-sm font-medium text-black/70">{title}</div>
          <div className="mt-1 text-2xl font-bold tracking-tight">{value}</div>
          {helper ? <div className="mt-1 text-sm text-black/60">{helper}</div> : null}
        </div>
      </div>
    </Card>
  );
}


