"use client";

import { riskFactors } from "@/lib/data";

export default function RiskSection() {
  const levelConfig = {
    High: {
      bg: "bg-red-900/20",
      border: "border-red-800/40",
      badge: "bg-red-900/50 text-red-300 border-red-700",
      icon: "◈",
      iconColor: "text-red-400",
    },
    Medium: {
      bg: "bg-yellow-900/15",
      border: "border-yellow-800/35",
      badge: "bg-yellow-900/50 text-yellow-300 border-yellow-700",
      icon: "◇",
      iconColor: "text-yellow-400",
    },
    Low: {
      bg: "bg-gray-900/40",
      border: "border-gray-700/50",
      badge: "bg-gray-800 text-gray-300 border-gray-700",
      icon: "○",
      iconColor: "text-gray-400",
    },
  };

  return (
    <div>
      <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
        リスクファクター
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {riskFactors.map((risk) => {
          const cfg = levelConfig[risk.level];
          return (
            <div
              key={risk.name}
              className={`${cfg.bg} ${cfg.border} border rounded-xl p-4 flex gap-3`}
            >
              <span className={`text-lg flex-shrink-0 ${cfg.iconColor}`}>{cfg.icon}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h3 className="text-sm font-medium text-white leading-tight">{risk.name}</h3>
                  <span className={`text-xs px-1.5 py-0.5 rounded border flex-shrink-0 ${cfg.badge}`}>
                    {risk.level}
                  </span>
                </div>
                <p className="text-xs text-gray-400 leading-relaxed">{risk.description}</p>
                <div className="mt-2 flex flex-wrap gap-1">
                  {risk.affectedGoals.map((g) => (
                    <span
                      key={g}
                      className="text-xs bg-gray-800 text-gray-400 rounded px-1.5 py-0.5"
                    >
                      {g}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
