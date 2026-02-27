"use client";

export default function HeaderBar() {
  return (
    <div className="bg-gradient-to-r from-blue-900/40 via-blue-800/20 to-gray-900 border-b border-blue-900/50 px-4 py-5">
      <div className="max-w-7xl mx-auto flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-xl font-bold shadow-lg shadow-blue-600/30">
              🐧
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-white leading-tight">
                PengPeng Self-Improvement Dashboard
              </h1>
              <p className="text-blue-400 text-xs font-medium">
                自律改善エンジン — パフォーマンス分析 & 改善提案
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 flex-shrink-0">
          {/* Status Indicator */}
          <div className="flex items-center gap-2 bg-gray-900/60 border border-gray-700 rounded-lg px-3 py-2">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-gray-300 text-xs font-medium">Live</span>
          </div>
          {/* Version */}
          <div className="hidden sm:flex items-center gap-2 bg-blue-900/30 border border-blue-800/50 rounded-lg px-3 py-2">
            <span className="text-blue-300 text-xs">OpenClaw 2026.2.23</span>
          </div>
        </div>
      </div>
    </div>
  );
}
