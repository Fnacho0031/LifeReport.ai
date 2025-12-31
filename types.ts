
export interface MetricDetail {
  label: string;
  value: string;
}

export interface AppMetric {
  appName: string;
  category: string;
  metrics: MetricDetail[];
  primaryMetric: string;
  primaryValue: string | number;
}

export interface ExchangeItem {
  original: string;
  equivalent: string;
  logic: string;
}

export type ReportTheme = 'RECEIPT' | 'TICKET' | 'MANIFESTO';

export interface LifeReport {
  userPersona: string;
  personaLabel: string;
  aiRoast: string;
  exchanges: ExchangeItem[];
  annualIngredients: { name: string; percentage: number }[];
  aggregatedMetrics: AppMetric[];
  generatedAt: string;
  receiptId: string;
  styleTheme: ReportTheme; // Dynamic layout switcher
}

export interface UploadedImage {
  id: string;
  file: File;
  preview: string;
  status: 'pending' | 'processing' | 'success' | 'error';
}
