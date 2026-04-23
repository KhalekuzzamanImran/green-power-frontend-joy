import { ChevronDown } from "lucide-react";

// Styled stub that matches the Figma chip. Non-interactive — real filtering
// isn't wired yet, so we render an inert button rather than a disabled one so
// the cursor stays default and the chip looks "live".
export function InverterSelector({ value }) {
  return (
    <button
      type="button"
      className="inline-flex items-center gap-2 rounded-md border border-gp-slate-200 bg-white px-3 py-1.5 text-fluid-xs font-medium text-gp-slate-700 shadow-sm"
      aria-label="Select inverter (display only)"
    >
      <span>{value}</span>
      <ChevronDown className="h-3.5 w-3.5" aria-hidden />
    </button>
  );
}
