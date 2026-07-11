/**
 * StormShield — Main Application Component
 *
 * Orchestrates the two-step flow:
 * 1. ProfileSetup → collect user profile
 * 2. Dashboard → display personalized monsoon plan
 *
 * Manages application state, API calls, and language preferences.
 */

import { useState, useEffect } from 'react';
import type { UserProfile, MonsoonPlan, Language, AppView } from './types';
import ProfileSetup from './components/ProfileSetup';
import Dashboard from './components/Dashboard';
import './App.css';

const STORAGE_KEYS = {
  PROFILE: 'stormshield-profile',
  PLAN: 'stormshield-plan',
  LANGUAGE: 'stormshield-language',
} as const;

export default function App() {
  const [view, setView] = useState<AppView>('profile');
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [plan, setPlan] = useState<MonsoonPlan | null>(null);
  const [language, setLanguage] = useState<Language>('en');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Restore saved state on mount
  useEffect(() => {
    const savedProfile = localStorage.getItem(STORAGE_KEYS.PROFILE);
    const savedPlan = localStorage.getItem(STORAGE_KEYS.PLAN);
    const savedLang = localStorage.getItem(STORAGE_KEYS.LANGUAGE) as Language;

    if (savedLang) setLanguage(savedLang);

    if (savedProfile && savedPlan) {
      try {
        setProfile(JSON.parse(savedProfile));
        setPlan(JSON.parse(savedPlan));
        setView('dashboard');
      } catch {
        // Corrupted storage, start fresh
        localStorage.removeItem(STORAGE_KEYS.PROFILE);
        localStorage.removeItem(STORAGE_KEYS.PLAN);
      }
    }
  }, []);

  /**
   * Generates a monsoon preparedness plan by calling the backend API.
   * The backend securely handles the Gemini API key.
   */
  const generatePlan = async (userProfile: UserProfile) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profile: userProfile, language }),
      });

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.error || 'Failed to generate plan');
      }

      // Persist to localStorage
      setProfile(userProfile);
      setPlan(data as MonsoonPlan);
      localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(userProfile));
      localStorage.setItem(STORAGE_KEYS.PLAN, JSON.stringify(data));
      setView('dashboard');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Something went wrong. Please try again.';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  /** Handles language change — regenerates plan in new language */
  const handleLanguageChange = async (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem(STORAGE_KEYS.LANGUAGE, lang);

    // Regenerate plan in new language if we have a profile
    if (profile) {
      setIsLoading(true);
      try {
        const response = await fetch('/api/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ profile, language: lang }),
        });

        const data = await response.json();
        if (data.success) {
          setPlan(data as MonsoonPlan);
          localStorage.setItem(STORAGE_KEYS.PLAN, JSON.stringify(data));
        }
      } catch {
        // Keep existing plan if regeneration fails
      } finally {
        setIsLoading(false);
      }
    }
  };

  /** Resets to profile setup for a new plan */
  const handleReset = () => {
    localStorage.removeItem(STORAGE_KEYS.PROFILE);
    localStorage.removeItem(STORAGE_KEYS.PLAN);
    // Clear checklist states
    localStorage.removeItem('stormshield-checklist-before');
    localStorage.removeItem('stormshield-checklist-during');
    localStorage.removeItem('stormshield-checklist-after');
    setProfile(null);
    setPlan(null);
    setView('profile');
    setError(null);
  };

  return (
    <div className="app">
      {view === 'profile' && (
        <>
          <ProfileSetup
            onSubmit={generatePlan}
            isLoading={isLoading}
            language={language}
            onLanguageChange={handleLanguageChange}
          />
          {error && (
            <div className="error-toast" role="alert">
              <span>⚠️ {error}</span>
              <button onClick={() => setError(null)} aria-label="Dismiss error">✕</button>
            </div>
          )}
        </>
      )}

      {view === 'dashboard' && plan && profile && (
        <Dashboard
          plan={plan}
          profile={profile}
          language={language}
          onLanguageChange={handleLanguageChange}
          onReset={handleReset}
        />
      )}
    </div>
  );
}
