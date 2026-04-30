import React from "react";
import { AlertTriangle, Bell, BellOff, TrendingUp } from "lucide-react";

export function AlertSummaryCard({ data }) {
  const { title, value, subtext, theme, icon } = data;

  const IconComponent = 
    icon === "bell" ? Bell : 
    icon === "bell-off" ? BellOff : 
    AlertTriangle;

  return (
    <article className={`alert-summary-card alert-summary-card--${theme}`}>
      <div className="alert-summary-card__content">
        <h4 className="alert-summary-card__title">{title}</h4>
        <div className="alert-summary-card__value">{value}</div>
        <div className="alert-summary-card__subtext">
          {theme === "total" && <TrendingUp size={12} strokeWidth={3} />}
          <span>{subtext}</span>
        </div>
      </div>
      <div className="alert-summary-card__icon-wrapper">
        <div className="alert-summary-card__icon">
          <IconComponent size={24} strokeWidth={2.5} color="#ffffff" />
        </div>
      </div>
    </article>
  );
}
