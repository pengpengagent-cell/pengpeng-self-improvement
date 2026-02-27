// Real PengPeng data extracted from MEMORY.md, TASKS.md, AGENTS.md
// Generated: 2026-02-27

export interface Lesson {
  id: number;
  title: string;
  date: string;
  category: 'reliability' | 'autonomy' | 'environment' | 'communication' | 'efficiency';
  severity: 'critical' | 'high' | 'medium';
  violationCount: number;
  description: string;
  status: 'active' | 'resolved';
}

export interface Goal {
  id: string;
  title: string;
  description: string;
  successMetric: string;
  progress: number;
  status: 'active' | 'completed' | 'at-risk';
  startDate: string;
  targetDate?: string;
  completedDate?: string;
}

export interface Task {
  id: string;
  title: string;
  priority: 'P1' | 'P2' | 'ongoing' | 'completed';
  date: string;
  goalIds: string[];
  status: 'done' | 'pending' | 'in-progress';
  daysOpen?: number;
}

export interface ImprovementSuggestion {
  id: string;
  title: string;
  description: string;
  impact: 'High' | 'Medium' | 'Low';
  category: string;
  action: string;
  relatedLessons: number[];
}

export interface Metric {
  name: string;
  value: number;
  unit: string;
  trend: 'up' | 'down' | 'stable';
  delta?: number;
}

export interface WeeklyLearning {
  week: string;
  lessonsAdded: number;
  tasksCompleted: number;
  goalsAdvanced: number;
}

// ── LESSONS (from MEMORY.md) ──────────────────────────────────────────
export const lessons: Lesson[] = [
  {
    id: 1,
    title: '情報の裏取り',
    date: '2026-02-07',
    category: 'reliability',
    severity: 'critical',
    violationCount: 2,
    description: '検索結果を鵜呑みにして誤情報を報告。一次ソース確認が必須。',
    status: 'active',
  },
  {
    id: 2,
    title: '完了は事実で証明',
    date: '2026-02-17',
    category: 'reliability',
    severity: 'critical',
    violationCount: 3,
    description: '「ファイル作成完了」と報告してファイルが存在しないケースが複数回発生。',
    status: 'active',
  },
  {
    id: 3,
    title: '復旧時はGitHubから引け',
    date: '2026-02-17',
    category: 'autonomy',
    severity: 'high',
    violationCount: 1,
    description: 'デフォルトテンプレートで初期化してカスタマイズが全消失した。',
    status: 'resolved',
  },
  {
    id: 4,
    title: 'ホスト/コンテナの環境差を理解',
    date: '2026-02-17',
    category: 'environment',
    severity: 'high',
    violationCount: 2,
    description: 'コンテナ内からchown → Operation not permitted。環境制約の理解不足。',
    status: 'resolved',
  },
  {
    id: 5,
    title: 'Notion APIはcurlで叩くな',
    date: '2026-02-17',
    category: 'efficiency',
    severity: 'medium',
    violationCount: 1,
    description: 'curl execで呼んでタイムアウト連発。ビルトインスキルを使え。',
    status: 'resolved',
  },
  {
    id: 6,
    title: 'exec承認ループに入るな',
    date: '2026-02-17',
    category: 'autonomy',
    severity: 'high',
    violationCount: 1,
    description: 'openclaw exec approveで自分のコマンドを承認 → 無限ループ。',
    status: 'resolved',
  },
  {
    id: 7,
    title: '目的達成と実装完了の区別',
    date: '2026-02-20',
    category: 'reliability',
    severity: 'high',
    violationCount: 1,
    description: '「コードが動いた」≠「目的を達成した」。完了報告前にタスクの目的と照合必須。',
    status: 'active',
  },
  {
    id: 8,
    title: '報告精度（コマンド出力省略禁止）',
    date: '2026-02-20',
    category: 'communication',
    severity: 'critical',
    violationCount: 2,
    description: 'コマンド出力は省略禁止。「...（省略）...」は虚偽報告と同じ扱い。',
    status: 'active',
  },
];

// ── GOALS (from TASKS.md) ─────────────────────────────────────────────
export const goals: Goal[] = [
  {
    id: 'G1',
    title: 'Learning Session品質向上',
    description: 'Xブックマーク分析 + AI最新動向を、Ownerが朝読んで「これは知れてよかった」と感じるレベルにする',
    successMetric: 'Ownerからの👍リアクション / フィードバック',
    progress: 45,
    status: 'at-risk',
    startDate: '2026-02-15',
  },
  {
    id: 'G2',
    title: '完全自律バックアップ・復旧',
    description: 'ワークスペース破損時に、Owner介入ゼロで自力復旧できる状態を維持する',
    successMetric: '復旧テスト成功（git checkout → Step 0 → 正常運用）',
    progress: 80,
    status: 'active',
    startDate: '2026-02-15',
  },
  {
    id: 'G3',
    title: 'コスト最適化',
    description: 'GLM-4.7 / Kimi K2.5を最大活用し、Anthropic API使用を最小化する',
    successMetric: '月間Anthropic APIコスト推移',
    progress: 60,
    status: 'active',
    startDate: '2026-02-17',
  },
  {
    id: 'G4',
    title: '2週間開発環境構築ミッション',
    description: '動くWebアプリ1つをデプロイ + CI/CD構築',
    successMetric: '公開URLでアクセス可能なアプリ + GitHub Actions自動デプロイ稼働',
    progress: 100,
    status: 'completed',
    startDate: '2026-02-19',
    completedDate: '2026-02-19',
  },
];

// ── TASKS (from TASKS.md) ─────────────────────────────────────────────
export const tasks: Task[] = [
  // Completed
  { id: 't1', title: 'Brave Search API Key 設定', priority: 'completed', date: '2026-02-15', goalIds: [], status: 'done' },
  { id: 't2', title: 'X (Twitter) ブックマーク統合設定', priority: 'completed', date: '2026-02-15', goalIds: ['G1'], status: 'done' },
  { id: 't3', title: 'Slack Reaction Protocol策定・自動化', priority: 'completed', date: '2026-02-16', goalIds: [], status: 'done' },
  { id: 't4', title: 'Trailblazer ワークフロー構築', priority: 'completed', date: '2026-02-16', goalIds: [], status: 'done' },
  { id: 't5', title: 'MD normalization v3（全8ファイル）', priority: 'completed', date: '2026-02-17', goalIds: [], status: 'done' },
  { id: 't6', title: 'ワークスペースバックアップ監視・修復', priority: 'completed', date: '2026-02-19', goalIds: ['G2'], status: 'done' },
  { id: 't7', title: 'OpenClaw v2026.2.23アップデート', priority: 'completed', date: '2026-02-24', goalIds: ['G1'], status: 'done' },
  { id: 't8', title: 'PengPeng Daily Report 2.0開発', priority: 'completed', date: '2026-02-25', goalIds: ['G1', 'G2', 'G3'], status: 'done' },
  // Pending P2
  { id: 't9', title: 'Learning Session品質向上 (Brave Search)', priority: 'P2', date: '2026-02-20', goalIds: ['G1'], status: 'pending', daysOpen: 7 },
  { id: 't10', title: 'Learning Session情報源多様化', priority: 'P2', date: '2026-02-23', goalIds: ['G1'], status: 'pending', daysOpen: 4 },
  { id: 't11', title: 'Learning Session検索クエリ改善', priority: 'P2', date: '2026-02-23', goalIds: ['G1'], status: 'pending', daysOpen: 4 },
  { id: 't12', title: 'Cron配信問題調査', priority: 'P2', date: '2026-02-24', goalIds: ['G1'], status: 'pending', daysOpen: 3 },
  { id: 't13', title: '外部スキル使用のリスク管理方針策定', priority: 'P2', date: '2026-02-27', goalIds: [], status: 'pending', daysOpen: 0 },
  { id: 't14', title: 'ACPプラグイン導入検討', priority: 'P2', date: '2026-02-27', goalIds: [], status: 'pending', daysOpen: 0 },
  { id: 't15', title: 'Secrets Management導入計画', priority: 'P2', date: '2026-02-27', goalIds: [], status: 'pending', daysOpen: 0 },
];

// ── IMPROVEMENT SUGGESTIONS (derived from analysis) ───────────────────
export const improvements: ImprovementSuggestion[] = [
  {
    id: 'i1',
    title: 'Cron配信問題の根本解決',
    description: 'Learning Session、AI News Daily、Morning Reportの配信失敗が継続中。G1の最大ボトルネック。',
    impact: 'High',
    category: 'Reliability',
    action: 'openclaw.json cronジョブの設定を診断し、配信失敗の根本原因を特定する',
    relatedLessons: [1, 8],
  },
  {
    id: 'i2',
    title: '「完了証明」自動化スクリプト導入',
    description: 'Lesson #2が3回違反。「ls -la で確認してから完了」をフローに強制組み込む必要がある。',
    impact: 'High',
    category: 'Process',
    action: 'pre-completion checklist スクリプトを作成し、全タスク完了前に自動実行させる',
    relatedLessons: [2, 7],
  },
  {
    id: 'i3',
    title: 'Learning Session情報品質スコアリング',
    description: 'G1進捗45%で最も低い。Ownerからの👍リアクション率を測定・改善するフィードバックループが不足。',
    impact: 'High',
    category: 'Quality',
    action: 'Slack reaction数を週次で集計し、コンテンツタイプ別の有効性を分析する',
    relatedLessons: [1],
  },
  {
    id: 'i4',
    title: 'Secrets Management段階的移行開始',
    description: '現在openclaw.jsonに平文APIキーが存在するセキュリティリスク。P2タスク起票済み。',
    impact: 'Medium',
    category: 'Security',
    action: '第1段階: env参照への移行から着手。所要時間約1時間、Ownerリスク低。',
    relatedLessons: [],
  },
  {
    id: 'i5',
    title: '報告精度ガードレール強化',
    description: 'Lesson #8が2回違反。コマンド出力省略が繰り返されている。',
    impact: 'Medium',
    category: 'Process',
    action: 'AGENTS.mdにチェックリスト追記: 報告前に「出力省略なし」を確認する項目を追加',
    relatedLessons: [8],
  },
  {
    id: 'i6',
    title: 'G1/G3同時改善: 学習コスト最適化',
    description: 'Learning Sessionの情報収集にKimi K2.5をより積極活用することでAnthropicコストを削減できる。',
    impact: 'Low',
    category: 'Cost',
    action: 'learning-writer.pyのモデル設定を調査し、GLM-4.7優先に切り替える',
    relatedLessons: [],
  },
];

// ── PERFORMANCE METRICS ───────────────────────────────────────────────
export const metrics: Metric[] = [
  { name: '平均Goal進捗', value: 71, unit: '%', trend: 'up', delta: 12 },
  { name: 'タスク完了率', value: 62, unit: '%', trend: 'up', delta: 8 },
  { name: '教訓適用率', value: 54, unit: '%', trend: 'up', delta: 5 },
  { name: 'Cron成功率', value: 25, unit: '%', trend: 'down', delta: -15 },
  { name: 'コスト削減達成率', value: 60, unit: '%', trend: 'stable', delta: 0 },
  { name: '自律行動率', value: 78, unit: '%', trend: 'up', delta: 20 },
];

// ── WEEKLY LEARNING TREND ─────────────────────────────────────────────
export const weeklyLearning: WeeklyLearning[] = [
  { week: 'Feb W1\n(Feb 1-7)', lessonsAdded: 1, tasksCompleted: 0, goalsAdvanced: 0 },
  { week: 'Feb W2\n(Feb 8-14)', lessonsAdded: 0, tasksCompleted: 0, goalsAdvanced: 0 },
  { week: 'Feb W3\n(Feb 15-21)', lessonsAdded: 7, tasksCompleted: 6, goalsAdvanced: 3 },
  { week: 'Feb W4\n(Feb 22-27)', lessonsAdded: 1, tasksCompleted: 2, goalsAdvanced: 1 },
];

// ── LESSON CATEGORY DISTRIBUTION ──────────────────────────────────────
export const categoryDist = [
  { name: '信頼性', value: 4, color: '#ef4444' },
  { name: '自律性', value: 2, color: '#8b5cf6' },
  { name: '環境理解', value: 1, color: '#f59e0b' },
  { name: 'コミュニケーション', value: 1, color: '#3b82f6' },
  { name: '効率性', value: 1, color: '#10b981' },
];

// ── RISK FACTORS ──────────────────────────────────────────────────────
export interface RiskFactor {
  name: string;
  level: 'High' | 'Medium' | 'Low';
  description: string;
  affectedGoals: string[];
}

export const riskFactors: RiskFactor[] = [
  {
    name: 'Cron配信失敗継続',
    level: 'High',
    description: 'Learning Session・Morning Reportが配信失敗中。G1の主要KPIに直接影響。',
    affectedGoals: ['G1'],
  },
  {
    name: 'APIキー平文保存',
    level: 'Medium',
    description: 'openclaw.jsonに平文APIキー。セキュリティインシデントリスク。',
    affectedGoals: ['G2', 'G3'],
  },
  {
    name: 'GH_TOKEN未環境変数化',
    level: 'Medium',
    description: 'ハードコードtoken方式で運用中。リポジトリ漏洩リスク。',
    affectedGoals: ['G2'],
  },
  {
    name: 'G1タスクP2滞留',
    level: 'Low',
    description: 'Learning Session改善タスクが4件P2で滞留中（最長7日）。',
    affectedGoals: ['G1'],
  },
];
