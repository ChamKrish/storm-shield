/**
 * Dashboard Component
 *
 * Step 2 of the StormShield flow. Displays the complete personalized
 * monsoon preparedness plan with phase tabs, checklist, emergency kit,
 * travel advisory, and situational chat.
 */

import { useState } from 'react';
import type { MonsoonPlan, UserProfile, Language, PhaseKey } from '../types';
import PhasePanel from './PhasePanel';
import EmergencyKit from './EmergencyKit';
import TravelAdvisor from './TravelAdvisor';
import StormChat from './StormChat';
import './Dashboard.css';

interface DashboardProps {
  plan: MonsoonPlan;
  profile: UserProfile;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onReset: () => void;
}

export default function Dashboard({ plan, profile, language, onLanguageChange, onReset }: DashboardProps) {
  const [activePhase, setActivePhase] = useState<PhaseKey>('before');
  const [activeTab, setActiveTab] = useState<'plan' | 'kit' | 'travel' | 'chat'>('plan');

  const phaseLabels: Record<PhaseKey, { label: string; icon: string; color: string }> = {
    before: { label: 'Before', icon: '🟡', color: '#f59e0b' },
    during: { label: 'During', icon: '🔴', color: '#ef4444' },
    after:  { label: 'After',  icon: '🟢', color: '#22c55e' },
  };

  return (
    <div className="dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-left">
          <h1>🛡️ StormShield</h1>
          <span className="location-badge">📍 {profile.location}</span>
        </div>
        <div className="header-right">
          <button
            className={`lang-btn ${language === 'en' ? 'active' : ''}`}
            onClick={() => onLanguageChange('en')}
            aria-label="Switch to English"
          >
            EN
          </button>
          <button
            className={`lang-btn ${language === 'hi' ? 'active' : ''}`}
            onClick={() => onLanguageChange('hi')}
            aria-label="Switch to Hindi"
          >
            हिं
          </button>
          <button className="reset-btn" onClick={onReset} aria-label="Create new plan">
            ✏️ New Plan
          </button>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="dashboard-nav" aria-label="Dashboard sections">
        {([
          { key: 'plan' as const, label: 'Safety Plan', icon: '📋' },
          { key: 'kit' as const, label: 'Emergency Kit', icon: '🎒' },
          { key: 'travel' as const, label: 'Travel Advisory', icon: '🚗' },
          { key: 'chat' as const, label: 'Storm Chat', icon: '💬' },
        ]).map((tab) => (
          <button
            key={tab.key}
            className={`nav-tab ${activeTab === tab.key ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.key)}
            aria-selected={activeTab === tab.key}
            role="tab"
          >
            <span className="tab-icon">{tab.icon}</span>
            <span className="tab-label">{tab.label}</span>
          </button>
        ))}
      </nav>

      {/* Content */}
      <main className="dashboard-content">
        {activeTab === 'plan' && (
          <div className="plan-section">
            {/* Phase Selector */}
            <div className="phase-selector" role="tablist" aria-label="Monsoon phases">
              {(Object.keys(phaseLabels) as PhaseKey[]).map((key) => (
                <button
                  key={key}
                  className={`phase-btn ${activePhase === key ? 'active' : ''}`}
                  onClick={() => setActivePhase(key)}
                  role="tab"
                  aria-selected={activePhase === key}
                  style={{ '--phase-color': phaseLabels[key].color } as React.CSSProperties}
                >
                  {phaseLabels[key].icon} {phaseLabels[key].label} Monsoon
                </button>
              ))}
            </div>

            <PhasePanel phase={plan.phases[activePhase]} phaseKey={activePhase} />
          </div>
        )}

        {activeTab === 'kit' && (
          <EmergencyKit kit={plan.emergencyKit} />
        )}

        {activeTab === 'travel' && (
          <TravelAdvisor advisory={plan.travelAdvisory} contacts={plan.safetyContacts} />
        )}

        {activeTab === 'chat' && (
          <StormChat profile={profile} language={language} />
        )}
      </main>

      {/* Emergency Banner */}
      <footer className="emergency-banner">
        <span>🆘 Emergency: <strong>112</strong></span>
        <span>🚒 NDRF: <strong>011-24363260</strong></span>
        <span>🏥 Ambulance: <strong>108</strong></span>
      </footer>
    </div>
  );
}
