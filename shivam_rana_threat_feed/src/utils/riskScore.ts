import type { Threat } from "../types/threat";

export type RiskSeverity = "Low" | "Medium" | "High" | "Critical";

export interface RiskSeverityInfo {
  label: RiskSeverity;
  colorClass: string;
  bgColorClass: string;
  textColorClass: string;
}

export function getRiskSeverity(riskScore: number): RiskSeverityInfo {
  if (riskScore >= 80) {
    return {
      label: "Critical",
      colorClass: "bg-red-600",
      bgColorClass: "bg-red-50",
      textColorClass: "text-red-700",
    };
  } else if (riskScore >= 60) {
    return {
      label: "High",
      colorClass: "bg-orange-600",
      bgColorClass: "bg-orange-50",
      textColorClass: "text-orange-700",
    };
  } else if (riskScore >= 40) {
    return {
      label: "Medium",
      colorClass: "bg-yellow-500",
      bgColorClass: "bg-yellow-50",
      textColorClass: "text-yellow-700",
    };
  } else {
    return {
      label: "Low",
      colorClass: "bg-green-600",
      bgColorClass: "bg-green-50",
      textColorClass: "text-green-700",
    };
  }
}

export function sortThreatsByRisk(threats: Threat[]): Threat[] {
  return [...threats].sort((a, b) => b.risk_score - a.risk_score);
}

