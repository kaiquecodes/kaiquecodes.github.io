import { LogoMark } from "@/components/ui/LogoMark";
import { LogoName } from "@/components/ui/LogoName";

/**
 * Logo com o nome da empresa. Para usar só o símbolo, use LogoMark.
 * - horizontal: símbolo ao lado do nome, para espaços baixos como o cabeçalho
 * - stacked: símbolo acima do nome, como na arte original
 */
export function Logo({ layout = "horizontal" }: { layout?: "horizontal" | "stacked" }) {
  if (layout === "stacked") {
    return (
      <span className="inline-flex flex-col items-center gap-4">
        <LogoMark className="h-28 w-auto" />
        <LogoName className="h-[1.625rem] w-auto" />
      </span>
    );
  }

  return (
    <span className="flex items-center gap-3">
      <LogoMark className="h-11 w-auto shrink-0" />
      {/* Desce 2px para centralizar pelas maiúsculas, e não pela perna do "q" */}
      <LogoName className="h-[1.375rem] w-auto translate-y-0.5" />
    </span>
  );
}
