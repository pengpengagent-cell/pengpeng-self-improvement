"use client";

import { metrics, goals, lessons, tasks, improvements } from "@/lib/data";

function MetricCard({
  name,
  value,
  unit,
  trend,
  delta,
}: {
  name: string;
  value: number;
  unit: string;
  trend: "up" | "down" | "stable";
  delta?: number;
}) {
  const trendColor =
    trend === "up" ? "text-green-400" : trend === "down" ? "text-red-400" : "text-gray-400";
  const trendIcon = trend === "up" ? "↑" : trend === "down" ? "↓" : "→";
  const barColor =
    value >= 70 ? "bg-green-500" : value >= 40 ? "bg-yellow-500" : "bg-red-500";

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 hover:border-blue-800/50 transition-colors">
      <div className="flex items-start justify-between mb-3">
        <p className="text-gray-400 text-xs font-medium leading-tight">{name}</p>
        <span className={`text-xs font-bold ${trendColor}`}>
          {trendIcon} {delta !== undefined && delta !== 0 ? `${Math.abs(delta)}%` : ""}
        </span>
      </div>
      <div className="flex items-end gap-1 mb-3">
        <span className="text-3xl font-bold text-white">{value}</span>
        <span className="text-gray-500 text-sm mb-1">{unit}</span>
      </div>
      <div className="w-full bg-gray-800 rounded-full h-1.5">
        <div
          className={`${barColor} h-1.5 rounded-full transition-all`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

export default function OverviewSection() {
  const completedGoals = goals.filter((g) => g.status === "completed").length;
  const activeGoals = goals.filter((g) => g.status === "active").length;
  const atRiskGoals = goals.filter((g) => g.status === "at-risk").length;
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.status === "done").length;
  const criticalLessons = lessons.filter((l) => l.severity === "critical").length;
  const pendingImprovements = improvements.filter((i) => i.impact === "High").length;

  return (
    <div>
      {/* Status Banner */}
      <div className="bg-gradient-to-r from-yellow-900/30 to-orange-900/20 border border-yellow-800/40 rounded-xl px-4 py-3 mb-6 flex items-start gap-3">
        <span className="text-yellow-400 text-lg flex-shrink-0">⚠</span>
        <div>
          <p className="text-yellow-200 text-sm font-medium">
            Cron配信問題継続中 — 要対応
          </p>
          <p className="text-yellow-400/70 text-xs mt-0.5">
            Learning Session・Morning Report・AI News Dailyの配信失敗。G1進捗に影響。
          </p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 text-center">
          <div className="text-3xl font-bold text-blue-400 mb-1">{completedGoals}</div>
          <div className="text-xs text-gray-400">Goals完了</div>
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 text-center">
          <div className="text-3xl font-bold text-green-400 mb-1">{activeGoals}</div>
          <div className="text-xs text-gray-400">Goals進行中</div>
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 text-center">
          <div className="text-3xl font-bold text-yellow-400 mb-1">{atRiskGoals}</div>
          <div className="text-xs text-gray-400">要注意Goals</div>
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 text-center">
          <div className="text-3xl font-bold text-purple-400 mb-1">
            {completedTasks}/{totalTasks}
          </div>
          <div className="text-xs text-gray-400">タスク完了</div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div>
        <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
          パフォーマンスメトリクス
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {metrics.map((m) => (
            <MetricCard key={m.name} {...m} />
          ))}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-3">
        <div className="bg-red-900/20 border border-red-800/40 rounded-xl p-4">
          <div className="text-2xl font-bold text-red-400 mb-1">{criticalLessons}</div>
          <div className="text-xs text-red-300/70">Criticalな教訓</div>
          <div className="text-xs text-gray-500 mt-1">MEMORY.mdから抽出</div>
        </div>
        <div className="bg-orange-900/20 border border-orange-800/40 rounded-xl p-4">
          <div className="text-2xl font-bold text-orange-400 mb-1">{pendingImprovements}</div>
          <div className="text-xs text-orange-300/70">High Impact改善案</div>
          <div className="text-xs text-gray-500 mt-1">即時対応を推奨</div>
        </div>
        <div className="bg-blue-900/20 border border-blue-800/40 rounded-xl p-4 col-span-2 md:col-span-1">
          <div className="text-2xl font-bold text-blue-400 mb-1">8</div>
          <div className="text-xs text-blue-300/70">蓄積教訓数</div>
          <div className="text-xs text-gray-500 mt-1">MEMORY.md (Feb 2026)</div>
        </div>
      </div>
    </div>
  );
}
