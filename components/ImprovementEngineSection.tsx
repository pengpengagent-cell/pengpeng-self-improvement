"use client";

import { improvements, lessons } from "@/lib/data";

const impactConfig = {
  High: {
    bg: "bg-red-900/20",
    border: "border-red-800/40",
    badge: "bg-red-900/50 text-red-300 border-red-700",
    bar: "bg-red-500",
    barWidth: "100%",
    icon: "◈",
    iconColor: "text-red-400",
  },
  Medium: {
    bg: "bg-yellow-900/15",
    border: "border-yellow-800/35",
    badge: "bg-yellow-900/50 text-yellow-300 border-yellow-700",
    bar: "bg-yellow-500",
    barWidth: "66%",
    icon: "◇",
    iconColor: "text-yellow-400",
  },
  Low: {
    bg: "bg-blue-900/10",
    border: "border-blue-800/30",
    badge: "bg-blue-900/40 text-blue-300 border-blue-700",
    bar: "bg-blue-500",
    barWidth: "33%",
    icon: "○",
    iconColor: "text-blue-400",
  },
};

export default function ImprovementEngineSection() {
  const highCount = improvements.filter((i) => i.impact === "High").length;
  const medCount = improvements.filter((i) => i.impact === "Medium").length;
  const lowCount = improvements.filter((i) => i.impact === "Low").length;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-bold text-white mb-1">改善提案エンジン</h2>
        <p className="text-gray-400 text-sm">
          教訓違反パターン・タスク滞留・システム状態からボトルネックを特定し、具体的な改善アクションを提案します。
        </p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-red-900/20 border border-red-800/40 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-red-400">{highCount}</div>
          <div className="text-xs text-red-300/70 mt-0.5">High Impact</div>
          <div className="text-xs text-gray-600 mt-0.5">即時対応推奨</div>
        </div>
        <div className="bg-yellow-900/15 border border-yellow-800/35 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-yellow-400">{medCount}</div>
          <div className="text-xs text-yellow-300/70 mt-0.5">Medium Impact</div>
          <div className="text-xs text-gray-600 mt-0.5">今週中に対応</div>
        </div>
        <div className="bg-blue-900/10 border border-blue-800/30 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold text-blue-400">{lowCount}</div>
          <div className="text-xs text-blue-300/70 mt-0.5">Low Impact</div>
          <div className="text-xs text-gray-600 mt-0.5">機会があれば</div>
        </div>
      </div>

      {/* Improvements List */}
      <div className="space-y-3">
        {improvements.map((item, idx) => {
          const cfg = impactConfig[item.impact];
          const relatedLessonTitles = item.relatedLessons.map(
            (id) => lessons.find((l) => l.id === id)?.title ?? `#${id}`
          );

          return (
            <div
              key={item.id}
              className={`${cfg.bg} ${cfg.border} border rounded-xl p-5`}
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-gray-600 text-sm font-bold">{String(idx + 1).padStart(2, "0")}</span>
                  <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="text-xs text-gray-500 bg-gray-800 rounded px-1.5 py-0.5">
                    {item.category}
                  </span>
                  <span
                    className={`text-xs px-2 py-0.5 rounded border ${cfg.badge}`}
                  >
                    {item.impact}
                  </span>
                </div>
              </div>

              {/* Impact Bar */}
              <div className="w-full bg-gray-800/50 rounded-full h-1 mb-3">
                <div
                  className={`${cfg.bar} h-1 rounded-full`}
                  style={{ width: cfg.barWidth }}
                />
              </div>

              {/* Description */}
              <p className="text-gray-400 text-xs leading-relaxed mb-3">
                {item.description}
              </p>

              {/* Action Box */}
              <div className="bg-gray-900/60 rounded-lg px-3 py-2.5 mb-3">
                <div className="flex items-center gap-1.5 mb-1">
                  <span className={`text-xs ${cfg.iconColor}`}>{cfg.icon}</span>
                  <span className="text-xs font-medium text-gray-300">推奨アクション</span>
                </div>
                <p className="text-xs text-gray-200 leading-relaxed">{item.action}</p>
              </div>

              {/* Related Lessons */}
              {relatedLessonTitles.length > 0 && (
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs text-gray-600">関連教訓:</span>
                  {relatedLessonTitles.map((t) => (
                    <span
                      key={t}
                      className="text-xs bg-gray-800 text-gray-400 rounded px-2 py-0.5 border border-gray-700"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottleneck Summary */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
        <h3 className="text-sm font-semibold text-white mb-3">ボトルネック分析サマリー</h3>
        <div className="space-y-2.5">
          {[
            {
              label: "G1 (Learning Quality)",
              issue: "Cron配信失敗 + 改善タスク滞留",
              color: "text-red-400",
              block: "bg-red-500",
              width: "55%",
            },
            {
              label: "G3 (Cost Optimization)",
              issue: "モデル切り替え検証不足",
              color: "text-yellow-400",
              block: "bg-yellow-500",
              width: "40%",
            },
            {
              label: "信頼性カテゴリ",
              issue: "違反6回 (Lessons #1,#2,#7,#8)",
              color: "text-orange-400",
              block: "bg-orange-500",
              width: "75%",
            },
            {
              label: "プロセス改善",
              issue: "完了証明・報告精度の自動化不足",
              color: "text-blue-400",
              block: "bg-blue-500",
              width: "30%",
            },
          ].map((item) => (
            <div key={item.label}>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-gray-300">{item.label}</span>
                <span className={item.color}>{item.issue}</span>
              </div>
              <div className="w-full bg-gray-800 rounded-full h-1.5">
                <div
                  className={`${item.block} h-1.5 rounded-full`}
                  style={{ width: item.width }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
