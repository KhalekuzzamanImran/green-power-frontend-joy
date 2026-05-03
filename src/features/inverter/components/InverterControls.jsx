import { ChevronDown, Download, LayoutGrid, List } from "lucide-react";

export function InverterControls() {
  return (
    <div className="flex w-full items-center justify-between rounded-[10px] border border-gp-slate-200 bg-white p-3 shadow-[0_1px_3px_rgba(17,24,40,0.04)]">
      {/* Left side */}
      <div className="flex items-center gap-3">
        <button className="flex h-[38px] w-[200px] items-center justify-between rounded-[6px] border border-gp-slate-200 bg-white px-3 text-[13px] font-semibold text-gp-slate-600 hover:bg-slate-50">
          <span>All Inverter</span>
          <ChevronDown className="h-4 w-4 text-gp-slate-400" />
        </button>
        <button className="flex h-[38px] w-[200px] items-center justify-between rounded-[6px] border border-gp-slate-200 bg-white px-3 text-[13px] font-semibold text-gp-slate-600 hover:bg-slate-50">
          <div className="flex items-center gap-2">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-gp-slate-400"
            >
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            <span>Data Filter</span>
          </div>
          <ChevronDown className="h-4 w-4 text-gp-slate-400" />
        </button>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-[13px] font-semibold text-gp-slate-600">
          <span>Show</span>
          <select className="h-[38px] rounded-[6px] border border-gp-slate-200 bg-white px-3 pr-8 outline-none focus:border-gp-blue-500">
            <option>50 Inverter</option>
            <option>100 Inverter</option>
          </select>
        </div>

        <button className="flex h-[38px] w-[140px] items-center justify-between rounded-[6px] border border-gp-slate-200 bg-white px-3 text-[13px] font-semibold text-gp-slate-600 hover:bg-slate-50">
          <span>All Status</span>
          <ChevronDown className="h-4 w-4 text-gp-slate-400" />
        </button>

        <button className="flex h-[38px] items-center gap-2 rounded-[6px] bg-[#006fee] px-4 text-[13px] font-semibold text-white transition hover:bg-[#005bc4]">
          <Download className="h-4 w-4" />
          Export All
        </button>

        {/* View Toggle (Visual Placeholder) */}
        <div className="flex h-[38px] items-center rounded-[6px] border border-gp-slate-200 bg-gp-slate-50 p-1">
          <button className="flex h-full items-center gap-2 px-3 text-[13px] font-semibold text-gp-slate-500 transition hover:text-gp-slate-700">
            <LayoutGrid className="h-4 w-4" />
            Grid
          </button>
          <button className="flex h-full items-center gap-2 rounded-[4px] bg-white px-3 text-[13px] font-semibold text-gp-slate-900 shadow-sm">
            <List className="h-4 w-4" />
            List
          </button>
        </div>
      </div>
    </div>
  );
}
