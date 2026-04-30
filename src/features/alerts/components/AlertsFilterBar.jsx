import React from "react";
import { Search } from "lucide-react";

export function AlertsFilterBar() {
  return (
    <div className="alerts-filter-bar">
      <div className="alerts-search">
        <Search className="alerts-search__icon" size={16} strokeWidth={2.5} />
        <input type="text" placeholder="Search alerts type, or text..." />
      </div>

      <div className="alerts-pills">
        <button className="alerts-pill alerts-pill--active">All</button>
        <button className="alerts-pill">Critical</button>
        <button className="alerts-pill">Warning</button>
        <button className="alerts-pill">Info</button>
      </div>

      <div className="alerts-dropdowns">
        <select className="alerts-dropdown">
          <option>All Status</option>
          <option>Active</option>
          <option>Acknowledged</option>
        </select>
        
        <select className="alerts-dropdown">
          <option>Newest First</option>
          <option>Oldest First</option>
        </select>
      </div>
    </div>
  );
}
