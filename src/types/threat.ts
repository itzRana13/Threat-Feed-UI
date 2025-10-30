export interface ThreatDetails {
  subject: string;
  sender: string;
}

export interface Threat {
  id: string;
  timestamp: string;
  type: "Phishing" | "Malware" | "Spam";
  status: "Quarantined" | "Blocked";
  risk_score: number;
  details: ThreatDetails;
}

export interface ThreatSummary {
  emails_scanned: number;
  threats_detected: number;
  quarantined_items: number;
}

export interface ThreatData {
  summary: ThreatSummary;
  threats: Threat[];
}

export type ThreatTypeFilter = "All" | "Phishing" | "Malware" | "Spam";

