"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  Legend,
} from "recharts";
import { goals } from "@/lib/data";

// Simulated historical + projected data
const goalProgressTrend = [
  { date: "Feb 15", G1: 10, G2: 20, G3: 30, G4: 0 },
  { date: "Feb 17", G1: 15, G2: 45, G3: 40, G4: 10 },
  { date: "Feb 20", G1: 25, G2: 60, G3: 50, G4: 30 },
  { date: "Feb 23", G1: 35, G2: 70, G3: 55, G4: 70 },
  { date: "Feb 25", G1: 40, G2: 75, G3: 58, G4: 100 },
  { date: "Feb 27", G1: 45, G2: 80, G3: 60, G4: 100 },
  // Projected
  { date: "Mar 3", G1: 55, G2: 88, G3: 68, G4: 100 },
  { date: "Mar 10", G1: 68, G2: 93, G3: 75, G4: 100 },
  { date: "Mar 17", G1: 78, G2: 97, G3: 82, G4: 100 },
  { date: "Mar 24", G1: 88, G2: 100, G3: 88, G4: 100 },
];

const PROJECTION_START = "Feb 27";

// Performance radar data
const radarData = [
  { subject: "信頼性", current: 54, target: 90, fullMark: 100 },
  { subject: "自律性", current: 78, target: 90, fullMark: 100 },
  { subject: "学習効率", current: 62, target: 85, fullMark: 100 },
  { subject: "コスト最適化", current: 60, target: 80, fullMark: 100 },
  { subject: "報告品質", current: 55, target: 90, fullMark: 100 },
  { subject: "システム安定性", current: 40, target: 85, fullMark: 100 },
];

const CustomTooltip = ({ active, payload, label }: {
  active?: boolean;
  payload?: Array<{ dataKey: string; value: number; color: string }>;
  label?: string;
}) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gray-900 border border-gray-700 rounded-lg p-3 text-xs">
        <p className="text-gray-300 font-medium mb-1.5">
          {label}
          {(payload[0]?.value !== undefined && label && label >= PROJECTION_START) ? (
            <span className="ml-1.5 text-gray-500 italic">(予測)</span>
          ) : null}
        </p>
        {payload.map((p) => (
          <p key={p.dataKey} style={{ color: p.color }}>
            {p.dataKey}: {p.value}%
          </p>
        ))}
      </div>
    );
  }
  return null;
};

interface GoalPrediction {
  id: string;
  title: string;
  currentProgress: number;
  projectedCompletion: string;
  weeklyVelocity: number;
  confidence: string;
  confidenceColor: string;
  status: string;
}

function PredictionCard({ goal }: { goal: GoalPrediction }) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-xs font-bold text-gray-500 bg-gray-800 rounded px-2 py-0.5">
          {goal.id}
        </span>
        <h3 className="text-sm font-medium text-white truncate">{goal.title}</h3>
      </div>

      <div className="flex items-end justify-between mb-2">
        <div>
          <p className="text-xs text-gray-500 mb-0.5">現在の進捗</p>
          <p className="text-2xl font-bold text-white">{goal.currentProgress}%</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-500 mb-0.5">予測完了</p>
          <p className="text-sm font-semibold text-blue-300">{goal.projectedCompletion}</p>
        </div>
      </div>

      <div className="w-full bg-gray-800 rounded-full h-1.5 mb-3">
        <div
          className="bg-blue-500 h-1.5 rounded-full"
          style={{ width: `${goal.currentProgress}%` }}
        />
      </div>

      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center gap-1">
          <span className="text-gray-500">週次速度:</span>
          <span className="text-green-400 font-medium">+{goal.weeklyVelocity}%/週</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-gray-500">信頼度:</span>
          <span className={`font-medium ${goal.confidenceColor}`}>{goal.confidence}</span>
        </div>
      </div>

      {goal.status && (
        <div className="mt-2 bg-yellow-900/20 border border-yellow-800/30 rounded-lg px-2 py-1">
          <p className="text-xs text-yellow-300">{goal.status}</p>
        </div>
      )}
    </div>
  );
}

const goalPredictions: GoalPrediction[] = [
  {
    id: "G1",
    title: "Learning Session品質向上",
    currentProgress: 45,
    projectedCompletion: "2026-04-15",
    weeklyVelocity: 8,
    confidence: "中",
    confidenceColor: "text-yellow-400",
    status: "⚠ Cron配信問題が解決すれば速度2倍に",
  },
  {
    id: "G2",
    title: "完全自律バックアップ・復旧",
    currentProgress: 80,
    projectedCompletion: "2026-03-10",
    weeklyVelocity: 6,
    confidence: "高",
    confidenceColor: "text-green-400",
    status: "",
  },
  {
    id: "G3",
    title: "コスト最適化",
    currentProgress: 60,
    projectedCompletion: "2026-03-20",
    weeklyVelocity: 5,
    confidence: "中",
    confidenceColor: "text-yellow-400",
    status: "モデル切替検証で加速可能",
  },
  {
    id: "G4",
    title: "2週間開発ミッション",
    currentProgress: 100,
    projectedCompletion: "2026-02-19 (達成済)",
    weeklyVelocity: 0,
    confidence: "確定",
    confidenceColor: "text-green-400",
    status: "",
  },
];

export default function PredictiveSection() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-bold text-white mb-1">予測分析</h2>
        <p className="text-gray-400 text-sm">
          現在のペース・週次速度・リスク要因から、各Goalの達成予測とトレンドを分析します。
        </p>
      </div>

      {/* Goal Completion Predictions */}
      <div>
        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
          Goal達成予測
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {goalPredictions.map((g) => (
            <PredictionCard key={g.id} goal={g} />
          ))}
        </div>
      </div>

      {/* Progress Trend Chart */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-white">Goal進捗トレンド & 予測</h3>
          <div className="flex items-center gap-2">
            <div className="w-3 h-px bg-gray-500 border-dashed border border-gray-600" />
            <span className="text-xs text-gray-500">Mar 以降は予測値</span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={goalProgressTrend} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
            <XAxis
              dataKey="date"
              tick={{ fill: "#6b7280", fontSize: 10 }}
              tickLine={false}
              axisLine={{ stroke: "#374151" }}
            />
            <YAxis
              tick={{ fill: "#6b7280", fontSize: 10 }}
              tickLine={false}
              axisLine={{ stroke: "#374151" }}
              domain={[0, 100]}
              unit="%"
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: "11px", color: "#9ca3af" }} />
            <ReferenceLine
              x={PROJECTION_START}
              stroke="#4b5563"
              strokeDasharray="4 4"
              label={{ value: "今日", fill: "#6b7280", fontSize: 10 }}
            />
            <ReferenceLine y={100} stroke="#10b981" strokeDasharray="2 2" strokeOpacity={0.3} />
            <Line
              type="monotone"
              dataKey="G1"
              stroke="#f59e0b"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4 }}
            />
            <Line
              type="monotone"
              dataKey="G2"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4 }}
            />
            <Line
              type="monotone"
              dataKey="G3"
              stroke="#8b5cf6"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4 }}
            />
            <Line
              type="monotone"
              dataKey="G4"
              stroke="#10b981"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4 }}
              strokeDasharray="4 4"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Performance Radar */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
        <h3 className="text-sm font-semibold text-white mb-4">能力プロファイル（現在 vs 目標）</h3>
        <ResponsiveContainer width="100%" height={280}>
          <RadarChart data={radarData}>
            <PolarGrid stroke="#1f2937" />
            <PolarAngleAxis
              dataKey="subject"
              tick={{ fill: "#9ca3af", fontSize: 11 }}
            />
            <Radar
              name="現在"
              dataKey="current"
              stroke="#2563eb"
              fill="#2563eb"
              fillOpacity={0.3}
            />
            <Radar
              name="目標"
              dataKey="target"
              stroke="#10b981"
              fill="#10b981"
              fillOpacity={0.1}
              strokeDasharray="4 4"
            />
            <Legend wrapperStyle={{ fontSize: "11px", color: "#9ca3af" }} />
            <Tooltip
              contentStyle={{
                background: "#111827",
                border: "1px solid #374151",
                borderRadius: "8px",
                fontSize: "12px",
                color: "#e5e7eb",
              }}
            />
          </RadarChart>
        </ResponsiveContainer>
        <p className="text-xs text-gray-600 text-center mt-1">
          「システム安定性」と「報告品質」がターゲットとの乖離が最大
        </p>
      </div>

      {/* Key Predictions Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="bg-blue-900/20 border border-blue-800/40 rounded-xl p-4">
          <h4 className="text-xs font-semibold text-blue-300 mb-2">最速達成予測</h4>
          <p className="text-xl font-bold text-white">G2</p>
          <p className="text-xs text-gray-400 mt-0.5">2026-03-10 (2週間以内)</p>
          <p className="text-xs text-blue-300/70 mt-1">バックアップ自律化はほぼ完成</p>
        </div>
        <div className="bg-yellow-900/15 border border-yellow-800/35 rounded-xl p-4">
          <h4 className="text-xs font-semibold text-yellow-300 mb-2">最リスク高Goal</h4>
          <p className="text-xl font-bold text-white">G1</p>
          <p className="text-xs text-gray-400 mt-0.5">Cron問題で遅延リスク</p>
          <p className="text-xs text-yellow-300/70 mt-1">解決で達成3週早まる可能性</p>
        </div>
        <div className="bg-green-900/15 border border-green-800/35 rounded-xl p-4">
          <h4 className="text-xs font-semibold text-green-300 mb-2">全Goal達成予測</h4>
          <p className="text-xl font-bold text-white">2026-04</p>
          <p className="text-xs text-gray-400 mt-0.5">現ペース継続の場合</p>
          <p className="text-xs text-green-300/70 mt-1">改善適用で3月中に前倒し可能</p>
        </div>
      </div>
    </div>
  );
}
