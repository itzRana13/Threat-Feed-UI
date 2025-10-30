import { useState, useMemo } from "react";
import type { Threat, ThreatData, ThreatTypeFilter } from "../types/threat";
import { formatTimestamp } from "../utils/formatDate";
import { getRiskSeverity, sortThreatsByRisk } from "../utils/riskScore";

interface ThreatFeedProps {
    data: ThreatData;
}

export default function ThreatFeed({ data }: ThreatFeedProps) {
    const [filterType, setFilterType] = useState<ThreatTypeFilter>("All");

    const filteredAndSortedThreats = useMemo(() => {
        let filtered = data.threats;

        if (filterType !== "All") {
            filtered = filtered.filter((threat) => threat.type === filterType);
        }

        return sortThreatsByRisk(filtered);
    }, [data.threats, filterType]);

    const handleThreatClick = (threatId: string) => {
        console.log("Threat ID:", threatId);
    };

    const getThreatTypeIcon = (type: Threat["type"]) => {
        switch (type) {
            case "Phishing":
                return (
                    <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                        />
                    </svg>
                );
            case "Malware":
                return (
                    <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                        />
                    </svg>
                );
            case "Spam":
                return (
                    <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
                        />
                    </svg>
                );
            default:
                return null;
        }
    };

    const getThreatTypeColor = (type: Threat["type"]) => {
        switch (type) {
            case "Phishing":
                return "text-blue-600 bg-blue-100";
            case "Malware":
                return "text-purple-600 bg-purple-100";
            case "Spam":
                return "text-gray-600 bg-gray-100";
            default:
                return "text-gray-600 bg-gray-100";
        }
    };

    const getStatusColor = (status: Threat["status"]) => {
        switch (status) {
            case "Quarantined":
                return "text-yellow-700 bg-yellow-100";
            case "Blocked":
                return "text-red-700 bg-red-100";
            default:
                return "text-gray-700 bg-gray-100";
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-2xl md:text-3xl font-bold text-center  text-gray-900 mb-2 text-shadow-md">
                        Threat Feed Dashboard
                    </h1>
                    <p className="text-sm md:text-base text-center text-gray-600">
                        Real-time email threats detected and analyzed
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center">
                            <div className="shrink-0">
                                <div className="flex items-center justify-center h-10 w-10 md:h-12 md:w-12 rounded-md bg-blue-500 text-white">
                                    <svg
                                        className="w-6 h-6"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                        />
                                    </svg>
                                </div>
                            </div>
                            <div className="ml-5 w-0 flex-1">
                                <dl>
                                    <dt className="text-xs md:text-sm font-medium text-gray-500 truncate">
                                        Emails Scanned
                                    </dt>
                                    <dd className="flex items-baseline">
                                        <div className="text-xl md:text-2xl font-semibold text-gray-900">
                                            {data.summary.emails_scanned.toLocaleString()}
                                        </div>
                                    </dd>
                                </dl>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center">
                            <div className="shrink-0">
                                <div className="flex items-center justify-center h-10 w-10 md:h-12 md:w-12 rounded-md bg-red-500 text-white">
                                    <svg
                                        className="w-6 h-6"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                                        />
                                    </svg>
                                </div>
                            </div>
                            <div className="ml-5 w-0 flex-1">
                                <dl>
                                    <dt className="text-xs md:text-sm font-medium text-gray-500 truncate">
                                        Threats Detected
                                    </dt>
                                    <dd className="flex items-baseline">
                                        <div className="text-xl md:text-2xl font-semibold text-gray-900">
                                            {data.summary.threats_detected}
                                        </div>
                                    </dd>
                                </dl>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center">
                            <div className="shrink-0">
                                <div className="flex items-center justify-center h-10 w-10 md:h-12 md:w-12 rounded-md bg-yellow-500 text-white">
                                    <svg
                                        className="w-6 h-6"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                                        />
                                    </svg>
                                </div>
                            </div>
                            <div className="ml-5 w-0 flex-1">
                                <dl>
                                    <dt className="text-xs md:text-sm font-medium text-gray-500 truncate">
                                        Quarantined Items
                                    </dt>
                                    <dd className="flex items-baseline">
                                        <div className="text-xl md:text-2xl font-semibold text-gray-900">
                                            {data.summary.quarantined_items}
                                        </div>
                                    </dd>
                                </dl>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mb-6 flex flex-wrap gap-2">
                    {(["All", "Phishing", "Malware", "Spam"] as ThreatTypeFilter[]).map(
                        (type) => (
                            <button
                                key={type}
                                onClick={() => setFilterType(type)}
                                className={`px-3 py-1.5 rounded-md text-xs md:text-sm font-medium transition-colors ${filterType === type
                                    ? "bg-blue-600 text-white"
                                    : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-300"
                                    }`}
                            >
                                {type}
                            </button>
                        )
                    )}
                </div>

                <div className="bg-white shadow rounded-lg overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-200">
                        <h2 className="text-base md:text-lg font-semibold text-gray-900">
                            Threats ({filteredAndSortedThreats.length})
                        </h2>
                    </div>
                    <div className="divide-y divide-gray-200">
                        {filteredAndSortedThreats.length === 0 ? (
                            <div className="px-4 py-6 md:px-6 md:py-8 text-center text-gray-500">
                                No threats found matching the selected filter.
                            </div>
                        ) : (
                            filteredAndSortedThreats.map((threat) => {
                                const severity = getRiskSeverity(threat.risk_score);
                                return (
                                    <div
                                        key={threat.id}
                                        onClick={() => handleThreatClick(threat.id)}
                                        className="px-4 py-3 md:px-6 md:py-4 hover:bg-gray-50 transition-colors cursor-pointer"
                                    >
                                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                                            {/* Left Section */}
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-start gap-3 mb-2">
                                                    <div
                                                        className={`shrink-0 p-2 rounded-md ${getThreatTypeColor(
                                                            threat.type
                                                        )}`}
                                                    >
                                                        {getThreatTypeIcon(threat.type)}
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                                                            <h3 className="text-sm md:text-base font-semibold text-gray-900 truncate">
                                                                {threat.details.subject}
                                                            </h3>
                                                            <span
                                                                className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${getThreatTypeColor(
                                                                    threat.type
                                                                )}`}
                                                            >
                                                                {threat.type}
                                                            </span>
                                                            <span
                                                                className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${getStatusColor(
                                                                    threat.status
                                                                )}`}
                                                            >
                                                                {threat.status}
                                                            </span>
                                                        </div>
                                                        <p className="text-xs md:text-sm text-gray-600 truncate">
                                                            From: {threat.details.sender}
                                                        </p>
                                                        <p className="text-xs md:text-sm text-gray-500 mt-1">
                                                            {formatTimestamp(threat.timestamp)}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="shrink-0 sm:w-48">
                                                <div className="flex flex-col items-end sm:items-start gap-2">
                                                    <div className="flex items-center gap-2">
                                                        <span
                                                            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${severity.bgColorClass} ${severity.textColorClass}`}
                                                        >
                                                            {severity.label}
                                                        </span>
                                                        <span className="text-base md:text-lg font-bold text-gray-900">
                                                            {threat.risk_score}
                                                        </span>
                                                    </div>
                                                    <div className="w-full sm:w-32 bg-gray-200 rounded-full h-1.5 md:h-2">
                                                        <div
                                                            className={`h-2 rounded-full ${severity.colorClass}`}
                                                            style={{ width: `${threat.risk_score}%` }}
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}


