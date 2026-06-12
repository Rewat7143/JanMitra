// =============================================================================
// JanMitra AI - Core Type Definitions
// =============================================================================
// Trilingual support: English (en), Hindi (hi), Telugu (te)
// =============================================================================

export interface Scheme {
  id: string;
  name: { en: string; hi: string; te: string };
  ministry: { en: string; hi: string; te: string };
  description: { en: string; hi: string; te: string };
  benefits: { en: string[]; hi: string[]; te: string[] };
  eligibility: {
    minAge?: number;
    maxAge?: number;
    gender?: 'male' | 'female' | 'all';
    maxIncome?: number;
    occupations?: string[];
    states?: string[]; // empty = all states
  };
  documents: { en: string[]; hi: string[]; te: string[] };
  applicationSteps?: { en: string[]; hi: string[]; te: string[] };
  estimatedTime?: string;
  difficultyLevel?: 'Easy' | 'Medium' | 'Hard';
  imageUrl?: string;
  imageSource?: {
    sourceName: string;
    sourceUrl: string;
  };
  officialUrl?: string;
  applicationUrl?: string;
  source?: string;
  category:
    | 'agriculture'
    | 'education'
    | 'health'
    | 'housing'
    | 'employment'
    | 'women'
    | 'finance'
    | 'social';
}

export interface SchemeFilter {
  age?: number;
  gender?: 'male' | 'female' | 'other';
  state?: string;
  income?: number;
  occupation?: string;
}

export interface EligibilityProfile {
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  state: string;
  occupation: string;
  income: number;
  category: 'general' | 'obc' | 'sc' | 'st';
  disability: boolean;
  student: boolean;
}

export interface EligibilityMatch {
  scheme: Scheme;
  matchPercent: number;
  reasons: { en: string; hi: string; te: string }[];
}

export interface ScamResult {
  score: number; // 0-100
  riskLevel: 'safe' | 'suspicious' | 'dangerous';
  indicators: { en: string; hi: string; te: string }[];
  recommendations: { en: string; hi: string; te: string }[];
}

export type Language = 'en' | 'hi' | 'te';

export interface LanguageOption {
  code: Language;
  label: string;
  nativeLabel: string;
  speechCode: string;
}

export interface TranslationStrings {
  [key: string]: { en: string; hi: string; te: string };
}

export type TranslationSet = {
  [lang in Language]: { [key: string]: string };
};
