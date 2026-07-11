import { useState } from 'react';
import type { MonsoonPlan, UserProfile, Language, PhaseKey } from '../types';
import PhasePanel from './PhasePanel';
import EmergencyKit from './EmergencyKit';
import TravelAdvisor from './TravelAdvisor';
import StormChat from './StormChat';
import { TRANSLATIONS } from '../locales/translations';
import './Dashboard.css';

interface DashboardProps {
  plan: MonsoonPlan;
  profile: UserProfile;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onReset: () => void;
  isLoading?: boolean;
}

export default function Dashboard({ plan, profile, language, onLanguageChange, onReset, isLoading }: DashboardProps) {
  const [activePhase, setActivePhase] = useState<PhaseKey>('before');
  const [activeTab, setActiveTab] = useState<'plan' | 'kit' | 'travel' | 'chat'>('plan');
  
  const t = TRANSLATIONS[language];

  const phaseLabels: Record<PhaseKey, { label: string; icon: string; color: string }> = {
    before: { label: t.phaseBefore, icon: '🟡', color: '#f59e0b' },
    during: { label: t.phaseDuring, icon: '🔴', color: '#ef4444' },
    after:  { label: t.phaseAfter,  icon: '🟢', color: '#22c55e' },
  };

  return (
    <div className="dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-left">
          <h1>🛡️ {language === 'hi' ? 'स्टॉर्मशील्ड' : 'StormShield'}</h1>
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
          <button className="reset-btn" onClick={onReset} aria-label={t.newPlan}>
            {t.newPlan}
          </button>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="dashboard-nav" aria-label="Dashboard sections">
        {([
          { key: 'plan' as const, label: t.tabPlan, icon: '📋' },
          { key: 'kit' as const, label: t.tabKit, icon: '🎒' },
          { key: 'travel' as const, label: t.tabTravel, icon: '🚗' },
          { key: 'chat' as const, label: t.tabChat, icon: '💬' },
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
      <main className="dashboard-content" style={{ position: 'relative' }}>
        {isLoading && (
          <div className="dashboard-loading-overlay">
            <span className="spinner"></span>
            <span>{language === 'hi' ? 'अनुवाद किया जा रहा है...' : 'Translating content...'}</span>
          </div>
        )}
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
                  {phaseLabels[key].icon} {phaseLabels[key].label}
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
        <span>🆘 {t.emergency}: <strong>112</strong></span>
        <span>🚒 {t.ndrf}: <strong>011-24363260</strong></span>
        <span>🏥 {t.ambulance}: <strong>108</strong></span>
      </footer>
    </div>
  );
}
