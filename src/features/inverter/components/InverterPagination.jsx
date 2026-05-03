import { ChevronLeft, ChevronRight } from "lucide-react";

export function InverterPagination() {
  return (
    <div className="inverter-pagination">
      <div className="inv-page-info">
        <span>Show</span>
        <select className="inv-page-select">
          <option>50 Inverter</option>
          <option>100 Inverter</option>
        </select>
      </div>

      <div className="inv-page-controls">
        <button className="inv-page-btn" disabled>
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button className="inv-page-btn active">1</button>
        <button className="inv-page-btn">2</button>
        <button className="inv-page-btn">3</button>
        <button className="inv-page-btn">4</button>
        <button className="inv-page-btn">5</button>
        <span className="flex items-center justify-center px-1 text-gp-slate-500">...</span>
        <button className="inv-page-btn">10</button>
        <button className="inv-page-btn">
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
