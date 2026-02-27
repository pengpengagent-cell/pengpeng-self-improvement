"use client";

import { useState } from "react";
import HeaderBar from "./HeaderBar";
import OverviewSection from "./OverviewSection";
import GoalProgressSection from "./GoalProgressSection";
import SelfAnalysisSection from "./SelfAnalysisSection";
import ImprovementEngineSection from "./ImprovementEngineSection";
import PredictiveSection from "./PredictiveSection";
import RiskSection from "./RiskSection";

type Tab = "overview" | "analysis" | "improvements" | "predictions";

export default function SelfImprovementDashboard() {
  const [activeTab, setActiveTab] = useState<Tab>("overview");

  const tabs: { id: Tab; label: string; icon: string }[] = [
    { id: "overview", label: "概要", icon: "◎" },
    { id: "analysis", label: "自己分析", icon: "◈" },
    { id: "improvements", label: "改善提案", icon: "◆" },
    { id: "predictions", label: "予測分析", icon: "◉" },
  ];

  return (
    <div className="min-h-screen bg-gray-950">
      <HeaderBar />

      {/* Tab Navigation */}
      <div className="sticky top-0 z-10 bg-gray-950/95 backdrop-blur-sm border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-1 overflow-x-auto py-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                  activeTab === tab.id
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                    : "text-gray-400 hover:text-gray-200 hover:bg-gray-800"
                }`}
              >
                <span className="text-xs">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {activeTab === "overview" && (
          <div className="space-y-6">
            <OverviewSection />
            <GoalProgressSection />
            <RiskSection />
          </div>
        )}
        {activeTab === "analysis" && <SelfAnalysisSection />}
        {activeTab === "improvements" && <ImprovementEngineSection />}
        {activeTab === "predictions" && <PredictiveSection />}
      </main>

      <footer className="border-t border-gray-800 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-500 text-xs">
          <p>PengPeng Self-Improvement Dashboard • Powered by OpenClaw 2026.2.23</p>
          <p className="mt-1">
            データソース: MEMORY.md (8教訓) / TASKS.md (G1-G4, 15タスク) / AGENTS.md
          </p>
          <p className="mt-1 text-gray-600">
            Last sync: {new Date().toLocaleString("ja-JP", { timeZone: "Asia/Singapore" })} SGT
          </p>
        </div>
      </footer>
    </div>
  );
}
