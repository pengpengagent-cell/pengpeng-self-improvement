"use client";

import { goals } from "@/lib/data";

function GoalCard({
  id,
  title,
  description,
  successMetric,
  progress,
  status,
  startDate,
  completedDate,
}: (typeof goals)[0]) {
  const statusConfig = {
    completed: {
      bg: "bg-green-900/20",
      border: "border-green-800/40",
      badge: "bg-green-900/60 text-green-300 border-green-700",
      bar: "bg-green-500",
      label: "完了",
    },
    active: {
      bg: "bg-blue-900/10",
      border: "border-blue-800/30",
      badge: "bg-blue-900/60 text-blue-300 border-blue-700",
      bar: "bg-blue-500",
      label: "進行中",
    },
    "at-risk": {
      bg: "bg-yellow-900/10",
      border: "border-yellow-800/30",
      badge: "bg-yellow-900/60 text-yellow-300 border-yellow-700",
      bar: "bg-yellow-500",
      label: "要注意",
    },
  };
  const cfg = statusConfig[status];

  return (
    <div className={`${cfg.bg} ${cfg.border} border rounded-xl p-5`}>
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-gray-500 bg-gray-800 rounded px-2 py-0.5">
            {id}
          </span>
          <h3 className="text-sm font-semibold text-white">{title}</h3>
        </div>
        <span
          className={`text-xs px-2 py-0.5 rounded border flex-shrink-0 ${cfg.badge}`}
        >
          {cfg.label}
        </span>
      </div>

      <p className="text-gray-400 text-xs mb-3 leading-relaxed">{description}</p>

      {/* Progress Bar */}
      <div className="mb-3">
        <div className="flex justify-between items-center mb-1.5">
          <span className="text-xs text-gray-500">進捗</span>
          <span className="text-sm font-bold text-white">{progress}%</span>
        </div>
        <div className="w-full bg-gray-800 rounded-full h-2">
          <div
            className={`${cfg.bar} h-2 rounded-full transition-all`}
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Success Metric */}
      <div className="bg-gray-900/50 rounded-lg px-3 py-2">
        <p className="text-xs text-gray-500 mb-0.5">成功指標</p>
        <p className="text-xs text-gray-300">{successMetric}</p>
      </div>

      <div className="mt-2 flex gap-3 text-xs text-gray-600">
        <span>開始: {startDate}</span>
        {completedDate && <span>完了: {completedDate}</span>}
      </div>
    </div>
  );
}

export default function GoalProgressSection() {
  return (
    <div>
      <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
        Active Goals 進捗
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {goals.map((g) => (
          <GoalCard key={g.id} {...g} />
        ))}
      </div>
    </div>
  );
}
