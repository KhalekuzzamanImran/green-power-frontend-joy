import React from "react";
import { 
  MapPin, 
  Phone, 
  Smartphone, 
  Clock, 
  Building2, 
  BookOpen
} from "lucide-react";
import { supportLocations } from "../data/supportMockData";
import "../support.css";

export function SupportDashboard() {
  return (
    <div className="support-dashboard-container">
      
      {/* Header Section */}
      <header className="support-header">
        <div className="support-pill">
          <BookOpen size={14} strokeWidth={2.5} />
          OUR NETWORK
        </div>
        
        <h1 className="support-title">Office Locations</h1>
        <p className="support-subtitle">
          Connect with us at any of our strategically located offices across Bangladesh
        </p>
        
        <div className="support-stats">
          <div className="support-stat-item">
            <span className="support-stat-value">6</span>
            <span className="support-stat-label">LOCATIONS</span>
          </div>
          <div className="support-stat-divider" aria-hidden />
          <div className="support-stat-item">
            <span className="support-stat-value">24/7</span>
            <span className="support-stat-label">SUPPORT</span>
          </div>
        </div>
      </header>

      {/* Grid Section */}
      <div className="support-grid">
        {supportLocations.map((loc) => (
          <div key={loc.id} className="support-card">
            
            <div className="support-card-header">
              <div className="support-card-icon">
                <MapPin size={18} strokeWidth={2.5} />
              </div>
              <h2 className="support-card-title">{loc.city}</h2>
            </div>
            
            <p className="support-card-address">{loc.address}</p>
            
            <div className="support-card-contacts">
              {loc.contacts.map((contact, idx) => (
                <div key={idx} className="support-contact-block">
                  <div className="support-contact-icon-wrapper">
                    {contact.type === "TELEPHONE" ? (
                      <Phone size={14} strokeWidth={2.5} />
                    ) : (
                      <Smartphone size={14} strokeWidth={2.5} />
                    )}
                  </div>
                  <div className="support-contact-info">
                    <div className="support-contact-type">{contact.type}</div>
                    <div className="support-contact-numbers">
                      {contact.numbers.map((num, nIdx) => (
                        <span key={nIdx}>{num}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="support-card-footer">
              <Clock size={14} strokeWidth={2.5} />
              <span>{loc.availability}</span>
            </div>
            
          </div>
        ))}
      </div>

      {/* CTA Footer Card */}
      <div className="support-cta-card">
        <div className="support-cta-icon">
          <Building2 size={20} strokeWidth={2} />
        </div>
        <div className="support-cta-text">
          <h3 className="support-cta-title">Need assistance?</h3>
          <p className="support-cta-desc">
            Visit any of our offices or contact us directly
          </p>
        </div>
      </div>

    </div>
  );
}
