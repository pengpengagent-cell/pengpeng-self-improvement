"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { lessons, tasks, weeklyLearning, categoryDist } from "@/lib/data";

const severityConfig = {
  critical: { color: "text-red-400", bg: "bg-red-900/30 border-red-800/50", dot: "bg-red-400" },
  high: { color: "text-orange-400", bg: "bg-orange-900/20 border-orange-800/40", dot: "bg-orange-400" },
  medium: { color: "text-yellow-400", bg: "bg-yellow-900/20 border-yellow-800/40", dot: "bg-yellow-400" },
};

const categoryColorMap: Record<string, string> = {
  reliability: "#ef4444",
  autonomy: "#8b5cf6",
  environment: "#f59e0b",
  communication: "#3b82f6",
  efficiency: "#10b981",
};

const categoryLabelMap: Record<string, string> = {
  reliability: "信頼性",
  autonomy: "自律性",
  environment: "環境理解",
  communication: "コミュニケーション",
  efficiency: "効率性",
};

const CustomTooltip = ({ active, payload, label }: {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
}) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gray-900 border border-gray-700 rounded-lg p-3 text-xs">
        <p className="text-gray-300 font-medium mb-1">{label}</p>
        {payload.map((p) => (
          <p key={p.name} style={{ color: p.color }}>
            {p.name}: {p.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function SelfAnalysisSection() {
  const tasksByPriority = [
    { name: "完了", value: tasks.filter((t) => t.status === "done").length, fill: "#10b981" },
    { name: "P2 Pending", value: tasks.filter((t) => t.priority === "P2" && t.status === "pending").length, fill: "#f59e0b" },
    { name: "Ongoing", value: 6, fill: "#3b82f6" },
  ];

  const violationData = lessons.map((l) => ({
    name: l.title.length > 12 ? l.title.slice(0, 12) + "…" : l.title,
    violations: l.violationCount,
    fill: categoryColorMap[l.category],
  }));

  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div>
        <h2 className="text-lg font-bold text-white mb-1">自己分析レポート</h2>
        <p className="text-gray-400 text-sm">
          MEMORY.md・TASKS.md・AGENTS.md を解析し、パターンとボトルネックを可視化します。
        </p>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Weekly Learning Chart */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-white mb-4">週次学習トレンド</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={weeklyLearning} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
              <XAxis
                dataKey="week"
                tick={{ fill: "#6b7280", fontSize: 10 }}
                tickLine={false}
                axisLine={{ stroke: "#374151" }}
              />
              <YAxis
                tick={{ fill: "#6b7280", fontSize: 10 }}
                tickLine={false}
                axisLine={{ stroke: "#374151" }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: "11px", color: "#9ca3af" }} />
              <Bar dataKey="lessonsAdded" name="教訓追加" fill="#2563eb" radius={[3, 3, 0, 0]} />
              <Bar dataKey="tasksCompleted" name="タスク完了" fill="#10b981" radius={[3, 3, 0, 0]} />
              <Bar dataKey="goalsAdvanced" name="Goal前進" fill="#8b5cf6" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Category Distribution Pie */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-white mb-4">教訓カテゴリ分布</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={categoryDist}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={3}
                dataKey="value"
              >
                {categoryDist.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value, name) => [`${value}件`, name]}
                contentStyle={{
                  background: "#111827",
                  border: "1px solid #374151",
                  borderRadius: "8px",
                  fontSize: "12px",
                  color: "#e5e7eb",
                }}
              />
              <Legend
                formatter={(value) => (
                  <span style={{ color: "#9ca3af", fontSize: "11px" }}>{value}</span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Violation Frequency Chart */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
        <h3 className="text-sm font-semibold text-white mb-1">教訓別違反回数</h3>
        <p className="text-xs text-gray-500 mb-4">同じミスを繰り返している教訓ほど、改善優先度が高い</p>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={violationData} layout="vertical" margin={{ top: 0, right: 30, left: 80, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" horizontal={false} />
            <XAxis
              type="number"
              tick={{ fill: "#6b7280", fontSize: 10 }}
              tickLine={false}
              axisLine={{ stroke: "#374151" }}
              allowDecimals={false}
            />
            <YAxis
              type="category"
              dataKey="name"
              tick={{ fill: "#9ca3af", fontSize: 10 }}
              tickLine={false}
              axisLine={false}
              width={80}
            />
            <Tooltip
              formatter={(value) => [`${value}回`, "違反回数"]}
              contentStyle={{
                background: "#111827",
                border: "1px solid #374151",
                borderRadius: "8px",
                fontSize: "12px",
                color: "#e5e7eb",
              }}
            />
            <Bar dataKey="violations" radius={[0, 4, 4, 0]}>
              {violationData.map((entry, i) => (
                <Cell key={i} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Lessons Detail */}
      <div>
        <h3 className="text-sm font-semibold text-white mb-3">
          MEMORY.md 教訓一覧 ({lessons.length}件)
        </h3>
        <div className="space-y-2">
          {lessons.map((lesson) => {
            const cfg = severityConfig[lesson.severity];
            return (
              <div
                key={lesson.id}
                className={`${cfg.bg} border rounded-xl p-4 flex items-start gap-3`}
              >
                <div className="flex-shrink-0 flex flex-col items-center gap-1 pt-0.5">
                  <div className={`w-2 h-2 rounded-full ${cfg.dot}`} />
                  <span className="text-xs text-gray-600">#{lesson.id}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <h4 className="text-sm font-semibold text-white">{lesson.title}</h4>
                    <span
                      className="text-xs rounded px-1.5 py-0.5"
                      style={{
                        background: categoryColorMap[lesson.category] + "30",
                        color: categoryColorMap[lesson.category],
                        border: `1px solid ${categoryColorMap[lesson.category]}40`,
                      }}
                    >
                      {categoryLabelMap[lesson.category]}
                    </span>
                    {lesson.status === "active" && (
                      <span className="text-xs bg-gray-800 text-gray-400 border border-gray-700 rounded px-1.5 py-0.5">
                        要警戒
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed">{lesson.description}</p>
                  <div className="mt-1.5 flex gap-3 text-xs text-gray-600">
                    <span>{lesson.date}</span>
                    <span className={cfg.color}>違反 {lesson.violationCount}回</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Task Analysis */}
      <div>
        <h3 className="text-sm font-semibold text-white mb-3">タスク状況分析</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
          {tasksByPriority.map((item) => (
            <div key={item.name} className="bg-gray-900 border border-gray-800 rounded-xl p-4 text-center">
              <div className="text-2xl font-bold mb-1" style={{ color: item.fill }}>
                {item.value}
              </div>
              <div className="text-xs text-gray-400">{item.name}</div>
            </div>
          ))}
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-gray-300 mb-1">
              {Math.round((tasks.filter((t) => t.status === "done").length / tasks.length) * 100)}%
            </div>
            <div className="text-xs text-gray-400">完了率</div>
          </div>
        </div>

        {/* Long-pending P2 tasks */}
        <div className="bg-yellow-900/10 border border-yellow-800/30 rounded-xl p-4">
          <h4 className="text-xs font-semibold text-yellow-300 mb-2">P2 滞留タスク（3日以上未着手）</h4>
          <div className="space-y-1.5">
            {tasks
              .filter((t) => t.priority === "P2" && t.daysOpen && t.daysOpen >= 3)
              .map((t) => (
                <div key={t.id} className="flex items-center justify-between gap-2">
                  <span className="text-xs text-gray-300">{t.title}</span>
                  <span className="text-xs text-yellow-400 flex-shrink-0">{t.daysOpen}日経過</span>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
