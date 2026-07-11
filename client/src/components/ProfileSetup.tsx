import { useState } from 'react';
import type { UserProfile, Language } from '../types';
import { TRANSLATIONS } from '../locales/translations';
import './ProfileSetup.css';

interface ProfileSetupProps {
  onSubmit: (profile: UserProfile) => void;
  isLoading: boolean;
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

export default function ProfileSetup({ onSubmit, isLoading, language, onLanguageChange }: ProfileSetupProps) {
  const t = TRANSLATIONS[language];

  const [profile, setProfile] = useState<UserProfile>({
    location: '',
    housingType: 'upper_floor',
    familyMembers: '',
    healthConditions: '',
    commuteMode: 'public_transit',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile.location.trim() || !profile.familyMembers.trim()) return;
    onSubmit(profile);
  };

  const updateField = <K extends keyof UserProfile>(field: K, value: UserProfile[K]) => {
    setProfile((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="profile-setup">
      {/* Onboarding Language Toggle */}
      <div className="onboarding-lang-toggle">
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
      </div>

      <div className="setup-header">
        <div className="setup-icon">🛡️</div>
        <h1>{t.appName}</h1>
        <p className="tagline">{t.tagline}</p>
        <p className="setup-description">{t.setupDesc}</p>
      </div>

      <form onSubmit={handleSubmit} className="profile-form">
        {/* Location */}
        <div className="form-group">
          <label htmlFor="location">
            <span className="label-icon">📍</span>
            {t.cityLabel}
          </label>
          <input
            id="location"
            type="text"
            placeholder={t.cityPlaceholder}
            value={profile.location}
            onChange={(e) => updateField('location', e.target.value)}
            required
            aria-required="true"
          />
        </div>

        {/* Housing Type */}
        <div className="form-group">
          <label htmlFor="housingType">
            <span className="label-icon">🏠</span>
            {t.housingLabel}
          </label>
          <select
            id="housingType"
            value={profile.housingType}
            onChange={(e) => updateField('housingType', e.target.value as UserProfile['housingType'])}
            aria-label="Select your housing type"
          >
            <option value="ground_floor">{t.housingGround}</option>
            <option value="upper_floor">{t.housingUpper}</option>
            <option value="independent_house">{t.housingIndependent}</option>
          </select>
        </div>

        {/* Family Members */}
        <div className="form-group">
          <label htmlFor="familyMembers">
            <span className="label-icon">👨‍👩‍👧‍👦</span>
            {t.familyLabel}
          </label>
          <input
            id="familyMembers"
            type="text"
            placeholder={t.familyPlaceholder}
            value={profile.familyMembers}
            onChange={(e) => updateField('familyMembers', e.target.value)}
            required
            aria-required="true"
          />
        </div>

        {/* Health Conditions */}
        <div className="form-group">
          <label htmlFor="healthConditions">
            <span className="label-icon">🏥</span>
            {t.healthConditions}
            <span className="optional">{t.optional}</span>
          </label>
          <input
            id="healthConditions"
            type="text"
            placeholder={t.healthPlaceholder}
            value={profile.healthConditions}
            onChange={(e) => updateField('healthConditions', e.target.value)}
          />
        </div>

        {/* Commute Mode */}
        <div className="form-group">
          <label htmlFor="commuteMode">
            <span className="label-icon">🚗</span>
            {t.commuteLabel}
          </label>
          <select
            id="commuteMode"
            value={profile.commuteMode}
            onChange={(e) => updateField('commuteMode', e.target.value as UserProfile['commuteMode'])}
            aria-label="Select your primary commute mode"
          >
            <option value="walk">{t.commuteWalk}</option>
            <option value="bike">{t.commuteBike}</option>
            <option value="car">{t.commuteCar}</option>
            <option value="public_transit">{t.commuteTransit}</option>
          </select>
        </div>

        <button
          type="submit"
          className="submit-btn"
          disabled={isLoading || !profile.location.trim() || !profile.familyMembers.trim()}
          aria-label={t.generateBtn}
        >
          {isLoading ? (
            <>
              <span className="spinner" aria-hidden="true"></span>
              {t.generatingBtn}
            </>
          ) : (
            <>
              {t.generateBtn}
            </>
          )}
        </button>
      </form>
    </div>
  );
}
