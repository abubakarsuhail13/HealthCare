
export enum AppView {
  DASHBOARD = 'dashboard',
  SYMPTOM_CHECKER = 'symptom-checker',
  CLINIC_FINDER = 'clinic-finder',
  RECORDS = 'records'
}

export interface VitalRecord {
  time: string;
  heartRate: number;
  bloodPressure: number;
  steps: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  groundingUrls?: Array<{ title: string; uri: string }>;
}

export interface SymptomAnalysis {
  severity: 'low' | 'moderate' | 'high' | 'emergency';
  possibleConditions: string[];
  recommendation: string;
  nextSteps: string[];
}
