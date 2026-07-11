/**
 * TravelAdvisor Component
 *
 * Displays personalized travel safety advisory based on the user's
 * commute mode and location. Includes risk level indicator,
 * safety tips, and emergency contacts.
 */

import type { TravelAdvisoryData, SafetyContacts } from '../types';
import './TravelAdvisor.css';

interface TravelAdvisorProps {
  advisory: TravelAdvisoryData;
  contacts: SafetyContacts;
}

const RISK_CONFIG: Record<string, { color: string; bg: string; label: string; icon: string }> = {
  high:   { color: '#ef4444', bg: 'rgba(239,68,68,0.15)', label: 'High Risk', icon: '🔴' },
  medium: { color: '#f59e0b', bg: 'rgba(245,158,11,0.15)', label: 'Moderate Risk', icon: '🟡' },
  low:    { color: '#22c55e', bg: 'rgba(34,197,94,0.15)',  label: 'Low Risk', icon: '🟢' },
};

export default function TravelAdvisor({ advisory, contacts }: TravelAdvisorProps) {
  const risk = RISK_CONFIG[advisory.riskLevel] || RISK_CONFIG.medium;

  return (
    <div className="travel-advisor">
      {/* Risk Level Banner */}
      <div className="risk-banner" style={{ backgroundColor: risk.bg, borderColor: risk.color }}>
        <span className="risk-icon">{risk.icon}</span>
        <div className="risk-info">
          <h2 style={{ color: risk.color }}>{risk.label} — Travel Advisory</h2>
          <p>{advisory.summary}</p>
        </div>
      </div>

      {/* Alternate Commute */}
      {advisory.alternateCommute && (
        <div className="alternate-commute">
          <span className="alt-icon">🔄</span>
          <div>
            <strong>Recommended Alternative:</strong>
            <p>{advisory.alternateCommute}</p>
          </div>
        </div>
      )}

      {/* Safety Tips */}
      <div className="tips-section">
        <h3>🛡️ Travel Safety Tips</h3>
        <ul className="tips-list">
          {advisory.tips.map((tip, idx) => (
            <li key={idx} className="tip-item">
              <span className="tip-number">{idx + 1}</span>
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Emergency Contacts */}
      <div className="contacts-section">
        <h3>📞 Emergency Contacts</h3>
        <div className="contacts-grid">
          {contacts.national.map((contact, idx) => (
            <a
              key={idx}
              href={`tel:${contact.number}`}
              className="contact-card"
              aria-label={`Call ${contact.name} at ${contact.number}`}
            >
              <span className="contact-name">{contact.name}</span>
              <span className="contact-number">{contact.number}</span>
            </a>
          ))}
        </div>
        {contacts.tips.length > 0 && (
          <div className="contact-tips">
            {contacts.tips.map((tip, idx) => (
              <span key={idx} className="contact-tip">💡 {tip}</span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
