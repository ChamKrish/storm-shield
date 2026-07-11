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
  LANGUAGE: 'stormshield-language',
} as const;

export default function App() {
  const [view, setView] = useState<AppView>('profile');
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [plans, setPlans] = useState<Record<Language, MonsoonPlan | null>>({
    en: null,
    hi: null,
  });
  const [language, setLanguage] = useState<Language>('en');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Restore saved state on mount
  useEffect(() => {
    const savedProfile = localStorage.getItem(STORAGE_KEYS.PROFILE);
    const savedPlanEn = localStorage.getItem('stormshield-plan-en');
    const savedPlanHi = localStorage.getItem('stormshield-plan-hi');
    const savedLang = localStorage.getItem(STORAGE_KEYS.LANGUAGE) as Language;

    if (savedLang) setLanguage(savedLang);

    if (savedProfile) {
      try {
        setProfile(JSON.parse(savedProfile));
        const restoredPlans: Record<Language, MonsoonPlan | null> = { en: null, hi: null };
        if (savedPlanEn) restoredPlans.en = JSON.parse(savedPlanEn);
        if (savedPlanHi) restoredPlans.hi = JSON.parse(savedPlanHi);
        setPlans(restoredPlans);

        const currentLang = savedLang || 'en';
        if (restoredPlans[currentLang]) {
          setView('dashboard');
        }
      } catch {
        // Corrupted storage, start fresh
        localStorage.removeItem(STORAGE_KEYS.PROFILE);
        localStorage.removeItem('stormshield-plan-en');
        localStorage.removeItem('stormshield-plan-hi');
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

      setProfile(userProfile);
      setPlans((prev) => {
        const next = { ...prev, [language]: data as MonsoonPlan };
        localStorage.setItem(`stormshield-plan-${language}`, JSON.stringify(data));
        return next;
      });
      localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(userProfile));
      setView('dashboard');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Something went wrong. Please try again.';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  /** Handles language change — toggles instantly if cached, otherwise fetches. Reverts on failure. */
  const handleLanguageChange = async (lang: Language) => {
    if (view === 'profile') {
      setLanguage(lang);
      localStorage.setItem(STORAGE_KEYS.LANGUAGE, lang);
      return;
    }

    // Check if the plan for the selected language is already cached
    if (plans[lang]) {
      setLanguage(lang);
      localStorage.setItem(STORAGE_KEYS.LANGUAGE, lang);
      return;
    }

    // If not cached, fetch it from the backend
    if (profile) {
      setIsLoading(true);
      setError(null);
      try {
        const response = await fetch('/api/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ profile, language: lang }),
        });

        const data = await response.json();
        if (data.success) {
          setPlans((prev) => {
            const next = { ...prev, [lang]: data as MonsoonPlan };
            localStorage.setItem(`stormshield-plan-${lang}`, JSON.stringify(data));
            return next;
          });
          setLanguage(lang);
          localStorage.setItem(STORAGE_KEYS.LANGUAGE, lang);
        } else {
          throw new Error(data.error || 'Failed to translate');
        }
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to generate plan in Hindi.';
        setError(`${message} Reverting to previous language.`);
        // Revert UI language toggle and do NOT update language state
      } finally {
        setIsLoading(false);
      }
    }
  };

  /** Resets to profile setup for a new plan */
  const handleReset = () => {
    localStorage.removeItem(STORAGE_KEYS.PROFILE);
    localStorage.removeItem('stormshield-plan-en');
    localStorage.removeItem('stormshield-plan-hi');
    // Clear checklist states
    localStorage.removeItem('stormshield-checklist-before');
    localStorage.removeItem('stormshield-checklist-during');
    localStorage.removeItem('stormshield-checklist-after');
    setProfile(null);
    setPlans({ en: null, hi: null });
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

      {view === 'dashboard' && plans[language] && profile && (
        <>
          <Dashboard
            plan={plans[language]!}
            profile={profile}
            language={language}
            onLanguageChange={handleLanguageChange}
            onReset={handleReset}
            isLoading={isLoading}
          />
          {error && (
            <div className="error-toast" role="alert">
              <span>⚠️ {error}</span>
              <button onClick={() => setError(null)} aria-label="Dismiss error">✕</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
