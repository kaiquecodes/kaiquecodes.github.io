import { brandConfig } from "@/config/brand";
import { LogoMark } from "@/components/ui/LogoMark";

export function Brand() {
  return (
    <span className="flex items-center gap-3">
      <LogoMark className="size-10 shrink-0" />
      <span className="font-display text-lg font-semibold leading-tight">{brandConfig.name}</span>
    </span>
  );
}
