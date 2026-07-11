/**
 * ProfileSetup Component
 *
 * Step 1 of the StormShield flow. Collects user profile information
 * to generate a personalized monsoon preparedness plan.
 * Uses controlled form inputs with validation.
 */

import { useState } from 'react';
import type { UserProfile } from '../types';
import './ProfileSetup.css';

interface ProfileSetupProps {
  onSubmit: (profile: UserProfile) => void;
  isLoading: boolean;
}

export default function ProfileSetup({ onSubmit, isLoading }: ProfileSetupProps) {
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
      <div className="setup-header">
        <div className="setup-icon">🛡️</div>
        <h1>StormShield</h1>
        <p className="tagline">Your AI Monsoon Companion</p>
        <p className="setup-description">
          Tell us about your situation — we'll create a personalized monsoon safety plan in seconds.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="profile-form">
        {/* Location */}
        <div className="form-group">
          <label htmlFor="location">
            <span className="label-icon">📍</span>
            Your City / Area
          </label>
          <input
            id="location"
            type="text"
            placeholder="e.g., Mumbai, Andheri West"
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
            Housing Type
          </label>
          <select
            id="housingType"
            value={profile.housingType}
            onChange={(e) => updateField('housingType', e.target.value as UserProfile['housingType'])}
            aria-label="Select your housing type"
          >
            <option value="ground_floor">Ground Floor Apartment</option>
            <option value="upper_floor">Upper Floor Apartment</option>
            <option value="independent_house">Independent House</option>
          </select>
        </div>

        {/* Family Members */}
        <div className="form-group">
          <label htmlFor="familyMembers">
            <span className="label-icon">👨‍👩‍👧‍👦</span>
            Family Composition
          </label>
          <input
            id="familyMembers"
            type="text"
            placeholder="e.g., 2 adults, 1 elderly parent, 1 toddler, 1 pet dog"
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
            Health Conditions
            <span className="optional">(optional)</span>
          </label>
          <input
            id="healthConditions"
            type="text"
            placeholder="e.g., Asthma, mobility issues, allergies"
            value={profile.healthConditions}
            onChange={(e) => updateField('healthConditions', e.target.value)}
          />
        </div>

        {/* Commute Mode */}
        <div className="form-group">
          <label htmlFor="commuteMode">
            <span className="label-icon">🚗</span>
            Primary Commute
          </label>
          <select
            id="commuteMode"
            value={profile.commuteMode}
            onChange={(e) => updateField('commuteMode', e.target.value as UserProfile['commuteMode'])}
            aria-label="Select your primary commute mode"
          >
            <option value="walk">🚶 Walk</option>
            <option value="bike">🏍️ Bike / Two-wheeler</option>
            <option value="car">🚗 Car</option>
            <option value="public_transit">🚌 Public Transit (Bus/Train/Metro)</option>
          </select>
        </div>

        <button
          type="submit"
          className="submit-btn"
          disabled={isLoading || !profile.location.trim() || !profile.familyMembers.trim()}
          aria-label="Generate your personalized monsoon safety plan"
        >
          {isLoading ? (
            <>
              <span className="spinner" aria-hidden="true"></span>
              Generating Your Plan...
            </>
          ) : (
            <>
              🛡️ Generate My Safety Plan
            </>
          )}
        </button>
      </form>
    </div>
  );
}
