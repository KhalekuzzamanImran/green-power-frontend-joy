import React from "react";
import { Sun, TrendingUp } from "lucide-react";

export function SolarSavingsCard({ data }) {
  return (
    <article className="solar-savings-card">
      <div className="solar-savings-left">
        <div className="solar-savings-item">
          <div className="solar-savings-icon">
            <Sun size={18} strokeWidth={2.5} />
          </div>
          <div className="solar-savings-text">
            <span className="solar-savings-label">TODAY SAVINGS</span>
            <span className="solar-savings-value">{data.today}</span>
          </div>
        </div>
        
        <div className="solar-savings-item">
          <div className="solar-savings-icon">
            <Sun size={18} strokeWidth={2.5} />
          </div>
          <div className="solar-savings-text">
            <span className="solar-savings-label">THIS MONTH SAVINGS</span>
            <span className="solar-savings-value">{data.thisMonth}</span>
          </div>
        </div>

        <div className="solar-savings-item">
          <div className="solar-savings-icon">
            <Sun size={18} strokeWidth={2.5} />
          </div>
          <div className="solar-savings-text">
            <span className="solar-savings-label">AVG MONTHLY SAVINGS</span>
            <span className="solar-savings-value">{data.avgMonthly}</span>
          </div>
        </div>
      </div>

      <div className="solar-savings-right">
        <div className="solar-savings-right-icon">
          <TrendingUp size={20} strokeWidth={2.5} />
        </div>
        <div className="solar-savings-right-label">CUMULATIVE SAVINGS</div>
        <div className="solar-savings-right-value">{data.cumulative}</div>
      </div>
    </article>
  );
}
