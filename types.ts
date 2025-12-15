export enum ThreatLevel {
  SAFE = 'SAFE',
  SUSPICIOUS = 'SUSPICIOUS',
  MALICIOUS = 'MALICIOUS',
  UNKNOWN = 'UNKNOWN'
}

export interface DetectedFeature {
  feature: string;
  description: string;
  severity: 'LOW' | 'MEDIUM' | 'HIGH';
  type: 'PERMISSION' | 'API_CALL' | 'BEHAVIOR';
}

export interface AnalysisResult {
  verdict: ThreatLevel;
  riskScore: number;
  summary: string;
  detectedFeatures: DetectedFeature[];
  timestamp: string;
  appName?: string;
}

export interface ChartDataPoint {
  name: string;
  value: number;
}
