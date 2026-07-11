/**
 * StormShield — TypeScript Type Definitions
 *
 * Central type definitions for the entire React application.
 * Ensures type safety across all components and API interactions.
 */

/** User profile collected during onboarding */
export interface UserProfile {
  location: string;
  housingType: 'ground_floor' | 'upper_floor' | 'independent_house';
  familyMembers: string;
  healthConditions: string;
  commuteMode: 'walk' | 'bike' | 'car' | 'public_transit';
}

/** A single checklist item within a monsoon phase */
export interface ChecklistItem {
  id: string;
  task: string;
  priority: 'high' | 'medium' | 'low';
  category: 'home' | 'health' | 'travel' | 'supplies';
  completed?: boolean;
}

/** A single monsoon phase (before/during/after) */
export interface Phase {
  title: string;
  description: string;
  checklist: ChecklistItem[];
}

/** Emergency kit item with cost and substitution */
export interface KitItem {
  name: string;
  category: 'medical' | 'food' | 'tools' | 'documents' | 'clothing';
  estimatedCost: number;
  substitute: string;
}

/** Emergency kit section of the plan */
export interface EmergencyKitData {
  items: KitItem[];
  totalEstimatedCost: number;
}

/** Travel advisory section of the plan */
export interface TravelAdvisoryData {
  riskLevel: 'high' | 'medium' | 'low';
  summary: string;
  tips: string[];
  alternateCommute: string;
}

/** Emergency contact info */
export interface EmergencyContact {
  name: string;
  number: string;
}

/** Safety contacts section */
export interface SafetyContacts {
  national: EmergencyContact[];
  tips: string[];
}

/** Complete monsoon preparedness plan from the API */
export interface MonsoonPlan {
  phases: {
    before: Phase;
    during: Phase;
    after: Phase;
  };
  emergencyKit: EmergencyKitData;
  travelAdvisory: TravelAdvisoryData;
  safetyContacts: SafetyContacts;
}

/** Chat response from StormChat AI */
export interface ChatResponse {
  response: string;
  urgencyLevel: 'critical' | 'high' | 'medium' | 'low';
  immediateActions: string[];
  doNot: string[];
  callEmergency: boolean;
}

/** API response wrapper */
export interface ApiResponse<T> {
  success: boolean;
  error?: string;
  data?: T;
}

/** Active phase tab */
export type PhaseKey = 'before' | 'during' | 'after';

/** Supported languages */
export type Language = 'en' | 'hi';

/** Application view state */
export type AppView = 'profile' | 'dashboard';
